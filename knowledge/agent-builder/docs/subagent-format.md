# Claude Code subagent file format

A project subagent is a Markdown file in `.claude/agents/` with YAML frontmatter, then the system prompt.

Frontmatter fields used by this team:
- `name` (required): lowercase, hyphens.
- `description` (required): when Claude should delegate to this agent.
- `model`: `opus`, `sonnet`, `haiku` or `inherit`.
- `tools` / `disallowedTools`: limit tools.
- `skills`: skills to preload into the agent's context.
- `color`: display color.

Subagents are loaded at session start: after adding one, start a new session (or use /agents).

Source: Claude Code docs, Subagents, https://code.claude.com/docs/en/sub-agents (read 2026-11-27).
