// Build step: read the team from this repository and write two generated files.
//   src/generated/team.json                -> browser: names, titles, personalities, models (no prompts)
//   netlify/lib/generated/team-server.json -> Netlify Functions only: system prompts
// Sources: ../.claude/agents/*.md, ../.claude/skills/*/SKILL.md, ../knowledge/<agent>/, ../docs/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.resolve(WEB, "..");
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const walk = (dir, base = dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const full = path.join(dir, e.name);
        return e.isDirectory() ? walk(full, base) : [path.relative(base, full).split(path.sep).join("/")];
      }).sort()
    : [];
const clip = (s, n) => (s.length > n ? s.slice(0, n) + "\n…(truncated; full file in the repository)" : s);

// Which research files each domain reads (kept small: the free Groq tier allows ~12K tokens per minute).
const DOCS_BY_DOMAIN = {
  Leadership: ["01-goals-and-profile.md", "12-compliance-and-ethics.md"],
  "Team building": ["README.md"],
  "Quality control": ["12-compliance-and-ethics.md", "02-work-authorization-opt-stem-h1b.md"],
  "Work authorization": ["02-work-authorization-opt-stem-h1b.md", "03-cap-exempt-employers-boston.md"],
  "Job search": ["05-marketing-role-definition.md", "03-cap-exempt-employers-boston.md", "04-boston-cambridge-tech-market.md"],
  Referrals: ["06-referral-strategy.md", "01-goals-and-profile.md"],
  "Personal brand": ["01-goals-and-profile.md"],
  Applications: ["08-resume-cover-letter-ats.md", "07-application-system-daily.md"],
  "Client prospecting": ["09-jd-client-segments.md", "10-outreach-and-decision-makers.md", "11-offers-and-pricing.md"],
  Measurement: ["07-application-system-daily.md"],
  Design: [],
};

const WEB_NOTE = `## Running in the web app
You are answering inside a web chat, not Claude Code. You have no tools: you cannot browse, read files, run code or contact other agents. Everything you would normally read is included below. Cite it by path (e.g. docs/05-marketing-role-definition.md). If something needs live checking (job openings, E-Verify status, current rules), say "not verified" and say exactly how to verify it. STRICT: never write a specific person's name, email address, phone number, or a specific job posting / job ID / date of an opening unless the user gave it to you. You cannot browse, so instead write where and how to find it (e.g. "the program director: check the 'Our team' page" or "search careers.mit.edu for 'marketing'"), and use placeholders like [Director name]. Never invent numbers. Keep answers focused (about 350 words unless asked for more), in clear Markdown. Answer in the language the user writes in (Hebrew or English).`;

const domains = {};
for (const line of read("docs", "expert-roster.md").split("\n")) {
  const m = line.match(/^\| A\d+ \| `([a-z0-9-]+)` \| \*\*(.+?)\*\* \| ([^|]+) \|/);
  if (m) domains[m[1]] = m[3].trim();
}

const files = fs.readdirSync(path.join(ROOT, ".claude", "agents")).filter((f) => f.endsWith(".md")).sort();
const publicTeam = [];
const serverTeam = {};
for (const file of files) {
  const { data, content } = matter(read(".claude", "agents", file));
  const name = data.name;
  const title = (content.match(/^# (.+)$/m) || [])[1] || name;
  const persona = (content.match(/Your name is \*\*(.+?)\*\*/) || [])[1] || title;
  const voice = (content.match(/- \*\*Voice:\*\* (.+)/) || [])[1] || "";
  const style = (content.match(/- \*\*Working style:\*\* (.+)/) || [])[1] || "";
  const domain = domains[name] || "Other";
  const skills = (data.skills || []).slice(4).map((s) => {
    const body = matter(read(".claude", "skills", s, "SKILL.md")).content.replace(/## Used by[\s\S]*$/, "").trim();
    return `<skill name="${s}">\n${clip(body, 1200)}\n</skill>`;
  });
  const kdir = path.join(ROOT, "knowledge", name);
  const knowledge = walk(kdir).filter((f) => f.endsWith(".md") && f !== "README.md").map(
    (f) => `<document path="knowledge/${name}/${f}">\n${clip(fs.readFileSync(path.join(kdir, f), "utf8").trim(), 2500)}\n</document>`
  );
  const docs = (DOCS_BY_DOMAIN[domain] || []).map(
    (f) => `<document path="docs/${f}">\n${clip(read("docs", f).trim(), 3500)}\n</document>`
  );
  serverTeam[name] = {
    persona, title, domain,
    model: data.model || "sonnet",
    brief: `${persona} (${name}), ${title}: ${data.description}`,
    system: [content.trim(), WEB_NOTE, "## Your skills", ...skills, `## Your knowledge folder (knowledge/${name}/)`, ...knowledge, "## Research pack files for your domain", ...docs].join("\n\n"),
  };
  publicTeam.push({ name, persona, title, domain, model: data.model || "sonnet", color: data.color || "blue", description: data.description, voice, style, knowledge: walk(kdir) });
}
if (!serverTeam.orchestrator) throw new Error("orchestrator not found");

const write = (rel, obj) => {
  const out = path.join(WEB, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(obj, null, 1) + "\n");
  return `${rel} (${Math.round(fs.statSync(out).size / 1024)} KB)`;
};
const sizes = Object.values(serverTeam).map((a) => a.system.length);
console.log(`Team: ${publicTeam.length} agents; largest prompt ${Math.max(...sizes)} chars\n  ` +
  write("src/generated/team.json", publicTeam) + "\n  " + write("netlify/lib/generated/team-server.json", { agents: serverTeam }));
