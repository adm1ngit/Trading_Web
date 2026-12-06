// exnesstrading builder.  Ishlatish:  DOMAIN=https://sizning-domen.com node build.mjs
import fs from "node:fs";
import path from "node:path";
import { BRAND, REF, TG, TG_NAME, ORDER, ICON, SLUGS, UI, HOME, NEW } from "./src/content.mjs";
import { ARTICLES as OLD } from "./src/articles.mjs";

const DOMAIN = (process.env.DOMAIN || "https://exnesstrading.com").replace(/\/+$/, "");
const TODAY = new Date().toISOString().slice(0, 10);
const root = path.dirname(new URL(import.meta.url).pathname);
const pub = path.join(root, "public");
const LANGS = { uz: { p: "/", loc: "uz_UZ" }, ru: { p: "/ru/", loc: "ru_RU" }, en: { p: "/en/", loc: "en_US" } };
const L = Object.keys(LANGS);
const CARD_T = { uz: "Birinchi navbatda o‘qing", ru: "Прочитайте в первую очередь", en: "Start here" };

/* ---------- Maqolalar: yangi 3 ta + eskilardan tozalangan 3 ta ---------- */
const DROP_SEC = /xavfsiz savdo|безопасной торговли|safer trading|mos kelmasligi|не подойти|may not suit|ogohlantiruvchi|тревожные|warning signs|xavfsizlik qoidalari|правила безопасности|safety rules/i;
const DROP_FAQ = /kafolat|гарант|guarantee/i;
const ARTICLES = { ...NEW };
for (const k of ["withdraw", "broker", "why"]) {
  ARTICLES[k] = { min: OLD[k].min };
  for (const l of L) {
    const a = OLD[k][l];
    ARTICLES[k][l] = { ...a, sections: a.sections.filter((s) => !DROP_SEC.test(s.h)), faq: a.faq.filter(([q, an]) => !DROP_FAQ.test(q + an)) };
  }
}

