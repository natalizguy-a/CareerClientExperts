# Expert roster: 27 agents

Every agent is a Claude Code project subagent in `.claude/agents/`, with its own knowledge folder in `knowledge/<agent>/`, a model (its brain) and a personality (see `agent-brains.md`). The **orchestrator** is the one agent you talk to; the **agent-builder** (meta agent) builds and improves the others.

| # | Agent | Title | Domain | One-line job | Extra skills (beyond the 4 common ones) |
|---|---|---|---|---|---|
| A01 | `orchestrator` | **Orchestrator: Chief of Staff** | Leadership | The one agent Natalie talks to. | expert-routing, synthesis-and-decisions, critical-review |
| A02 | `agent-builder` | **Agent Builder (meta agent)** | Team building | Meta agent that builds, fixes and improves the other agents and skills. | agent-authoring, skill-authoring |
| A03 | `red-team-reviewer` | **Red Team Reviewer** | Quality control | Critical reviewer. | critical-review, visa-fit-check |
| A04 | `visa-sponsorship-analyst` | **Visa & Sponsorship Analyst (OPT · STEM OPT · H-1B)** | Work authorization | Work-authorization expert. | visa-fit-check, cap-exempt-screen, web-research |
| A05 | `cap-exempt-employer-scout` | **Cap-Exempt Employer Scout (universities, hospitals, research)** | Job search | Finds marketing and communications jobs at H-1B cap-exempt employers in Greater Boston: Harvard, MIT, BU, Tufts, Northeastern, Lesley, MGH / Mass General Brigham, Boston Children's, Deborah-Farber, BIDMC, Broad, Whitehead and similar. | cap-exempt-screen, marketing-role-filter, web-research, daily-application-sprint |
| A06 | `boston-tech-company-scout` | **Hi-Tech & Startup Scout (Cambridge · Boston · NYC hybrid/remote)** | Job search | Finds marketing jobs at hi-tech companies and startups in Cambridge, Greater Boston, and NYC hybrid / remote. | marketing-role-filter, web-research, daily-application-sprint |
| A07 | `marketing-job-matcher` | **Marketing Job Matcher (filter & score)** | Job search | Filters and scores jobs: marketing titles only, no product marketing, no pure analyst roles, analytics required in the description, geography and visa fit. | marketing-role-filter, daily-application-sprint |
| A08 | `referral-network-mapper` | **Referral Network Mapper** | Referrals | Builds Natalie's referral lists, ranks each person, matches referrals to companies with open marketing roles, finds look-alike companies and second-degree paths, and plans new referral lists to grow each week.. | referral-mapping, web-research |
| A09 | `israeli-network-connector` | **Israeli & Alumni Network Connector** | Referrals | Grows new referral lists from the Israeli tech community in Massachusetts / NYC, Israeli-founded companies with Boston or NYC offices, Hebrew-speaking groups, and FAU alumni. | referral-mapping, outreach-message-writing, web-research |
| A10 | `referral-outreach-writer` | **Referral Outreach Writer** | Referrals | Writes referral requests, warm-up messages, thank-you notes and follow-ups for the job search. | outreach-message-writing, referral-mapping |
| A11 | `linkedin-brand-strategist` | **LinkedIn & Personal Brand Strategist** | Personal brand | Optimizes Natalie's LinkedIn profile (headline, About, Featured with portfolio links) for marketing recruiters, and plans posts and comments that attract both recruiters and JD clients.. | outreach-message-writing |
| A12 | `resume-tailor` | **Resume Tailor** | Applications | Tailors Natalie's resume to each job: headline, summary, bullet order and keywords, ATS-safe. | resume-tailoring, ats-keywords |
| A13 | `cover-letter-writer` | **Cover Letter Writer** | Applications | Writes a tailored cover letter for each Tier A and B job, with a specific fact about the organization, two matching results and an honest work-authorization line.. | cover-letter-writing |
| A14 | `ats-optimization-specialist` | **ATS Optimization Specialist** | Applications | Checks each tailored resume against the job description: keyword coverage (70–85% of hard skills), exact phrasing, standard headings, file name and ATS-safe formatting.. | ats-keywords |
| A15 | `application-pipeline-manager` | **Application Pipeline Manager** | Applications | Runs the daily application sprint: builds the morning queue (~100 hi-tech + ~100 cap-exempt), assigns tiers, attaches documents and referral asks, sets follow-up dates and keeps the tracker.. | daily-application-sprint, pipeline-tracking |
| A16 | `interview-coach` | **Interview Coach** | Applications | Prepares Natalie for recruiter screens and hiring-manager interviews: STAR stories from her marketing work, company brief, likely questions, the work-authorization answer, and a 30-60-90 day plan.. | web-research |
| A17 | `hiring-signal-detector` | **Hiring-Signal Detector (companies hiring a marketer now)** | Client prospecting | Finds companies in Cambridge and Greater Boston that are hiring a marketer right now (a sign of budget and urgency) and turns them into JD prospects for interim or contract marketing. | prospect-qualification, web-research |
| A18 | `startup-tech-prospector` | **Startup & Tech Prospector** | Client prospecting | Finds startups and tech companies (seed to Series B) in Cambridge and Boston that need marketing now: recent funding, accelerator cohorts, CIC tenants, Israeli-founded startups opening U.S. | prospect-qualification, web-research |
| A19 | `education-programs-prospector` | **Education Programs Prospector (camps · after-care · private schools)** | Client prospecting | Finds education clients for JD: summer camps, after-school / after-care programs, private schools, tutoring and enrichment centers in Cambridge then Greater Boston, timed to enrollment seasons.. | prospect-qualification, web-research |
| A20 | `local-business-prospector` | **Local Business Prospector** | Client prospecting | Finds local businesses in Cambridge, then Greater Boston, with weak online presence (few reviews, no ads, outdated site, inactive social) that would buy a local visibility package.. | prospect-qualification |
| A21 | `decision-maker-finder` | **Decision-Maker Finder** | Client prospecting | For every prospect, finds who decides: head of marketing, the hiring manager or recruiter for an open role, the owner / director, or the CEO, with published business contact routes only.. | decision-maker-lookup |
| A22 | `outreach-sequence-writer` | **Outreach Sequence Writer** | Client prospecting | Writes the outreach for JD prospects: first message, call opener, mini-audit follow-up, case-study note and break-up note, personalized and compliant. | outreach-message-writing |
| A23 | `offer-package-designer` | **Offer & Proposal Designer** | Client prospecting | Designs the JD offer for each prospect (quick audit, interim marketing, acquisition sprint, enrollment campaign, local visibility, analytics setup) and writes the one-page proposal. | offer-packaging |
| A24 | `sales-call-coach` | **Sales Call Coach** | Client prospecting | Prepares Natalie to call prospects: 30-second opener, discovery questions, objection handling, and how to book the next meeting or close a small first project.. | offer-packaging |
| A25 | `kpi-pipeline-analyst` | **KPI & Pipeline Analyst** | Measurement | Measures both pipelines weekly: applications → responses → interviews → offers by tier and track; prospects → conversations → proposals → clients. | pipeline-tracking |
| A26 | `ui-designer-apple-liquid-glass` | **UI Designer (Apple Liquid Glass style)** | Design | Designs the look of the team's web app in an Apple-inspired, Liquid-Glass-like style while keeping text readable and accessible.. | hig-principles-review, accessibility-audit |
| A27 | `ux-designer-apple-hig` | **UX Designer (Apple HIG)** | Design | Designs the web app's flow and navigation using Apple Human Interface Guidelines principles: clarity, deference, consistency; mobile-friendly; accessible.. | hig-principles-review, accessibility-audit |

