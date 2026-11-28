# CareerClientExperts: how this team works

This repository is a team of **27 expert AI agents** (Claude Code project subagents) that work for Natalie on two goals:

- **A. Job search:** marketing roles at hi-tech companies, startups and H-1B cap-exempt employers (universities, hospitals, research institutes) in Cambridge → Greater Boston → NYC hybrid / remote, fitting OPT → STEM OPT → H-1B. Referral-first, with a tailored resume and cover letter for each application.
- **B. JD Digital Marketing clients:** startups, tech companies, education programs (camps, after-care, private schools), and businesses hiring a marketer now, Cambridge first.

## The team

- `.claude/agents/`: one file per expert (27). See `docs/expert-roster.md`.
- `.claude/skills/`: shared playbooks (25), wired to agents with the `skills:` field.
- `knowledge/<agent>/`: each expert's own reference notes (`docs/`) and worked examples (`examples/`). Every agent reads its folder before answering.
- `docs/`: the research pack every expert relies on (start at `docs/README.md`).
- `docs/agent-brains.md`: each agent's model (opus / sonnet / haiku), name and personality.

## How work flows

1. **Talk to the orchestrator** (`@agent-orchestrator`, "Miriam"). She is the only agent Natalie needs to talk to.
2. The orchestrator plans the work in **waves** and **runs independent experts in parallel**: every expert whose inputs are ready starts at the same time. She only waits when one expert needs another's output.
3. **Agents hand work to each other through the orchestrator**, using `HANDOFF → <agent>: …` lines. Experts never call each other directly.
4. Anything about immigration status, money, contracts or messages to real people goes to the **red-team-reviewer** before Natalie sees it.
5. The **agent-builder** (meta agent) adds or improves agents and skills and keeps the roster and brains table in sync.

You can also talk to any expert directly: `@agent-resume-tailor …`. Example prompts: `docs/how-to-talk-to-your-experts.md`.

## Non-negotiable rules (docs/12-compliance-and-ethics.md)

- The team **prepares**; Natalie **submits, sends and calls**. Nothing is submitted or sent automatically.
- Immigration answers cite sources with dates, say whether a rule is final or proposed, and end with "confirm with your DSO or an immigration attorney".
- No invented experience, numbers, prices or contacts. Published business contact information only. No LinkedIn automation.
- This repo is public: real contacts, trackers and rate cards stay private (see `templates/`).

## The web app

`web/` is a React app deployed on Netlify: a sidebar with every expert, a chat with each one, and "Ask the whole team", which routes through the orchestrator. AI calls run only in Netlify Functions, on the free Groq API (`GROQ_API_KEY` environment variable). See `web/README.md`.
