/* Anonim statistika: tashrif, noyob foydalanuvchi va referal tugmasi bosilishi. IP/cookie saqlanmaydi. */
(function () {
  var safe = function (f) { try { return f(); } catch (e) { return null; } };
  var L = { get: function (k) { return safe(function () { return localStorage.getItem(k); }); }, set: function (k, v) { safe(function () { localStorage.setItem(k, v); }); } };
  var S = { get: function (k) { return safe(function () { return sessionStorage.getItem(k); }); }, set: function (k, v) { safe(function () { sessionStorage.setItem(k, v); }); } };
  if (L.get("ex_ignore") === "1") return; // egasi (admin panelga kirgan brauzer) hisoblanmaydi

  function source() {
    var s = S.get("ex_src"); if (s) return s;
    var q = new URLSearchParams(location.search);
    s = q.get("utm_source") || q.get("ref") || "";
    if (!s && document.referrer) { try { var h = new URL(document.referrer).hostname.replace(/^www\./, ""); if (h && h !== location.hostname) s = h; } catch (e) {} }
    s = (s || "direct").toLowerCase().replace(/[^a-z0-9.\-]/g, "").slice(0, 30) || "direct";
    S.set("ex_src", s); return s;
  }
  function send(type, where) {
    var payload = JSON.stringify({ t: type, s: source(), l: document.documentElement.lang, p: location.pathname, w: where || "" });
    var ok = false;
    if (navigator.sendBeacon) { ok = safe(function () { return navigator.sendBeacon("/api/track", new Blob([payload], { type: "application/json" })); }); }
    if (!ok) safe(function () { fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload, keepalive: true }); });
  }

  if (!S.get("ex_v")) { S.set("ex_v", "1"); send("visit"); }      // sessiyada 1 marta
  if (!L.get("ex_u")) { L.set("ex_u", "1"); send("unique"); }     // brauzer uchun 1 marta

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-ref]");
    if (a) { send("ref_click", a.getAttribute("data-ref")); return; }
    var t = e.target.closest && e.target.closest("a[data-tg]");
    if (t) send("tg_click", t.getAttribute("data-tg"));
  }, true);
})();
