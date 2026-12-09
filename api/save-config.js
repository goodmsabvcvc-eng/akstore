export default async function handler(req, res) {
  if (req.method !== "POST") { res.status(405).json({ ok: false }); return; }
  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
  const REPO = process.env.REPO || "goodmsabvcvc-eng/akstore";
  const BRANCH = process.env.BRANCH || "main";
  if (!GITHUB_TOKEN || !ADMIN_PASSWORD) { res.status(500).json({ ok: false }); return; }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body.password !== "string" || body.password !== ADMIN_PASSWORD) {
    res.status(401).json({ ok: false, error: "auth" }); return;
  }
  if (body.check === true) { res.status(200).json({ ok: true }); return; }

  const config = body.config;
  const invalid = validateConfig(config);
  if (invalid) { res.status(400).json({ ok: false, error: invalid }); return; }

  const headers = {
    Authorization: "Bearer " + GITHUB_TOKEN,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "akstore-admin"
  };
  const api = "https://api.github.com/repos/" + REPO + "/contents/config.json";
  try {
    const cur = await fetch(api + "?ref=" + encodeURIComponent(BRANCH), { headers });
    if (!cur.ok) { res.status(502).json({ ok: false, error: "read" }); return; }
    const sha = (await cur.json()).sha;
    const content = Buffer.from(JSON.stringify(config, null, 2) + "\n", "utf8").toString("base64");
    const put = await fetch(api, {
      method: "PUT", headers,
      body: JSON.stringify({ message: "Update site settings", content, sha, branch: BRANCH })
    });
    if (!put.ok) { res.status(502).json({ ok: false, error: "write" }); return; }
    const out = await put.json();
    res.status(200).json({ ok: true, commit: out.commit && out.commit.sha ? out.commit.sha.slice(0, 7) : null });
  } catch (e) {
    res.status(502).json({ ok: false, error: "net" });
  }
}

function validateConfig(c) {
  if (!c || typeof c !== "object" || Array.isArray(c)) return "shape";
  if (typeof c.brand !== "string" || typeof c.whatsapp !== "string") return "shape";
  if (!Array.isArray(c.services) || c.services.length < 1 || c.services.length > 50) return "services";
  for (const s of c.services) {
    if (!s || typeof s.id !== "string" || typeof s.name !== "string" || !Array.isArray(s.fields)) return "services";
  }
  if (JSON.stringify(c).length > 200000) return "size";
  return null;
}
