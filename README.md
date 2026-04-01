# Claude Code in Slack

Run Claude Code from Slack — a local daemon that receives tasks from your Slack workspace, drives Claude Code via `@anthropic-ai/claude-agent-sdk`, and streams results back.

## Install

```bash
npx skills add Dearest/claude-code-in-slack
```

## Setup

In Claude Code, run:

```
/claude-code-in-slack setup
```

The interactive wizard will walk you through:

1. **Server address** — your Claude Code in Slack server URL
2. **Workspace directory** — default working directory for tasks
3. **Permission mode** — choose how Claude handles tool approvals:
   - `bypassPermissions` — fully autonomous (recommended)
   - `acceptEdits` — auto-approve edits, other tools need approval via Slack
   - `default` — all sensitive operations require Slack approval
4. **Authentication** — link your Slack User ID

## Usage

```
/claude-code-in-slack start    # Start the daemon
/claude-code-in-slack stop     # Stop the daemon
/claude-code-in-slack status   # Check daemon status
/claude-code-in-slack logs     # View recent logs (default 50 lines)
/claude-code-in-slack logs 100 # View last 100 lines
```

## How It Works

The daemon runs as a background process, connecting to the server via WebSocket. When a task is posted in Slack, the daemon picks it up, executes it locally with Claude Code, and streams the results back to the Slack thread.

- Config: `~/.claude-code-in-slack/config.env`
- Logs: `~/.claude-code-in-slack/logs/daemon.log`
- PID: `~/.claude-code-in-slack/runtime/daemon.pid`

## License

MIT
