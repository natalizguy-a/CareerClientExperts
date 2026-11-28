// Browser-side calls to the Netlify Functions. The Groq API key never touches this code.
const PW = "cce-password";
export const getPassword = () => { try { return sessionStorage.getItem(PW) || ""; } catch { return ""; } };
export const setPassword = (v) => { try { sessionStorage.setItem(PW, v); } catch { /* storage unavailable */ } };

export class ApiError extends Error {
  constructor(message, code) { super(message); this.code = code; }
}

export async function getStatus() {
  try { const r = await fetch("/api/status"); return r.ok ? r.json() : { ai: false, offline: true }; }
  catch { return { ai: false, offline: true }; }
}

// Streams plain text from /api/chat or /api/team; calls onText with each chunk.
export async function streamText(path, body, onText, signal) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json", "x-app-password": getPassword() },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) {
    let data = {};
    try { data = await res.json(); } catch { /* not JSON */ }
    if (res.status === 404) throw new ApiError("The API isn't available here. Run with `netlify dev` or open the deployed site.");
    throw new ApiError(data.error || `Request failed (${res.status}).`, data.code);
  }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    onText(dec.decode(value, { stream: true }));
  }
}
