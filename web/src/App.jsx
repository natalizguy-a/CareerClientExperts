import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TEAM from "./generated/team.json";
import { streamText, getStatus, setPassword, ApiError } from "./api.js";

const BY = Object.fromEntries(TEAM.map((a) => [a.name, a]));
const ORCH = BY.orchestrator;
const TEAM_ID = "__team__";
const GROUPS = [
  ["Coordination", ["Leadership", "Team building", "Quality control"]],
  ["Job search · find", ["Job search", "Work authorization"]],
  ["Job search · referrals & brand", ["Referrals", "Personal brand"]],
  ["Job search · apply", ["Applications"]],
  ["JD Digital clients", ["Client prospecting"]],
  ["Measurement & design", ["Measurement", "Design"]],
];
const SUGGEST = {
  [TEAM_ID]: [
    "Plan my morning: referral asks, 3 hours of applications, and 5 prospect calls.",
    "Which Boston employers give me the best path from OPT to STEM OPT to H-1B?",
    "Build a 1-week plan to win my first 2 JD clients in Cambridge.",
  ],
  "visa-sponsorship-analyst": ["What changed for H-1B in 2026, and what does it mean for me?", "Is a 15-person startup a good STEM OPT employer?"],
  "cap-exempt-employer-scout": ["Which cap-exempt employers in Cambridge should I check first, and which titles do I search?"],
  "marketing-job-matcher": ["Score this job for me: (paste the description)"],
  "resume-tailor": ["Write 3 bullet options for my JD Digital Marketing founder role."],
  "education-programs-prospector": ["When should I contact summer camps, and with what offer?"],
  "outreach-sequence-writer": ["Write a first email to a Cambridge after-school program director."],
};

function Md({ text }) {
  return <div className="md"><ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown></div>;
}
const Avatar = ({ a, size = 34 }) => (
  <span className={`avatar c-${a.color}`} style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden>{a.persona[0]}</span>
);
const Badge = ({ m }) => <span className={`badge m-${m}`}>{m}</span>;

function Sidebar({ selected, onSelect, open, query, setQuery }) {
  const q = query.trim().toLowerCase();
  const match = (a) => !q || `${a.persona} ${a.title} ${a.description}`.toLowerCase().includes(q);
  return (
    <nav className={`sidebar ${open ? "open" : ""}`} aria-label="Experts">
      <div className="brand">
        <strong>Career &amp; Client Experts</strong>
        <span>{TEAM.length} AI agents for Natalie · job search + JD Digital Marketing</span>
        <span className="links"><a href="/about.html">How it was built</a> · <a href="https://github.com/natalizguy-a/CareerClientExperts" target="_blank" rel="noopener">Source code</a></span>
      </div>
      <button className={`team-btn ${selected === TEAM_ID ? "active" : ""}`} onClick={() => onSelect(TEAM_ID)}>
        <Avatar a={ORCH} />
        <span className="who"><span className="l1">Ask the whole team <Badge m={ORCH.model} /></span><span className="l2">{ORCH.persona} routes your question to the right experts</span></span>
      </button>
      <input className="search" placeholder="Search experts…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search experts" />
      {GROUPS.map(([label, doms]) => {
        const list = TEAM.filter((a) => doms.includes(a.domain) && match(a));
        if (!list.length) return null;
        return (
          <div key={label} className="group">
            <div className="glabel">{label}</div>
            {list.map((a) => (
              <button key={a.name} className={`agent ${selected === a.name ? "active" : ""}`} onClick={() => onSelect(a.name)} title={`${a.voice}\n${a.style}`}>
                <Avatar a={a} size={30} />
                <span className="who"><span className="l1">{a.persona} <Badge m={a.model} /></span><span className="l2">{a.title}</span></span>
              </button>
            ))}
          </div>
        );
      })}
    </nav>
  );
}

