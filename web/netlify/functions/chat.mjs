// POST /api/chat  { agent: "resume-tailor", messages: [{role, content}, ...] }
// Streams one expert's answer as plain text. Each expert answers with its own instructions, skills, knowledge folder and model tier.
import { AGENTS, readRequest, cleanMessages, streamChat, modelFor, json } from "../lib/groq.mjs";

export default async (req) => {
  const { body, error } = await readRequest(req);
  if (error) return error;
  const agent = AGENTS[body.agent];
  if (!agent) return json(400, { error: "Unknown agent." });
  const messages = cleanMessages(body.messages);
  if (!messages) return json(400, { error: "Send at least one user message." });
  return streamChat({ model: modelFor(agent.model), system: agent.system, messages });
};

export const config = { path: "/api/chat" };
