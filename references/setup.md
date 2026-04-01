# Setup Guide — Claude Code in Slack

This reference is for the initial setup of the Claude Code in Slack daemon.
Read this file only when the user runs the `setup` subcommand.

## Prerequisites

- `AskUserQuestion` tool must be available for the interactive wizard. If it is not, show the expected config format and instruct the user to create `~/.claude-code-in-slack/config.env` manually.

## Setup Wizard

Collect input **one field at a time**. After each answer, confirm the value back to the user before moving to the next question.

### Step 1 — Server address

Ask: "What is the Claude Code in Slack server address? (e.g. https://your-server.com)"

Validate that the value starts with `http://` or `https://`. Strip trailing slash. If invalid, ask again.

### Step 2 — Default workspace directory

Ask: "What is your default workspace directory? This is where Claude Code will run tasks when no specific directory is configured. (e.g. ~/work/my-project)"

No Default value, user must provide an answer.

### Step 3 — Permission mode

Ask the user to choose a permission mode for how Claude Code handles tool approvals:

```
Choose a permission mode for Claude Code:

  1. bypassPermissions  (recommended) — Fully autonomous. Claude executes all tools without asking.
  2. acceptEdits        — Auto-approve file edits. Other tools (shell, etc.) require approval via Slack.
  3. default            — All sensitive operations require approval via Slack buttons.

Enter 1, 2, or 3 (default: 1):
```

Map the choice:

- `1` or blank → `bypassPermissions`
- `2` → `acceptEdits`
- `3` → `default`

If the input is not `1`, `2`, `3`, or blank, ask again.

### Step 4 — Authentication

Tell the user: "Please find your Slack User ID (e.g. U01234ABCDE). You can find it in Slack under your profile → More → Copy member ID."

Ask: "Enter your Slack User ID (format: U followed by uppercase letters/digits):"

Validate the value matches the pattern `U[A-Z0-9]+`. If not, ask again.

Then exchange the User ID for a token:

```bash
curl -s -w "\n%{http_code}" --connect-timeout 10 \
  -X POST "${SERVER_URL}/api/auth/register" \
  -H "Content-Type: application/json" \
  -d "{\"userId\":\"${SLACK_USER_ID}\"}" 2>/dev/null || echo -e "\n000"
```

Parse the response:

- HTTP 200: extract `token` field from JSON body — this is the JWT
- HTTP 000 (connection failed): tell the user the server is unreachable, check the server address, and offer to retry or go back to Step 1
- Any other HTTP code: extract the `error` field and show it to the user, then ask again

### Step 5 — Write config

1. Show a summary of all settings to the user (mask token — show only first 4 and last 4 characters)
2. Ask user to confirm before writing
3. Create directory structure:
   ```bash
   mkdir -p ~/.claude-code-in-slack/{logs,runtime}
   ```
4. Write `~/.claude-code-in-slack/config.env` with content:
   ```
   SERVER_URL=<value>
   DEFAULT_WORKSPACE=<value>
   TOKEN=<value>
   PERMISSION_MODE=<value>
   ```
5. Set permissions: `chmod 600 ~/.claude-code-in-slack/config.env`
6. Tell the user: "Config saved to ~/.claude-code-in-slack/config.env"

### Step 6 — Statusline (optional)

Tell the user:

> The daemon writes its WebSocket connection status (`connected` / `disconnected`) to `~/.claude-code-in-slack/runtime/ws-status`. You can use this with Claude Code's statusline feature to show connection status in your terminal.
> To enable it, ask claude code set your statusline and show daemon status, this will modify Claude Code settings (`~/.claude/settings.json`):
> This is completely optional — skip it if you don't need it.

Do NOT ask a question here — just inform the user and move on to the next step.

### Step 7 — Start daemon now?

Ask: "Start the daemon now? [Y/n]"

- If Y (or blank): run `bash "SKILL_DIR/scripts/daemon.sh" start` and show output.
- If n: tell the user "You can start it later with `/claude-code-in-slack start`"
