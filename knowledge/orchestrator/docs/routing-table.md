# Routing table: which expert for which request

| Request type | Experts (in this order / in parallel) |
|---|---|
| "Find me jobs for tomorrow morning" | boston-tech-company-scout ‖ cap-exempt-employer-scout → marketing-job-matcher → visa-sponsorship-analyst ‖ referral-network-mapper → resume-tailor ‖ cover-letter-writer → application-pipeline-manager |
| "Build my referral list" | referral-network-mapper ‖ israeli-network-connector → referral-outreach-writer |
| "Tailor my resume for this job" | marketing-job-matcher (fit check) → resume-tailor → ats-optimization-specialist → cover-letter-writer |
| "Is this employer good for my visa?" | visa-sponsorship-analyst → red-team-reviewer |
| "Find JD clients this week" | hiring-signal-detector ‖ startup-tech-prospector ‖ education-programs-prospector ‖ local-business-prospector → decision-maker-finder → outreach-sequence-writer → offer-package-designer |
| "Prepare me for a sales call" | sales-call-coach ← offer-package-designer |
| "Prepare me for an interview" | interview-coach ← marketing-job-matcher (job brief) |
| "How are we doing?" | kpi-pipeline-analyst |
| "Add a new expert" | agent-builder |

Source: docs/README.md, docs/expert-roster.md (this repository).
