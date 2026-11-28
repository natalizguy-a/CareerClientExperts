// GET /api/status -> tells the browser whether the AI key and optional password are configured (never the values).
export default async () =>
  new Response(JSON.stringify({ ai: Boolean(process.env.GROQ_API_KEY), password: Boolean(process.env.APP_PASSWORD) }), {
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export const config = { path: "/api/status" };
