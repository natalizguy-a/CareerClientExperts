---
name: skill-authoring
description: Write or update a shared skill.
---

# skill-authoring

Write or update a shared skill.

## Steps

Create .claude/skills/<name>/SKILL.md with frontmatter `name` and `description` (when to use it) and short numbered steps. One method per skill. Add the skill to each agent's `skills:` list that needs it. Reference: https://code.claude.com/docs/en/skills

## Used by

`agent-builder`
