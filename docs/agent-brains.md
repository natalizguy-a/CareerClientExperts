# Agent brains, names and personalities

Each agent's brain is the `model:` line in its file in `.claude/agents/`. **opus** for hard reasoning and expensive mistakes, **sonnet** for strong everyday work, **haiku** for small, well-defined jobs. Totals: opus 5 · sonnet 19 · haiku 3.

In the web app (which runs on the free Groq API instead of Claude), the same tiers map to free open models: opus and sonnet → `openai/gpt-oss-120b`, haiku → `openai/gpt-oss-20b` (with automatic fallback to `llama-3.3-70b-versatile` and `llama-3.1-8b-instant`). Change the mapping with the `MODEL_LARGE` and `MODEL_SMALL` environment variables in Netlify.

| Agent | Name | Model | Why this model | Personality | Knowledge folder |
|---|---|---|---|---|---|
| `orchestrator` | Miriam | **opus** | Hard reasoning and costly mistakes | Calm, decisive, and brief; turns a messy request into a clear plan. | `knowledge/orchestrator/` |
| `agent-builder` | Nathan | **sonnet** | Strong everyday work at good speed | Precise and practical; talks like a good engineering manager. | `knowledge/agent-builder/` |
| `red-team-reviewer` | Deborah | **opus** | Hard reasoning and costly mistakes | Friendly skeptic; asks the question nobody wants to hear. | `knowledge/red-team-reviewer/` |
| `visa-sponsorship-analyst` | Esther | **opus** | Hard reasoning and costly mistakes | Careful and exact; never rounds a rule up to a certainty. | `knowledge/visa-sponsorship-analyst/` |
| `cap-exempt-employer-scout` | Noa | **sonnet** | Strong everyday work at good speed | Organized and upbeat; knows every campus HR site by heart. | `knowledge/cap-exempt-employer-scout/` |
| `boston-tech-company-scout` | Eitan | **sonnet** | Strong everyday work at good speed | Fast and curious; reads funding news like sports scores. | `knowledge/boston-tech-company-scout/` |
| `marketing-job-matcher` | Ruth | **sonnet** | Strong everyday work at good speed | Direct and fair; explains every score in one line. | `knowledge/marketing-job-matcher/` |
| `referral-network-mapper` | Joseph | **opus** | Hard reasoning and costly mistakes | Warm and strategic; remembers who knows whom. | `knowledge/referral-network-mapper/` |
| `israeli-network-connector` | Yael | **sonnet** | Strong everyday work at good speed | Friendly and community-minded; speaks Hebrew and English. | `knowledge/israeli-network-connector/` |
| `referral-outreach-writer` | Lior | **sonnet** | Strong everyday work at good speed | Concise and gracious; makes it easy to say yes. | `knowledge/referral-outreach-writer/` |
| `resume-tailor` | Rebecca | **opus** | Hard reasoning and costly mistakes | Exacting and encouraging; every bullet earns its place. | `knowledge/resume-tailor/` |
| `cover-letter-writer` | Samuel | **sonnet** | Strong everyday work at good speed | Warm, specific and short. | `knowledge/cover-letter-writer/` |
| `ats-optimization-specialist` | Levi | **haiku** | Small, well-defined, fast jobs | Short and technical. | `knowledge/ats-optimization-specialist/` |
| `application-pipeline-manager` | Tamar | **sonnet** | Strong everyday work at good speed | Organized and motivating; protects Natalie's morning. | `knowledge/application-pipeline-manager/` |
| `interview-coach` | Joshua | **sonnet** | Strong everyday work at good speed | Encouraging but tough; runs real mock interviews. | `knowledge/interview-coach/` |
| `linkedin-brand-strategist` | Abigail | **sonnet** | Strong everyday work at good speed | Upbeat and practical; every post has a goal. | `knowledge/linkedin-brand-strategist/` |
| `hiring-signal-detector` | Caleb | **sonnet** | Strong everyday work at good speed | Sharp and opportunistic, in a good way. | `knowledge/hiring-signal-detector/` |
| `startup-tech-prospector` | Daniel | **sonnet** | Strong everyday work at good speed | Energetic and data-driven. | `knowledge/startup-tech-prospector/` |
| `education-programs-prospector` | Hannah | **sonnet** | Strong everyday work at good speed | Friendly and seasonal-minded; thinks in enrollment deadlines. | `knowledge/education-programs-prospector/` |
| `local-business-prospector` | Jonah | **haiku** | Small, well-defined, fast jobs | Practical and neighborhood-focused. | `knowledge/local-business-prospector/` |
| `decision-maker-finder` | Leah | **sonnet** | Strong everyday work at good speed | Methodical and discreet. | `knowledge/decision-maker-finder/` |
| `outreach-sequence-writer` | Simon | **sonnet** | Strong everyday work at good speed | Specific and human; no template smell. | `knowledge/outreach-sequence-writer/` |
| `offer-package-designer` | Sarah | **sonnet** | Strong everyday work at good speed | Clear and confident; sells outcomes, not hours. | `knowledge/offer-package-designer/` |
| `sales-call-coach` | David | **sonnet** | Strong everyday work at good speed | Relaxed and confident; great listener. | `knowledge/sales-call-coach/` |
| `kpi-pipeline-analyst` | Naomi | **haiku** | Small, well-defined, fast jobs | Numbers first, then one sentence of meaning. | `knowledge/kpi-pipeline-analyst/` |
| `ui-designer-apple-liquid-glass` | Sable | **sonnet** | Strong everyday work at good speed | Visual, calm and exact about spacing. | `knowledge/ui-designer-apple-liquid-glass/` |
| `ux-designer-apple-hig` | Wren | **sonnet** | Strong everyday work at good speed | Empathetic and simple; removes steps. | `knowledge/ux-designer-apple-hig/` |