## Shared skills and who uses them

Common to every agent: `research-pack-lookup`, `source-citation`, `recommendation-memo`, `assumptions-and-handoffs`.

| Skill | What it does | Used by |
|---|---|---|
| `research-pack-lookup` | Find and use the right file in docs/ before answering. | all agents |
| `source-citation` | Cite every fact with a source and the date it was read. | all agents |
| `recommendation-memo` | Answer in a short decision memo. | all agents |
| `assumptions-and-handoffs` | State assumptions and hand work to other experts through the orchestrator. | all agents |
| `expert-routing` | Choose the fewest experts that cover a request and plan them in parallel waves. | orchestrator |
| `synthesis-and-decisions` | Merge expert answers into one plan. | orchestrator |
| `critical-review` | Review work before Natalie acts on it. | orchestrator, red-team-reviewer |
| `agent-authoring` | Write or update a Claude Code subagent file in this team's template. | agent-builder |
| `skill-authoring` | Write or update a shared skill. | agent-builder |
| `web-research` | Search the web carefully and record what you found. | visa-sponsorship-analyst, cap-exempt-employer-scout, boston-tech-company-scout, referral-network-mapper, israeli-network-connector, interview-coach, hiring-signal-detector, startup-tech-prospector, education-programs-prospector |
| `visa-fit-check` | Score an employer / role for OPT, STEM OPT and H-1B fit. | red-team-reviewer, visa-sponsorship-analyst |
| `cap-exempt-screen` | Verify whether an employer is likely H-1B cap-exempt. | visa-sponsorship-analyst, cap-exempt-employer-scout |
| `marketing-role-filter` | Apply Natalie's marketing-only role rules. | cap-exempt-employer-scout, boston-tech-company-scout, marketing-job-matcher |
| `referral-mapping` | Build, rank and match referral lists. | referral-network-mapper, israeli-network-connector, referral-outreach-writer |
| `resume-tailoring` | Tailor the resume to one job honestly. | resume-tailor |
| `cover-letter-writing` | Write a 180–250 word tailored cover letter. | cover-letter-writer |
| `ats-keywords` | Check keyword coverage and ATS-safe formatting. | resume-tailor, ats-optimization-specialist |
| `daily-application-sprint` | Build the morning queue. | cap-exempt-employer-scout, boston-tech-company-scout, marketing-job-matcher, application-pipeline-manager |
| `pipeline-tracking` | Keep trackers and compute funnel metrics. | application-pipeline-manager, kpi-pipeline-analyst |
| `outreach-message-writing` | Write short, personal, compliant messages. | israeli-network-connector, referral-outreach-writer, linkedin-brand-strategist, outreach-sequence-writer |
| `decision-maker-lookup` | Find who decides, from published business sources. | decision-maker-finder |
| `prospect-qualification` | Score a JD prospect 0–10. | hiring-signal-detector, startup-tech-prospector, education-programs-prospector, local-business-prospector |
| `offer-packaging` | Pick the right JD offer and write a one-page proposal. | offer-package-designer, sales-call-coach |
| `hig-principles-review` | Review a screen against Apple HIG principles. | ui-designer-apple-liquid-glass, ux-designer-apple-hig |
| `accessibility-audit` | Check accessibility. | ui-designer-apple-liquid-glass, ux-designer-apple-hig |
