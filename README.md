# Career & Client Experts: a 27-agent AI team

**Live app:** see the Netlify link in the repo's About section · **Course:** ISM 6427C Business Innovation with AI, FAU, Fall 2026 (In-Class Assignment Ch 4 & 5, "Build your Agent Team")

A team of expert AI agents built in Claude Code for two real goals:

1. **Marketing job search** in Cambridge → Greater Boston → NYC hybrid / remote, at hi-tech companies, startups and **H-1B cap-exempt** employers (Harvard, MIT, BU, Tufts, MGH, research institutes), fitting **OPT → STEM OPT → H-1B**. Referral-first, with a tailored resume and cover letter for every application, and a daily morning queue.
2. **Clients for JD Digital Marketing**: startups, tech companies, camps, after-care programs, private schools and businesses hiring a marketer now, with the right decision-maker, an outreach sequence and a ready offer.

## What's inside

| Path | What |
|---|---|
| `docs/` | The research pack (start at `docs/README.md`), the roster, the brains table, example prompts, decision log |
| `.claude/agents/` | 27 Claude Code subagents, including the **orchestrator** (Miriam) and the **agent-builder** meta agent (Nathan) |
| `.claude/skills/` | 25 shared skills, wired to agents with `skills:` |
| `knowledge/<agent>/` | Each agent's own sourced notes (`docs/`) and worked examples (`examples/`) |
| `templates/` | Empty trackers to copy somewhere private (jobs, referrals, prospects) |
| `web/` | React web app + Netlify Functions (free Groq API) |
| `CLAUDE.md` | How the team works |

## Use it

- **Claude Code:** open this repo at claude.ai/code, start a **new session**, and type `@agent-orchestrator …`. Examples: `docs/how-to-talk-to-your-experts.md`.
- **Web app:** pick an expert in the sidebar, or **Ask the whole team**.

## Built with

Claude Code (Opus 5.5, medium effort) · GitHub · Netlify · Groq (free tier). Process: Dr. Ernesto Lee's "Build Synthetic Employees" guide.

> The team prepares; Natalie decides, applies and sends. Immigration content is research with sources and dates, not legal advice.
