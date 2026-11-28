# Claude Code skill format

A skill is a folder in `.claude/skills/<skill-name>/` with a `SKILL.md` file: YAML frontmatter (`name`, `description`) and Markdown instructions. Claude loads a skill when the description matches the task, or when an agent lists it in its `skills:` field. Keep each skill focused on one repeatable method; put long reference material in extra files next to SKILL.md.

Source: Claude Code docs, Skills, https://code.claude.com/docs/en/skills (read 2026-11-27).
