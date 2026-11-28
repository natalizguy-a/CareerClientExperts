# How to talk to your experts

In Claude Code (claude.ai/code → this repository → **New session**, so the agents load), type `@agent-` and the agent's name. In the web app, click the expert in the sidebar, or use **Ask the whole team**.

## The one you'll use most: the orchestrator (Miriam)

```
@agent-orchestrator Get tomorrow morning's queue ready: 100 hi-tech/startup marketing jobs and 100 cap-exempt marketing jobs (Cambridge first, then Boston, then NYC hybrid/remote), each with visa fit, referral match, tier, and a tailored resume summary + cover letter for Tier A. Then find 10 JD Digital Marketing prospects in Cambridge with the decision-maker and a first message.
```

```
@agent-orchestrator I have 3 hours tomorrow morning. Plan them: referral asks, applications, and prospect calls.
```

## Job search

| Expert | Example prompt |
|---|---|
| `visa-sponsorship-analyst` (Esther) | `@agent-visa-sponsorship-analyst Check visa fit for these 5 employers: <list>. E-Verify, cap-exempt, H-1B history, and whether the role is analytics-related.` |
| `cap-exempt-employer-scout` (Noa) | `@agent-cap-exempt-employer-scout Find marketing and communications jobs posted this week at Harvard, MIT, BU, Tufts, Northeastern, Lesley, MGH and Deborah-Farber.` |
| `boston-tech-company-scout` (Eitan) | `@agent-boston-tech-company-scout List Cambridge and Boston tech companies that raised Series B+ this year and are hiring marketers.` |
| `marketing-job-matcher` (Ruth) | `@agent-marketing-job-matcher Score this job and tell me the tier: <paste job description>` |
| `referral-network-mapper` (Joseph) | `@agent-referral-network-mapper Here are my contacts (private): <paste rows>. Rank them and match them to open marketing roles.` |
| `israeli-network-connector` (Yael) | `@agent-israeli-network-connector Find 15 Israeli marketing professionals in Boston and NYC tech to connect with this week, with a short note for each.` |
| `referral-outreach-writer` (Lior) | `@agent-referral-outreach-writer Write a referral ask to my ex-colleague for job ID 12345 at <company>.` |
| `resume-tailor` (Rebecca) | `@agent-resume-tailor Tailor my resume for this job: <paste>. Flag any number you need from me.` |
| `cover-letter-writer` (Samuel) | `@agent-cover-letter-writer Write a cover letter for the Tufts Digital Marketing Manager role.` |
| `ats-optimization-specialist` (Levi) | `@agent-ats-optimization-specialist Check my resume against this job description: <paste both>.` |
| `application-pipeline-manager` (Tamar) | `@agent-application-pipeline-manager Build tomorrow's queue from these jobs and tell me which follow-ups are due.` |
| `interview-coach` (Joshua) | `@agent-interview-coach Prepare me for a recruiter screen at Boston Children's: questions, STAR stories, and my work-authorization answer.` |
| `linkedin-brand-strategist` (Abigail) | `@agent-linkedin-brand-strategist Rewrite my LinkedIn headline and About for growth and digital marketing roles.` |

## JD Digital Marketing clients

| Expert | Example prompt |
|---|---|
| `hiring-signal-detector` (Caleb) | `@agent-hiring-signal-detector Find 10 companies in Cambridge with a marketing job open for 3+ weeks, and frame an interim-marketing offer for each.` |
| `startup-tech-prospector` (Daniel) | `@agent-startup-tech-prospector Find seed to Series A startups in Kendall Square with no marketing hire yet.` |
| `education-programs-prospector` (Hannah) | `@agent-education-programs-prospector List 20 summer camps and after-school programs in Cambridge and Somerville and when their registration opens.` |
| `local-business-prospector` (Jonah) | `@agent-local-business-prospector Find 15 Central Square businesses with weak Google reviews and no ads.` |
| `decision-maker-finder` (Leah) | `@agent-decision-maker-finder Who decides marketing at these 10 prospects? Published business contacts only.` |
| `outreach-sequence-writer` (Simon) | `@agent-outreach-sequence-writer Write the 5-touch sequence for this camp director.` |
| `offer-package-designer` (Sarah) | `@agent-offer-package-designer Write a one-page proposal for an enrollment campaign for a Cambridge after-school program.` |
| `sales-call-coach` (David) | `@agent-sales-call-coach Give me a call script and objection answers for companies with an open marketing job.` |
| `kpi-pipeline-analyst` (Naomi) | `@agent-kpi-pipeline-analyst Here is this week's tracker: <paste>. What should I change?` |

## Team and quality

| Expert | Example prompt |
|---|---|
| `red-team-reviewer` (Deborah) | `@agent-red-team-reviewer Review this cover letter and this visa-fit table before I use them.` |
| `agent-builder` (Nathan) | `@agent-agent-builder Add an expert for salary negotiation, with its own skill and knowledge folder.` |
| `ui-designer-apple-liquid-glass` (Sable) | `@agent-ui-designer-apple-liquid-glass Make the web app's sidebar easier to scan.` |
| `ux-designer-apple-hig` (Wren) | `@agent-ux-designer-apple-hig Review the mobile flow of the web app.` |

## Give an expert new knowledge

Drop a file into `knowledge/<agent>/docs/` (for example a job description, your base resume without private details, or a PDF) and push. Then ask: `@agent-resume-tailor Use my base resume in your knowledge folder to tailor for <job>.`
