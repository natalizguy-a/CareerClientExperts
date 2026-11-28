# Web app: chat with the expert team

React (Vite) front end + Netlify Functions. The AI runs on the **free Groq API** (OpenAI-compatible Chat Completions), called **only from the Netlify Functions**, so the key never reaches the browser.

## How it works

- `scripts/build-team.mjs` runs before every build. It reads `../.claude/agents/*.md`, `../.claude/skills/*/SKILL.md`, `../knowledge/<agent>/` and `../docs/`, and writes:
  - `src/generated/team.json`: names, titles, personalities and models for the browser (no prompts);
  - `netlify/lib/generated/team-server.json`: each expert's full system prompt (agent file + skills + knowledge + research files), for the functions only.
- `netlify/functions/chat.mjs` (`POST /api/chat`): one expert answers, streamed.
- `netlify/functions/team.mjs` (`POST /api/team`): **Ask the whole team**. The orchestrator picks 2–5 experts (plus the red team for risky topics), then writes one combined answer with a section per expert, decisions and next actions.
- `netlify/functions/status.mjs` (`GET /api/status`): whether the key is configured (never its value).

Model tiers: opus / sonnet → `openai/gpt-oss-120b`; haiku → `openai/gpt-oss-20b`; automatic fallback to `llama-3.3-70b-versatile` / `llama-3.1-8b-instant` if a model is retired or rate-limited.

## Environment variables (Netlify → Site configuration → Environment variables)

| Variable | Required | What |
|---|---|---|
| `GROQ_API_KEY` | yes | Free key from console.groq.com → API Keys (no credit card) |
| `APP_PASSWORD` | no | If set, the chat asks for this password |
| `MODEL_LARGE`, `MODEL_SMALL` | no | Override the Groq model IDs |

## Run locally

```bash
cd web && npm install
npm run build          # builds the team + the site
npm test               # offline function tests with a fake Groq API
npx netlify-cli dev    # site + functions at http://localhost:8888 (needs GROQ_API_KEY in your shell or .env)
```

## Deploy

Netlify → Add new project → Import an existing project → GitHub → this repo. `netlify.toml` sets base `web`, build `npm run build`, publish `dist`, functions `netlify/functions`. Add `GROQ_API_KEY`, then Deploy. Every push to `main` redeploys.
