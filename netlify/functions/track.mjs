// POST /api/track — anonim hodisa yozadi: tashrif, noyob foydalanuvchi, referal tugmasi bosilishi.
// IP, cookie yoki shaxsiy ma'lumot SAQLANMAYDI.
import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";

export const config = { path: "/api/track" };

const TYPES = new Set(["visit", "unique", "ref_click", "tg_click"]);
const LANGS = new Set(["uz", "ru", "en"]);
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pingdom|preview|facebookexternalhit|monitor/i;
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const clean = (v, n = 30) => String(v || "").toLowerCase().replace(/[^a-z0-9.\-]/g, "").slice(0, n);
const pageSlug = (p) => {
  const s = String(p || "/").split(/[?#]/)[0].toLowerCase().replace(/[^a-z0-9\-/]/g, "").replace(/^\/+|\/+$/g, "").replace(/\//g, "~").slice(0, 80);
  return s || "home";
};
const tashkentDay = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10).replace(/-/g, "");

export default async (req, context) => {
  if (req.method !== "POST") return json({ ok: false }, 405);
  let body;
  try {
    const raw = await req.text();
    if (raw.length > 2000) return json({ ok: false }, 413);
    body = JSON.parse(raw);
  } catch { return json({ ok: false }, 400); }

  const type = String(body?.t || "");
  if (!TYPES.has(type)) return json({ ok: false }, 400);
  if (BOT.test(req.headers.get("user-agent") || "")) return json({ ok: true, skipped: "bot" });

  const src = clean(body.s) || "direct";
  const cc = clean(context?.geo?.country?.code, 3) || "xx";
  const lang = LANGS.has(body.l) ? body.l : "uz";
  const where = clean(body.w, 20) || "-";
  // Har hodisa alohida kalit: bir vaqtda yozishda ma'lumot buzilmaydi
  const key = [type, tashkentDay(), src, cc, lang, pageSlug(body.p), where, randomUUID()].join("/");
  try {
    await getStore({ name: "ex-stats", consistency: "strong" }).set(key, "1");
  } catch (e) {
    console.error("track yozishda xato:", e?.message || e);
    return json({ ok: false }, 500);
  }
  return json({ ok: true });
};
