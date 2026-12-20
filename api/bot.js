const crypto = require("crypto");
const T = process.env.BOT_TOKEN;
const API = m => `https://api.telegram.org/bot${T}/${m}`;
const call = (m, b) => fetch(API(m), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(r => r.json());

function userId(initData) {
  if (!initData) return null;
  const p = new URLSearchParams(initData), h = p.get("hash");
  p.delete("hash");
  const s = [...p.entries()].map(([k, v]) => k + "=" + v).sort().join("\n");
  const sec = crypto.createHmac("sha256", "WebAppData").update(T).digest();
  if (crypto.createHmac("sha256", sec).update(s).digest("hex") !== h) return null;
  if (Date.now() / 1000 - Number(p.get("auth_date")) > 86400) return null;
  try { return JSON.parse(p.get("user")).id; } catch (e) { return null; }
}

module.exports = async (req, res) => {
  if (!T) return res.status(500).json({ ok: false, error: "BOT_TOKEN env var is missing on Vercel" });
  const host = "https://" + req.headers.host;
  const WS = crypto.createHash("sha256").update(T).digest("hex");

  // One-time setup: open /api/bot?key=YOUR_SETUP_KEY in the browser
  if (req.method === "GET") {
    if (!process.env.SETUP_KEY || req.query.key !== process.env.SETUP_KEY) return res.status(403).send("Wrong key");
    const out = {};
    out.webhook = await call("setWebhook", { url: host + "/api/bot", secret_token: WS, allowed_updates: ["message"] });
    out.menu = await call("setChatMenuButton", { menu_button: { type: "web_app", text: "Open Toolkit", web_app: { url: host } } });
    out.commands = await call("setMyCommands", { commands: [{ command: "start", description: "Open Multi-Chain Toolkit" }] });
    return res.status(200).json(out);
  }

  const b = req.body || {};

  // Telegram webhook (the /start message)
  if (b.update_id !== undefined) {
    if (req.headers["x-telegram-bot-api-secret-token"] !== WS) return res.status(403).end();
    const m = b.message;
    if (m && m.text && m.text.startsWith("/start")) {
      await call("sendMessage", {
        chat_id: m.chat.id,
        text: "Welcome to Multi-Chain Toolkit!\n\nAnalyze wallets, contracts and deployers on TRON, BSC, Ethereum and Solana. Exported files and alerts are sent to this chat.",
        reply_markup: { inline_keyboard: [[{ text: "Open Toolkit", web_app: { url: host } }]] }
      });
    }
    return res.status(200).json({ ok: true });
  }

  // Calls from the mini app (checked with Telegram initData)
  const id = userId(b.initData);
  if (!id) return res.status(401).json({ ok: false, error: "Invalid Telegram session" });

  if (b.action === "file") {
    const fd = new FormData();
    fd.append("chat_id", String(id));
    fd.append("caption", "Exported from Multi-Chain Toolkit");
    fd.append("document", new Blob([String(b.text || "")]), String(b.name || "file.txt").replace(/[^\w.\-]/g, "_"));
    const r = await fetch(API("sendDocument"), { method: "POST", body: fd }).then(r => r.json());
    return res.status(200).json({ ok: r.ok, error: r.description });
  }
  if (b.action === "alert") {
    const r = await call("sendMessage", { chat_id: id, text: String(b.text || "").slice(0, 3500) });
    return res.status(200).json({ ok: r.ok, error: r.description });
  }
  return res.status(400).json({ ok: false, error: "Unknown action" });
};
