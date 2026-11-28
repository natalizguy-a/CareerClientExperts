// Offline test of the Netlify Functions with a fake Groq API (no key or network needed).
import assert from "node:assert";
process.env.GROQ_API_KEY = "test-key";
const calls = [];
globalThis.fetch = async (url, init) => {
  const body = JSON.parse(init.body);
  calls.push(body);
  if (!body.stream) {
    return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ plan: "Bringing in Esther and Noa.", experts: [{ agent: "visa-sponsorship-analyst", brief: "visa" }, { agent: "cap-exempt-employer-scout", brief: "list" }, { agent: "not-a-real-agent", brief: "x" }], red_team: true }) } }] }), { status: 200 });
  }
  const sse = ['data: {"choices":[{"delta":{"content":"Hello "}}]}', 'data: {"choices":[{"delta":{"content":"Natalie"}}]}', "data: [DONE]", ""].join("\n");
  return new Response(sse, { status: 200 });
};
const chat = (await import("../netlify/functions/chat.mjs")).default;
const team = (await import("../netlify/functions/team.mjs")).default;
const post = (b) => new Request("http://x/api", { method: "POST", body: JSON.stringify(b) });

let r = await chat(post({ agent: "resume-tailor", messages: [{ role: "user", content: "hi" }] }));
assert.equal(await r.text(), "Hello Natalie");
assert.equal(calls[0].model, "openai/gpt-oss-120b");
assert.ok(calls[0].messages[0].content.includes("Rebecca"));

r = await chat(post({ agent: "ats-optimization-specialist", messages: [{ role: "user", content: "hi" }] }));
await r.text();
assert.equal(calls[1].model, "openai/gpt-oss-20b", "haiku tier uses the small model");

r = await chat(post({ agent: "nope", messages: [{ role: "user", content: "hi" }] }));
assert.equal(r.status, 400);

r = await team(post({ messages: [{ role: "user", content: "Best visa path?" }] }));
const t = await r.text();
assert.ok(t.startsWith("**Plan:** Bringing in Esther and Noa."));
const sys = calls[calls.length - 1].messages[0].content;
assert.ok(sys.includes('expert id="visa-sponsorship-analyst"') && sys.includes('expert id="red-team-reviewer"') && !sys.includes("not-a-real-agent"));
console.log("team system prompt chars:", sys.length);

// fallback on retired model
let n = 0;
globalThis.fetch = async (url, init) => { n++; const b = JSON.parse(init.body); if (b.model === "openai/gpt-oss-120b") return new Response('{"error":{"message":"model decommissioned"}}', { status: 400 }); return new Response('data: {"choices":[{"delta":{"content":"ok from ' + b.model + '"}}]}\n', { status: 200 }); };
r = await chat(post({ agent: "orchestrator", messages: [{ role: "user", content: "hi" }] }));
assert.equal(await r.text(), "ok from llama-3.3-70b-versatile");

delete process.env.GROQ_API_KEY;
r = await chat(post({ agent: "orchestrator", messages: [{ role: "user", content: "hi" }] }));
assert.equal(r.status, 503);
console.log("All function tests passed.");