export default function App() {
  const [selected, setSelected] = useState(TEAM_ID);
  const [threads, setThreads] = useState({});
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [needPw, setNeedPw] = useState(false);
  const [status, setStatus] = useState(null);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const endRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => { getStatus().then(setStatus); }, []);
  const msgs = threads[selected] || [];
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs]);
  const agent = selected === TEAM_ID ? null : BY[selected];
  const suggestions = useMemo(() => SUGGEST[selected] || [`What do you do, ${agent?.persona}, and what should I ask you first?`], [selected, agent]);

  async function send(text) {
    const content = (text ?? input).trim();
    if (!content || busy) return;
    setErr(""); setInput(""); setBusy(true);
    const key = selected;
    const history = [...(threads[key] || []), { role: "user", content }];
    setThreads((t) => ({ ...t, [key]: [...history, { role: "assistant", content: "" }] }));
    const ctrl = new AbortController(); abortRef.current = ctrl;
    const append = (chunk) => setThreads((t) => {
      const list = [...(t[key] || [])];
      list[list.length - 1] = { role: "assistant", content: list[list.length - 1].content + chunk };
      return { ...t, [key]: list };
    });
    try {
      if (key === TEAM_ID) await streamText("/api/team", { messages: history }, append, ctrl.signal);
      else await streamText("/api/chat", { agent: key, messages: history }, append, ctrl.signal);
    } catch (e) {
      if (e.name !== "AbortError") {
        if (e instanceof ApiError && e.code === "password") setNeedPw(true);
        setErr(e.message);
        setThreads((t) => ({ ...t, [key]: (t[key] || []).slice(0, -1) }));
      }
    } finally { setBusy(false); }
  }

  return (
    <div className="app">
      <Sidebar selected={selected} onSelect={(id) => { setSelected(id); setMenu(false); setErr(""); }} open={menu} query={query} setQuery={setQuery} />
      <main className="main">
        <header className="top">
          <button className="menu" onClick={() => setMenu(!menu)} aria-label="Show experts">☰</button>
          {agent ? (
            <div className="head"><Avatar a={agent} size={40} /><div><h1>{agent.persona} · {agent.title}</h1><p>{agent.description}</p>
              <p className="meta"><Badge m={agent.model} /> {agent.voice} · Knowledge: {agent.knowledge.length} files in <code>knowledge/{agent.name}/</code></p></div></div>
          ) : (
            <div className="head"><Avatar a={ORCH} size={40} /><div><h1>Ask the whole team</h1><p>{ORCH.persona}, the orchestrator, picks the right experts for your question and brings back one combined answer with decisions and next actions.</p></div></div>
          )}
        </header>
        {status && !status.ai && !status.offline && (
          <div className="notice">The AI key isn't connected yet: the team, their knowledge and the research are all here, but chat needs a free Groq key. (Owner: add <code>GROQ_API_KEY</code> in Netlify → Environment variables.)</div>
        )}
        <section className="thread" aria-live="polite">
          {!msgs.length && (
            <div className="empty">
              <p>{agent ? `Ask ${agent.persona} anything about ${agent.domain.toLowerCase()}.` : `Ask ${ORCH.persona} anything. She'll bring in the right experts.`}</p>
              <div className="chips">{suggestions.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              {m.role === "assistant" ? (m.content ? <Md text={m.content} /> : <span className="typing">Thinking…</span>) : <p>{m.content}</p>}
            </div>
          ))}
          <div ref={endRef} />
        </section>
        {err && <div className="error" role="alert">{err}</div>}
        {needPw && (
          <form className="pw" onSubmit={(e) => { e.preventDefault(); setPassword(e.target.pw.value); setNeedPw(false); setErr(""); }}>
            <input name="pw" type="password" placeholder="App password" aria-label="App password" /><button>Save</button>
          </form>
        )}
        <form className="composer" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder={agent ? `Message ${agent.persona}…` : "Message the whole team…"} rows={2}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} aria-label="Message" />
          {busy ? <button type="button" onClick={() => abortRef.current?.abort()}>Stop</button> : <button disabled={!input.trim()}>Send</button>}
        </form>
        <p className="foot">Answers are AI drafts for Natalie to review. Immigration information is research, not legal advice: confirm with your DSO or an immigration attorney. Nothing is sent or submitted automatically.</p>
      </main>
    </div>
  );
}
