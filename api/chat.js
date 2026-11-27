export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(503).json({ error: "The cloud AI key is not configured. Add OPENAI_API_KEY in your Vercel project environment variables." });
  try {
    const body = req.body || {};
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "Message is required." });
    if (message.length > 12000) return res.status(413).json({ error: "Message is too long. Please shorten it." });
    const incoming = Array.isArray(body.history) ? body.history.slice(-16) : [];
    const safeHistory = incoming.filter(m => m && ["user","assistant"].includes(m.role) && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 12000) }));
    // Ensure the latest user message is included once at the end.
    if (!safeHistory.length || safeHistory[safeHistory.length - 1].role !== "user" ||
        safeHistory[safeHistory.length - 1].content !== message) {
      safeHistory.push({ role: "user", content: message });
    }
    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: "You are FRIDAY, a capable, calm, friendly personal AI assistant inspired by a fictional futuristic assistant. Be accurate, clear and practical. Do not claim to have performed actions you cannot perform. You cannot access the user's device, files, camera, microphone, accounts or the live web unless a specific connected tool is provided. Admit uncertainty and ask before consequential actions." },
          ...safeHistory
        ],
        temperature: 0.6
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data?.error?.message || "The AI provider returned an error." });
    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: "The AI provider returned an empty response." });
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: "Server error while contacting the AI provider." });
  }
}