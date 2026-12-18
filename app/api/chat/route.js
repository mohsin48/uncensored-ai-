export const runtime = "nodejs";

export async function POST(req) {
  try {
    const { messages, mode = "cloud" } = await req.json();
    if (!Array.isArray(messages) || !messages.length) {
      return Response.json({ error: "Send a message first." }, { status: 400 });
    }

    if (mode === "local") {
      const base = (process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434").replace(/\/+$/, "");
      const r = await fetch(base + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.OLLAMA_MODEL || "qwen2.5:3b",
          messages,
          stream: false
        })
      });
      const d = await r.json();
      if (!r.ok) {
        return Response.json({ error: d.error || "Ollama is unavailable from this server." }, { status: 502 });
      }
      return Response.json({ reply: d.message?.content || "No response returned." });
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return Response.json(
        { error: "Cloud mode requires OPENROUTER_API_KEY in Vercel Environment Variables. Add it and redeploy." },
        { status: 503 }
      );
    }

    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + process.env.OPENROUTER_API_KEY,
        "HTTP-Referer": process.env.APP_URL || "https://uncensored-ai-hiskids-projects.vercel.app",
        "X-Title": "UNCENSORED AI"
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "openrouter/free",
        messages,
        temperature: 0.7
      })
    });
    const d = await r.json();
    if (!r.ok) {
      return Response.json(
        { error: d.error?.message || "OpenRouter request failed. Check your API key and free model availability." },
        { status: r.status }
      );
    }
    return Response.json({ reply: d.choices?.[0]?.message?.content || "No response returned." });
  } catch (e) {
    return Response.json({ error: e.message || "Unexpected server error." }, { status: 500 });
  }
}