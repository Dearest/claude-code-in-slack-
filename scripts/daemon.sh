#!/usr/bin/env bash
# daemon.sh — start / stop / status / logs for the Claude Code in Slack daemon
#
# Usage: daemon.sh <start|stop|status|logs [N]>

set -euo pipefail

RUNTIME_DIR="$HOME/.claude-code-in-slack/runtime"
LOG_DIR="$HOME/.claude-code-in-slack/logs"
PID_FILE="$RUNTIME_DIR/daemon.pid"
LOG_FILE="$LOG_DIR/daemon.log"

# Resolve the skill directory (parent of this script's directory)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

BUNDLE="$SKILL_DIR/scripts/daemon-bundle.js"

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

ensure_dirs() {
  mkdir -p "$RUNTIME_DIR" "$LOG_DIR"
}

is_running() {
  if [[ ! -f "$PID_FILE" ]]; then
    return 1
  fi
  local pid
  pid="$(cat "$PID_FILE")"
  if [[ -z "$pid" ]]; then
    return 1
  fi
  kill -0 "$pid" 2>/dev/null
}

# ---------------------------------------------------------------------------
# Commands
# ---------------------------------------------------------------------------

cmd_start() {
  ensure_dirs

  if is_running; then
    echo "Daemon is already running (PID $(cat "$PID_FILE"))."
    exit 0
  fi

  if [[ ! -f "$BUNDLE" ]]; then
    echo "ERROR: daemon-bundle.js not found at $BUNDLE"
    echo "Please ensure you have the latest version of the skill."
    exit 1
  fi

  # Detect runtime (bun preferred, node fallback)
  RUNTIME=""
  if command -v bun &>/dev/null; then RUNTIME="bun"
  elif command -v node &>/dev/null; then RUNTIME="node"
  else
    echo "ERROR: neither bun nor node found. Please install Node.js."
    exit 1
  fi

  # Launch daemon in background, redirect stdout+stderr to log file
  # Unset CLAUDECODE to allow nested Claude Code sessions inside the daemon
  nohup env -u CLAUDECODE "$RUNTIME" "$BUNDLE" >> "$LOG_FILE" 2>&1 &
  local pid=$!
  echo "$pid" > "$PID_FILE"

  # Brief wait to confirm the process started
  sleep 1
  if is_running; then
    echo "Daemon started (PID $pid). Logs: $LOG_FILE"
  else
    echo "ERROR: Daemon failed to start. Check logs:"
    tail -20 "$LOG_FILE"
    exit 1
  fi
}

cmd_stop() {
  if ! is_running; then
    echo "Daemon is not running."
    # Clean up stale PID file if present
    rm -f "$PID_FILE"
    exit 0
  fi

  local pid
  pid="$(cat "$PID_FILE")"
  echo "Stopping daemon (PID $pid)..."
  kill "$pid"

  # Wait up to 10 seconds for graceful shutdown
  local waited=0
  while kill -0 "$pid" 2>/dev/null && [[ $waited -lt 10 ]]; do
    sleep 1
    waited=$((waited + 1))
  done

  if kill -0 "$pid" 2>/dev/null; then
    echo "Process did not stop gracefully; sending SIGKILL."
    kill -9 "$pid" 2>/dev/null || true
  fi

  rm -f "$PID_FILE"
  echo "Daemon stopped."
}

cmd_status() {
  ensure_dirs
  if is_running; then
    echo "Daemon is running (PID $(cat "$PID_FILE"))."
  else
    echo "Daemon is not running."
    if [[ -f "$PID_FILE" ]]; then
      echo "(Stale PID file found — daemon may have crashed. Check logs.)"
    fi
  fi
}

cmd_logs() {
  local n="${1:-50}"
  ensure_dirs
  if [[ ! -f "$LOG_FILE" ]]; then
    echo "No log file found at $LOG_FILE."
    exit 0
  fi
  echo "=== Last $n lines of $LOG_FILE ==="
  tail -n "$n" "$LOG_FILE"
}

# ---------------------------------------------------------------------------
# Dispatch
# ---------------------------------------------------------------------------

COMMAND="${1:-}"

case "$COMMAND" in
  start)
    cmd_start
    ;;
  stop)
    cmd_stop
    ;;
  status)
    cmd_status
    ;;
  logs)
    cmd_logs "${2:-50}"
    ;;
  *)
    echo "Usage: daemon.sh <start|stop|status|logs [N]>"
    exit 1
    ;;
esac
