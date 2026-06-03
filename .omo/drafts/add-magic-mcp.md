# Draft: Add Magic MCP

## Requirements (confirmed)
- User requested using an MCP command: `claude mcp add magic --scope user --env API_KEY="[REDACTED]" -- npx -y @21st-dev/magic@latest`.

## Technical Decisions
- Do not execute the command in planner mode; produce a work plan only.
- Treat the provided API key as exposed secret material; never store or reprint it in artifacts.
- Target appears to be user-scoped MCP configuration, not project source code.

## Research Findings
- Project README states the local app uses `.opencode -> ../../.opencode` and shared credentials/config live at `../../.opencode/config.toml`.

## Open Questions
- Confirm whether the intended client is Claude CLI exactly, or OpenCode runtime compatibility is also required.
- Confirm whether the exposed API key should be rotated before use.

## Scope Boundaries
- INCLUDE: Plan safe registration/verification of a user-scoped MCP named `magic`.
- EXCLUDE: Executing the command, editing source code, storing API keys in repo files.
