// GET /api/stats — faqat maxsus kodni bilgan egasi uchun.
// Kod Netlify'dagi STATS_KEY muhit o'zgaruvchisida saqlanadi va "x-stats-key" sarlavhasi bilan yuboriladi.
// Himoya: doimiy vaqtli taqqoslash, xato urinishlarini cheklash (15 daqiqada 8 ta), kechiktirilgan rad etish.
import { getStore } from "@netlify/blobs";
import { createHash, timingSafeEqual } from "node:crypto";

export const config = { path: "/api/stats" };

const TYPES = ["visit", "unique", "ref_click", "tg_click"];
const MAX_FAILS = 8, WINDOW = 15 * 60e3;
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const sha = (s) => createHash("sha256").update(String(s)).digest();
const dayStr = (ms) => new Date(ms + 5 * 3600e3).toISOString().slice(0, 10).replace(/-/g, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rank = (obj, n = 10) => Object.entries(obj).map(([name, v]) => ({ name, ...v })).sort((a, b) => (b.visit - a.visit) || (b.ref_click - a.ref_click) || (b.tg_click - a.tg_click)).slice(0, n);

export default async (req, context) => {
  if (req.method !== "GET") return json({ error: "method" }, 405);
  const secret = process.env.STATS_KEY;
  if (!secret) return json({ error: "not_configured" }, 503);

  const store = getStore({ name: "ex-stats", consistency: "strong" });
  const ip = context?.ip || req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "?";
  const failKey = "fail/" + createHash("sha256").update("ex-salt:" + ip).digest("hex").slice(0, 24);
  const now = Date.now();

  let rec = null;
  try { rec = JSON.parse((await store.get(failKey)) || "null"); } catch {}
  if (rec && now - rec.t < WINDOW && rec.n >= MAX_FAILS) {
    return json({ error: "locked", retry_min: Math.ceil((WINDOW - (now - rec.t)) / 60e3) }, 429);
  }

  const got = req.headers.get("x-stats-key") || "";
  if (!timingSafeEqual(sha(got), sha(secret))) {
    const fresh = !rec || now - rec.t >= WINDOW;
    try { await store.set(failKey, JSON.stringify({ n: fresh ? 1 : rec.n + 1, t: fresh ? now : rec.t })); } catch {}
    await sleep(700);
    return json({ error: "unauthorized" }, 401);
  }
  if (rec) { try { await store.delete(failKey); } catch {} }

  try {
    const lists = await Promise.all(TYPES.map((t) => store.list({ prefix: t + "/" })));
    const totals = {}, byDay = {}, srcs = {}, ccs = {}, pages = {}, langs = {}, where = {};
    const mk = (o, k) => (o[k] ||= { visit: 0, ref_click: 0, tg_click: 0 });
    TYPES.forEach((t, i) => {
      const blobs = lists[i].blobs || [];
      totals[t] = blobs.length; byDay[t] = {};
      for (const b of blobs) {
        const [, d, s, c, l, p, w] = b.key.split("/");
        byDay[t][d] = (byDay[t][d] || 0) + 1;
        if (t !== "unique") {
          mk(srcs, s)[t]++; mk(ccs, c)[t]++; mk(pages, p)[t]++; mk(langs, l)[t]++;
          if (t === "ref_click" || t === "tg_click") mk(where, w)[t]++;
        }
      }
    });
    const days = [];
    for (let i = 0; i < 14; i++) {
      const d = dayStr(now - i * 864e5);
      days.push({ d, visit: byDay.visit[d] || 0, unique: byDay.unique[d] || 0, ref_click: byDay.ref_click[d] || 0, tg_click: byDay.tg_click[d] || 0 });
    }
    return json({
      totals, today: days[0], yesterday: days[1], days,
      sources: rank(srcs), countries: rank(ccs), pages: rank(pages, 12), langs: rank(langs), where: rank(where), at: now,
    });
  } catch (e) {
    console.error("stats xatosi:", e?.message || e);
    return json({ error: "failed" }, 500);
  }
};
