// POST /api/team  { messages: [...] }
// "Ask the whole team": step 1, the orchestrator (small, fast model) picks 2–5 experts and writes each a brief.
// Step 2: the orchestrator answers in one streamed memo that brings in each chosen expert's section,
// written with that expert's own instructions summary (kept compact for the free Groq limits).
import { AGENTS, readRequest, cleanMessages, streamChat, completeJson, modelFor, json } from "../lib/groq.mjs";

const EXPERTS = Object.keys(AGENTS).filter((n) => !["orchestrator", "agent-builder"].includes(n));

export default async (req) => {
  const { body, error } = await readRequest(req);
  if (error) return error;
  const messages = cleanMessages(body.messages);
  if (!messages) return json(400, { error: "Send at least one user message." });
  const question = messages[messages.length - 1].content;

  const roster = EXPERTS.map((n) => `- ${n}: ${AGENTS[n].brief.slice(0, 260)}`).join("\n");
  let plan;
  try {
    plan = await completeJson({
      model: modelFor("haiku"),
      system: `You are Maya, the orchestrator of an expert team. Choose the fewest experts (2 to 5) who should answer the user's request, from this roster:\n${roster}\n\nReturn JSON: {"plan": "one sentence for the user", "experts": [{"agent": "<exact id>", "brief": "what this expert should cover"}], "red_team": true|false}. Set red_team true for immigration, money, contracts or messages to real people.`,
      user: question,
    });
  } catch (e) {
    return json(e.status === 429 ? 429 : 502, { error: e.message });
  }
  let experts = (plan.experts || []).filter((e) => e && AGENTS[e.agent] && EXPERTS.includes(e.agent));
  experts = experts.filter((e, i) => experts.findIndex((x) => x.agent === e.agent) === i).slice(0, 5);
  if (!experts.length) experts = [{ agent: "marketing-job-matcher", brief: question }];
  if (plan.red_team && !experts.some((e) => e.agent === "red-team-reviewer")) experts.push({ agent: "red-team-reviewer", brief: "Check the answer for risks and rule violations." });

  const sections = experts.map((e) => {
    const a = AGENTS[e.agent];
    // Compact expert context: their agent file (without the long generic parts) + first knowledge doc.
    const core = a.system.split("## Running in the web app")[0].slice(0, 1500);
    const know = (a.system.split("## Your knowledge folder")[1] || "").slice(0, 1000);
    return `<expert id="${e.agent}" name="${a.persona}" title="${a.title}">\nBrief: ${e.brief}\n${core}\nKnowledge excerpt:${know}\n</expert>`;
  }).join("\n\n");

  const orch = AGENTS.orchestrator;
  const system = `${orch.system.split("## Running in the web app")[0].slice(0, 3000)}

## Whole-team mode (web app)
You are Maya. You routed this request to the experts below. Write ONE combined answer in Markdown:
1. A short "Plan" line naming who you brought in.
2. One section per expert, headed "### <Name> · <Title>", written in that expert's voice and method, using only the facts in their context. Sign each section with "— <Name>".
3. If the red-team-reviewer is included, their section gives PASS / FIX / STOP.
4. End with "### Decisions for Natalie" (max 3) and "### Next 3 actions".
STRICT: never write a specific person's name, email, phone number, or a specific job posting, job ID or opening date unless the user provided it: you cannot browse. Say where and how to find it instead, with placeholders like [Director name]. Never invent numbers or rules; say "not verified" when live checking is needed. Answer in the user's language.

${sections}`;
  const prefix = `**Plan:** ${plan.plan || "Bringing in the right experts."}\n\n`;
  return streamChat({ model: modelFor("opus"), system, messages, prefix });
};

export const config = { path: "/api/team" };