/* ---------- Yordamchilar ---------- */
const e = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ea = (s) => e(s).replace(/"/g, "&quot;");
const homeP = (l) => LANGS[l].p;
const artP = (k, l) => (l === "uz" ? "/" : `/${l}/`) + SLUGS[k][l] + "/";
const abs = (p) => DOMAIN + p;
const refA = (where) => `href="${REF}" target="_blank" rel="sponsored noopener" data-ref="${where}"`;
const tgA = (where) => `href="${TG}" target="_blank" rel="noopener" data-tg="${where}"`;

const P = {
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.6"/><circle cx="17" cy="17" r="2.6"/>',
  steps: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.2 1.2L6.8 5M3.5 12l1.2 1.2 2.1-2.2M3.5 18l1.2 1.2 2.1-2.2"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M12 8c-1.5-3.2-5-3-5-.8S10.5 8 12 8zm0 0c1.5-3.2 5-3 5-.8S13.5 8 12 8z"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h12v3"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14" r="1.2"/>',
  bank: '<path d="m3 9 9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
  shield: '<path d="M12 3 4.5 6v6c0 4.5 3 7.5 7.5 9 4.5-1.5 7.5-4.5 7.5-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m5 12 4.5 4.5L19 7"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  chart: '<path d="M3 20h18M6 16l4-5 3 3 5-7"/>',
};
const ic = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const CHIP_IC = ["globe", "steps", "send"];
const upOf = (p) => "../".repeat(p.split("/").filter(Boolean).length);

/* ---------- Umumiy sahifa qobig'i ---------- */
function shell({ lang, title, desc, canon, alts, ldg, ogType, body, up }) {
  const u = UI[lang];
  const altTags = Object.entries(alts).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${abs(p)}" />`).join("\n  ") + `\n  <link rel="alternate" hreflang="x-default" href="${abs(alts.uz)}" />`;
  const nav = u.nav.map(([id, t]) => `<a href="${homeP(lang)}#${id}">${e(t)}</a>`).join("");
  const langs = L.map((l) => `<a href="${alts[l]}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("");
  const pop = u.pop;
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f4f8fb" />
  <meta name="color-scheme" content="light dark" />
  <script>(function(){try{var t=localStorage.getItem("ex_theme");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","light")}document.documentElement.classList.add("js")})();</script>
  <title>${e(title)}</title>
  <meta name="description" content="${ea(desc)}" />
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
  <link rel="canonical" href="${abs(canon)}" />
  ${altTags}
  <link rel="icon" href="${up}favicon.svg" type="image/svg+xml" />
  <meta property="og:type" content="${ogType}" /><meta property="og:site_name" content="${BRAND}" />
  <meta property="og:title" content="${ea(title)}" /><meta property="og:description" content="${ea(desc)}" />
  <meta property="og:url" content="${abs(canon)}" /><meta property="og:locale" content="${LANGS[lang].loc}" />
  <meta property="og:image" content="${DOMAIN}/og-image.png" /><meta name="twitter:card" content="summary_large_image" />
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${up}style.css" />
  <script defer src="${up}app.js"></script>
  <script defer src="${up}tracker.js"></script>
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ldg }).replace(/</g, "\\u003c")}</script>
</head>
<body>
  <header class="hd"><div class="wrap">
    <a class="logo" href="${homeP(lang)}"><i>${ic("chart")}</i><span>exness<b>trading</b></span></a>
    <nav class="nav" aria-label="${ea(u.menu)}">${nav}</nav>
    <div class="hr">
      <button class="ib tg" id="themeBtn" type="button" aria-label="${ea(u.theme)}" title="${ea(u.theme)}">${ic("sun", "sun")}${ic("moon", "moon")}</button>
      <div class="lang">${langs}</div>
      <a class="btn sm hdcta" ${refA("header")}>${e(u.reg)}</a>
      <button class="ib burger" id="burger" type="button" aria-label="${ea(u.menu)}" aria-expanded="false">${ic("menu")}</button>
    </div>
  </div></header>
${body}
  <footer class="ft"><div class="wrap">
    <div><a class="logo" href="${homeP(lang)}"><i>${ic("chart")}</i><span>exness<b>trading</b></span></a></div>
    <div><p>${e(u.foot)}</p><p style="margin-top:6px">© ${new Date().getFullYear()} ${BRAND}. ${e(u.rights)}</p></div>
    <div class="links"><a ${tgA("footer")}>Telegram</a><a href="${homeP(lang)}#guides">${e(u.guides)}</a></div>
  </div></footer>
  <a class="tgfloat" id="tgFloat" ${tgA("float")} aria-label="Telegram">${ic("send")}</a>
  <div class="pop" id="tgPop" role="dialog" aria-modal="true" aria-labelledby="tgT" aria-hidden="true"><div class="pc">
    <button class="ib x" id="tgClose" type="button" data-close aria-label="${ea(pop.close)}">${ic("close")}</button>
    <div class="tgi">${ic("send")}</div>
    <h2 id="tgT">${e(pop.t)}</h2><p>${e(pop.p)}</p>
    <ul>${pop.li.map((t) => `<li>${ic("check")}${e(t)}</li>`).join("")}</ul>
    <a class="btn tgb" ${tgA("popup")}>${ic("send")}${e(pop.b)} ${e(TG_NAME)}</a>
    <button class="later" type="button" data-close>${e(pop.later)}</button>
  </div></div>
</body>
</html>
`;
}

/* ---------- Bosh sahifa ---------- */
function homePage(lang) {
  const h = HOME[lang], u = UI[lang];
  const alts = Object.fromEntries(L.map((l) => [l, homeP(l)]));
  const ldg = [
    { "@type": "WebSite", "@id": abs("/") + "#website", url: abs("/"), name: BRAND, inLanguage: L },
    { "@type": "WebPage", url: abs(homeP(lang)), name: h.title, description: h.desc, inLanguage: lang, isPartOf: { "@id": abs("/") + "#website" } },
    { "@type": "FAQPage", mainEntity: h.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const quick = ORDER.slice(0, 3).map((k) => `<a class="hrow" href="${artP(k, lang)}"><span class="n">${ic(ICON[k])}</span><div><b>${e(ARTICLES[k][lang].nav)}</b></div></a>`).join("");
  const body = `
  <main>
  <section class="hero"><canvas class="fx" data-fx="hero" aria-hidden="true"></canvas><div class="wrap">
    <div>
      <span class="badge">${e(h.badge)}</span>
      <h1>${e(h.h1a)} <span class="g">${e(h.h1b)}</span> ${e(h.h1c)}</h1>
      <p class="sub">${e(h.sub)}</p>
      <div class="cta"><a class="btn" ${refA("hero")}>${e(u.ctaB)} ${ic("arrow")}</a><a class="btn ghost" href="${artP("rebate", lang)}">${e(h.cta2)}</a></div>
      <ul class="chips">${h.chips.map((c, i) => `<li>${ic(CHIP_IC[i])}${e(c)}</li>`).join("")}</ul>
    </div>
    <aside class="hcard"><h2>${ic("steps")}${e(CARD_T[lang])}</h2>${quick}</aside>
  </div></section>

  <section class="sec" id="how"><div class="wrap">
    <div class="sh c"><span class="k">01</span><h2>${e(h.howT)}</h2><p>${e(h.howS)}</p></div>
    <div class="flow">${h.how.map(([a, b]) => `<div class="card rv"><h3>${e(a)}</h3><p>${e(b)}</p></div>`).join("")}</div>
  </div></section>

  <section class="sec alt" id="calc"><div class="wrap">
    <div class="sh c"><span class="k">02</span><h2>${e(h.calcT)}</h2><p>${e(h.calcS)}</p></div>
    <div class="calc rv">
      <div class="in">
        <div class="fld"><label for="cA">${e(h.calcA)}</label><input id="cA" type="number" min="0" step="0.1" value="3" inputmode="decimal" /></div>
        <div class="fld"><label for="cB">${e(h.calcB)} <output id="cBo">40</output></label><input id="cB" type="number" min="0" step="1" value="40" inputmode="numeric" /><input id="cBr" type="range" min="0" max="500" step="1" value="40" aria-label="${ea(h.calcB)}" /></div>
        <a class="btn" ${refA("calc")}>${e(u.ctaB)} ${ic("arrow")}</a>
      </div>
      <div class="out"><small>${e(h.calcR)}</small><div class="big" id="cR">$120.00</div><p>${e(h.calcN)}</p></div>
    </div>
  </div></section>

  <section class="sec" id="why"><div class="wrap">
    <div class="sh c"><span class="k">03</span><h2>${e(h.whyT)}</h2><p>${e(h.whyS)}</p></div>
    <div class="g4">${h.why.map(([a, b, i]) => `<div class="card hv rv"><div class="ico">${ic(i)}</div><h3>${e(a)}</h3><p>${e(b)}</p></div>`).join("")}</div>
  </div></section>

  <section class="sec alt" id="guides"><div class="wrap">
    <div class="sh c"><span class="k">04</span><h2>${e(h.guidesT)}</h2><p>${e(h.guidesS)}</p></div>
    <div class="g3">${ORDER.map((k) => `<a class="card rv" href="${artP(k, lang)}"><div class="ico">${ic(ICON[k])}</div><h3>${e(ARTICLES[k][lang].nav)}</h3><p>${e(ARTICLES[k][lang].desc)}</p><span class="go">${e(u.read)} ${ic("arrow")}</span></a>`).join("")}</div>
  </div></section>

  <section class="sec" id="faq"><div class="wrap">
    <div class="sh c"><span class="k">05</span><h2>${e(h.faqT)}</h2></div>
    <div class="faq">${h.faq.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join("")}</div>
  </div></section>

  <section class="sec" id="telegram" style="padding-top:0"><div class="wrap">
    <div class="band rv"><div><h2>${e(h.tgT)}</h2><p>${e(h.tgP)}</p></div><a class="btn" ${tgA("band")}>${ic("send")}${e(h.tgB)}</a></div>
  </div></section>

  <section class="sec alt"><div class="wrap fin">
    <h2>${e(h.finT)}</h2><p>${e(h.finP)}</p><a class="btn" ${refA("final")}>${e(u.ctaB)} ${ic("arrow")}</a>
  </div></section>
  </main>`;
  return shell({ lang, title: h.title, desc: h.desc, canon: homeP(lang), alts, ldg, ogType: "website", body, up: upOf(homeP(lang)) });
}

/* ---------- Maqola ---------- */
function articlePage(key, lang) {
  const a = ARTICLES[key][lang], u = UI[lang];
  const alts = Object.fromEntries(L.map((l) => [l, artP(key, l)]));
  const page = artP(key, lang);
  const ldg = [
    { "@type": "Article", headline: a.h1, description: a.desc, inLanguage: lang, mainEntityOfPage: abs(page), datePublished: "2026-11-28", dateModified: TODAY, image: DOMAIN + "/og-image.png",
      author: { "@type": "Organization", name: BRAND, url: abs("/") }, publisher: { "@type": "Organization", name: BRAND, url: abs("/") } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: u.home, item: abs(homeP(lang)) }, { "@type": "ListItem", position: 2, name: a.nav, item: abs(page) }] },
    { "@type": "FAQPage", mainEntity: a.faq.map(([q, an]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: an } })) },
  ];
  const secs = a.sections.map((s, i) => {
    let inner = (s.p || []).map((t) => `<p>${e(t)}</p>`).join("");
    if (s.ul) inner += `<ul>${s.ul.map((t) => `<li>${e(t)}</li>`).join("")}</ul>`;
    if (s.ol) inner += `<ol>${s.ol.map((t) => `<li>${e(t)}</li>`).join("")}</ol>`;
    if (s.table) inner += `<div class="tw"><table><thead><tr>${s.table.head.map((x) => `<th>${e(x)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((x) => `<td>${e(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    return `<section id="s${i + 1}"><h2>${e(s.h)}</h2>${inner}</section>`;
  }).join("");
  const rel = ORDER.filter((k) => k !== key).slice(0, 3).map((k) => `<a class="card rv" href="${artP(k, lang)}"><div class="ico">${ic(ICON[k])}</div><h3>${e(ARTICLES[k][lang].nav)}</h3><p>${e(ARTICLES[k][lang].desc)}</p><span class="go">${e(u.read)} ${ic("arrow")}</span></a>`).join("");
  const body = `
  <main>
  <div class="ah"><canvas class="fx" data-fx="art" aria-hidden="true"></canvas><div class="wrap">
    <ol class="crumbs"><li><a href="${homeP(lang)}">${e(u.home)}</a></li><li><a href="${homeP(lang)}#guides">${e(u.guides)}</a></li><li>${e(a.nav)}</li></ol>
    <h1>${e(a.h1)}</h1><p class="lead">${e(a.lead)}</p>
    <div class="meta"><span>${ARTICLES[key].min} ${e(u.min)}</span><span>·</span><span>${e(u.updated)}: ${TODAY}</span></div>
  </div></div>
  <div class="wrap ab">
    <article class="body">${secs}</article>
    <aside class="side"><div class="toc"><strong>${e(u.toc)}</strong>${a.sections.map((s, i) => `<a href="#s${i + 1}">${e(s.h)}</a>`).join("")}</div>
      <div class="cbox"><h3>${e(u.ctaT)}</h3><p>${e(u.ctaP)}</p><a class="btn" ${refA("article")}>${e(u.ctaB)} ${ic("arrow")}</a></div></aside>
  </div>
  <div class="wrap afaq"><h2>${e(u.faq)}</h2><div class="faq">${a.faq.map(([q, an]) => `<details><summary>${e(q)}</summary><p>${e(an)}</p></details>`).join("")}</div></div>
  <div class="wrap rel"><h2>${e(u.related)}</h2><div class="g3">${rel}</div></div>
  </main>`;
  return shell({ lang, title: a.title, desc: a.desc, canon: page, alts, ldg, ogType: "article", body, up: upOf(page) });
}

/* ---------- Yozish ---------- */
const write = (rel, content) => { const f = path.join(pub, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); console.log("yozildi:", rel); };
const urls = [];
for (const l of L) { write(homeP(l).slice(1) + "index.html", homePage(l)); urls.push({ alts: Object.fromEntries(L.map((x) => [x, homeP(x)])), loc: homeP(l), pr: l === "uz" ? "1.0" : "0.9" }); }
for (const k of ORDER) for (const l of L) { write(artP(k, l).slice(1) + "index.html", articlePage(k, l)); urls.push({ alts: Object.fromEntries(L.map((x) => [x, artP(k, x)])), loc: artP(k, l), pr: "0.8" }); }
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((x) => `  <url>\n    <loc>${abs(x.loc)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>${x.pr}</priority>\n${Object.entries(x.alts).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}" />`).join("\n")}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(x.alts.uz)}" />\n  </url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${DOMAIN}/sitemap.xml\n`);
write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b8f7c"/><stop offset="1" stop-color="#12b894"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#g)"/><path d="M6 22l7-8 4 4 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
