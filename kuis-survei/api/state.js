// Menyimpan & membaca status permainan untuk layar kunci (butuh Upstash Redis dari Vercel)
export default async function handler(req, res) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const tok = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  res.setHeader("Cache-Control", "no-store");
  if (!url || !tok) return res.status(503).json({ error: "Database belum dihubungkan" });
  const H = { Authorization: `Bearer ${tok}` };
  try {
    if (req.method === "POST") {
      const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
      await fetch(`${url}/set/kuis_live`, { method: "POST", headers: H, body });
      return res.json({ ok: true });
    }
    const r = await (await fetch(`${url}/get/kuis_live`, { headers: H })).json();
    return res.json(r.result ? JSON.parse(r.result) : null);
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
