#!/usr/bin/env bash
# setup.sh — Interactive setup wizard for Claude Code in Slack client
#
# Prompts for server address, default workspace, and obtains/saves a token.
# Saves config to ~/.claude-code-in-slack/config.env with chmod 600.

set -euo pipefail

CONFIG_DIR="$HOME/.claude-code-in-slack"
CONFIG_FILE="$CONFIG_DIR/config.env"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

print_header() {
  echo ""
  echo "================================================"
  echo "  Claude Code in Slack — Setup Wizard"
  echo "================================================"
  echo ""
}

ask() {
  local prompt="$1"
  local default_val="${2:-}"
  local answer
  if [[ -n "$default_val" ]]; then
    read -r -p "$prompt [$default_val]: " answer
    echo "${answer:-$default_val}"
  else
    read -r -p "$prompt: " answer
    echo "$answer"
  fi
}

ask_yesno() {
  local prompt="$1"
  local default_val="${2:-Y}"
  local answer
  read -r -p "$prompt [$default_val/n]: " answer
  answer="${answer:-$default_val}"
  [[ "$answer" =~ ^[Yy]$ ]]
}

# ---------------------------------------------------------------------------
# Main setup flow
# ---------------------------------------------------------------------------

print_header

# --- Step 1: Server address ---
echo "Step 1/5: Server address"
echo "  The URL of your Claude Code in Slack server."
echo "  Example: https://your-server.com"
echo ""
SERVER_URL="$(ask "Server address")"

# Validate
if [[ ! "$SERVER_URL" =~ ^https?:// ]]; then
  echo "ERROR: Server address must start with http:// or https://"
  exit 1
fi

# Strip trailing slash
SERVER_URL="${SERVER_URL%/}"
echo "  -> Server URL: $SERVER_URL"
echo ""

# --- Step 2: Default workspace directory ---
echo "Step 2/5: Default workspace directory"
echo "  Where Claude Code will run tasks when no specific directory is given."
echo "  Example: ~/work/my-project"
echo ""
DEFAULT_WORKSPACE="$(ask "Default workspace directory" "~/work")"
echo "  -> Workspace: $DEFAULT_WORKSPACE"
echo ""

# --- Step 3: Permission mode ---
echo "Step 3/5: Permission mode"
echo ""
echo "  Choose how Claude Code handles tool approvals:"
echo ""
echo "    1. bypassPermissions  (recommended) — Fully autonomous, no approval needed."
echo "    2. acceptEdits        — Auto-approve file edits, other tools need approval via Slack."
echo "    3. default            — All sensitive operations need approval via Slack."
echo ""

while true; do
  PERM_CHOICE="$(ask "Enter 1, 2, or 3" "1")"
  case "$PERM_CHOICE" in
    1) PERMISSION_MODE="bypassPermissions"; break ;;
    2) PERMISSION_MODE="acceptEdits"; break ;;
    3) PERMISSION_MODE="default"; break ;;
    *) echo "  Invalid choice. Please enter 1, 2, or 3." ;;
  esac
done

echo "  -> Permission mode: $PERMISSION_MODE"
echo ""

# --- Step 4: Authentication via Slack User ID ---
echo "Step 4/5: Authentication"
echo ""
echo "  Please find your Slack User ID."
echo "  In Slack: click your profile → More → Copy member ID"
echo "  Format: U followed by uppercase letters and digits (e.g. U01234ABCDE)"
echo ""

TOKEN=""

while true; do
  SLACK_USER_ID="$(ask "Enter your Slack User ID")"

  if [[ ! "$SLACK_USER_ID" =~ ^U[A-Z0-9]+$ ]]; then
    echo "  ERROR: Invalid format. Expected U followed by uppercase letters/digits."
    echo "  Please try again."
    echo ""
    continue
  fi

  echo "  Registering with server..."
  HTTP_RESPONSE="$(curl -s -w "\n%{http_code}" --connect-timeout 10 \
    -X POST "${SERVER_URL}/api/auth/register" \
    -H "Content-Type: application/json" \
    -d "{\"userId\":\"${SLACK_USER_ID}\",\"defaultWorkspace\":\"${DEFAULT_WORKSPACE}\"}" 2>/dev/null || echo -e "\n000")"

  HTTP_BODY="$(echo "$HTTP_RESPONSE" | head -n -1)"
  HTTP_CODE="$(echo "$HTTP_RESPONSE" | tail -n 1)"

  if [[ "$HTTP_CODE" == "200" ]]; then
    TOKEN="$(echo "$HTTP_BODY" | grep -o '"token":"[^"]*"' | head -1 | sed 's/"token":"//;s/"$//' || true)"
    if [[ -n "$TOKEN" ]]; then
      echo "  Token obtained successfully."
      echo ""
      break
    else
      echo "  ERROR: Server returned 200 but could not parse token from response."
      echo "  Response: $HTTP_BODY"
      echo "  Please try again."
      echo ""
    fi
  elif [[ "$HTTP_CODE" == "000" ]]; then
    echo "  ERROR: Could not reach server at ${SERVER_URL}. Check the server address and try again."
    exit 1
  else
    ERROR_MSG="$(echo "$HTTP_BODY" | grep -o '"error":"[^"]*"' | head -1 | sed 's/"error":"//;s/"$//' || echo "HTTP $HTTP_CODE")"
    echo "  ERROR: ${ERROR_MSG}"
    echo "  Please try again."
    echo ""
  fi
done

# --- Step 5: Write config ---
echo "Step 5/5: Saving configuration"

echo ""
echo "  Summary:"
echo "    SERVER_URL        = $SERVER_URL"
echo "    DEFAULT_WORKSPACE = $DEFAULT_WORKSPACE"
echo "    PERMISSION_MODE   = $PERMISSION_MODE"
echo "    TOKEN             = ${TOKEN:0:4}...${TOKEN: -4}"
echo ""

if ! ask_yesno "Save configuration?"; then
  echo "Setup cancelled."
  exit 0
fi

mkdir -p "$CONFIG_DIR/logs" "$CONFIG_DIR/runtime"

cat > "$CONFIG_FILE" <<EOF
SERVER_URL=$SERVER_URL
DEFAULT_WORKSPACE=$DEFAULT_WORKSPACE
TOKEN=$TOKEN
PERMISSION_MODE=$PERMISSION_MODE
EOF

chmod 600 "$CONFIG_FILE"
echo "  Config saved to $CONFIG_FILE"
echo ""

# --- Statusline hint ---
echo ""
echo "  Tip: The daemon writes connection status to ~/.claude-code-in-slack/runtime/ws-status"
echo "  You can use it with Claude Code's statusline feature. Add to ~/.claude/settings.json:"
echo '    { "statusline": "cat ~/.claude-code-in-slack/runtime/ws-status 2>/dev/null || echo n/a" }'
echo "  (This is optional — skip if you don't need it.)"
echo ""

# --- Start daemon now? ---
if ask_yesno "Start the daemon now?"; then
  bash "$SCRIPT_DIR/daemon.sh" start
else
  echo ""
  echo "Setup complete! Start the daemon later with:"
  echo "  /claude-code-in-slack start"
  echo "  — or —"
  echo "  bash $SCRIPT_DIR/daemon.sh start"
fi

echo ""
echo "Done."
