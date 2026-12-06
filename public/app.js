/* exnesstrading: tema, menyu, animatsiya, Telegram popup, hisoblagich va 3D sahna */
(function () {
  var d = document, root = d.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---- Kun / tun rejimi ---- */
  function setTheme(t) {
    root.setAttribute("data-theme", t); store.set("ex_theme", t);
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#06121b" : "#f4f8fb");
  }
  var tb = $("#themeBtn");
  if (tb) tb.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"); });
  try { if (!store.get("ex_theme")) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) { root.setAttribute("data-theme", e.matches ? "dark" : "light"); }); } catch (e) {}

  /* ---- Mobil menyu ---- */
  var hd = $(".hd"), bg = $("#burger");
  if (bg && hd) {
    bg.addEventListener("click", function () { var o = hd.classList.toggle("open"); bg.setAttribute("aria-expanded", o ? "true" : "false"); });
    hd.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", function () { hd.classList.remove("open"); bg.setAttribute("aria-expanded", "false"); }); });
  }

  /* ---- Scroll animatsiyasi ---- */
  var rv = [].slice.call(d.querySelectorAll(".rv"));
  if (!("IntersectionObserver" in window) || reduce) rv.forEach(function (el) { el.classList.add("in"); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* ---- Hero kartasi: 3D qiyshayish ---- */
  var hc = $(".hcard");
  if (hc && !reduce && matchMedia("(hover: hover)").matches) {
    hc.addEventListener("pointermove", function (e) {
      var r = hc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      hc.style.transform = "perspective(1000px) rotateY(" + x * 9 + "deg) rotateX(" + -y * 9 + "deg)";
    });
    hc.addEventListener("pointerleave", function () { hc.style.transform = ""; });
  }

  /* ---- Rebate hisoblagich ---- */
  var cA = $("#cA"), cB = $("#cB"), cBr = $("#cBr"), cR = $("#cR"), cBo = $("#cBo");
  if (cA && cB && cR) {
    var fmt = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    var calc = function () { var a = parseFloat(cA.value) || 0, b = parseFloat(cB.value) || 0; cR.textContent = "$" + fmt.format(a * b); if (cBo) cBo.textContent = b; };
    cA.addEventListener("input", calc);
    cB.addEventListener("input", function () { if (cBr) cBr.value = cB.value; calc(); });
    if (cBr) cBr.addEventListener("input", function () { cB.value = cBr.value; calc(); });
    calc();
  }

  /* ---- Telegram popup (birinchi tashrifda 1 marta) ---- */
  var pop = $("#tgPop"), fl = $("#tgFloat");
  if (pop) {
    var last = null;
    var open = function () { last = d.activeElement; pop.classList.add("on"); pop.setAttribute("aria-hidden", "false"); var c = $("#tgClose"); if (c) c.focus(); };
    var close = function () { pop.classList.remove("on"); pop.setAttribute("aria-hidden", "true"); if (fl) fl.classList.add("on"); if (last && last.focus) try { last.focus(); } catch (e) {} };
    pop.addEventListener("click", function (e) { if (e.target === pop) close(); });
    pop.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", close); });
    pop.querySelector("a[data-tg]").addEventListener("click", function () { setTimeout(close, 200); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && pop.classList.contains("on")) close(); });
    var force = /[?&]popup=1/.test(location.search);
    if (!store.get("ex_tg_seen") || force) {
      setTimeout(function () { store.set("ex_tg_seen", "1"); open(); }, 1400);
    } else if (fl) fl.classList.add("on");
  }

  /* ---- 3D sahna ---- */
  var cv = $("canvas.fx");
  if (!cv || reduce) return;
  var conn = navigator.connection; if (conn && conn.saveData) return;
  function start() {
    var s = d.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    s.onload = function () { try { init(); } catch (e) { if (window.console) console.warn("3D init:", e); } };
    d.body.appendChild(s);
  }
  addEventListener("load", function () { (window.requestIdleCallback || function (f) { setTimeout(f, 700); })(start); });

  function init() {
    var T = THREE, host = cv.parentNode, mode = cv.getAttribute("data-fx");
    var gl; try { gl = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }); } catch (e) { return; }
    gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, 0.1, 100); cam.position.z = 12;
    scene.add(new T.AmbientLight(0xffffff, 0.75));
    var dl = new T.DirectionalLight(0xffffff, 0.95); dl.position.set(3, 6, 7); scene.add(dl);
    var dl2 = new T.DirectionalLight(0x12b894, 0.5); dl2.position.set(-6, -2, 4); scene.add(dl2);
    var group = new T.Group(); scene.add(group);
    function mat(c, sh) { return new T.MeshPhongMaterial({ color: c, shininess: sh || 70, specular: 0x555555 }); }
    function coin() {
      var w = new T.Group();
      var m = new T.Mesh(new T.CylinderGeometry(1, 1, 0.24, 56), [mat(0xb98314), mat(0xf4b73f), mat(0xf4b73f)]);
      m.add(new T.Mesh(new T.CylinderGeometry(0.72, 0.72, 0.27, 48), mat(0xffd36e)));
      m.rotation.x = Math.PI / 2; w.add(m); w.userData.t = "coin"; return w;
    }
    function gem(c) { var w = new T.Group(); w.add(new T.Mesh(new T.OctahedronGeometry(1, 0), new T.MeshPhongMaterial({ color: c, shininess: 100, specular: 0x888888, flatShading: true }))); w.userData.t = "gem"; return w; }
    function ring(c) { var w = new T.Group(); w.add(new T.Mesh(new T.TorusGeometry(1.4, 0.06, 16, 72), mat(c, 40))); w.userData.t = "ring"; return w; }
    var make = { coin: coin, gem: gem, ring: ring };
    var COL = { teal: 0x12b894, navy: 0x1b4d6e, mint: 0x7ff0d2 };
    var LAYOUT = mode === "art"
      ? [["coin", 0.88, 0.1, 0.9], ["gem", 0.72, 0.7, 0.55, "teal"], ["ring", 0.88, 0.1, 0.9, "mint"]]
      : [["coin", 0.74, 0.62, 1.2], ["ring", 0.74, 0.62, 1.2, "mint"], ["coin", 0.95, -0.15, 0.7], ["gem", 0.56, 0.9, 0.6, "teal"], ["gem", 0.9, -0.82, 0.8, "navy"], ["coin", 0.5, -0.78, 0.55], ["gem", 0.98, 0.9, 0.45, "mint"]];
    var items = LAYOUT.map(function (o, i) {
      var w = make[o[0]](COL[o[4]]); w.userData.nx = o[1]; w.userData.ny = o[2]; w.userData.s = o[3]; w.userData.i = i; group.add(w); return w;
    });
    function resize() {
      var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      var halfH = Math.tan(20 * Math.PI / 180) * 12, halfW = halfH * cam.aspect, k = Math.min(1, cam.aspect / 1.6);
      items.forEach(function (it) { var u = it.userData; u.x0 = u.nx * halfW; u.y0 = u.ny * halfH; it.position.x = u.x0; it.scale.setScalar(u.s * Math.max(0.55, k)); });
    }
    resize();
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(host); else addEventListener("resize", resize);
    var tx = 0, ty = 0, px = 0, py = 0, t0 = performance.now(), vis = true, raf = 0;
    addEventListener("pointermove", function (e) { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
    function frame(now) {
      raf = 0; if (!vis || d.hidden) return;
      var t = (now - t0) / 1000; px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      group.rotation.y = px * 0.3; group.rotation.x = py * 0.18;
      var sc = scrollY;
      items.forEach(function (it) {
        var u = it.userData, i = u.i;
        it.position.y = u.y0 + Math.sin(t * 0.9 + i * 1.7) * 0.22 - sc * 0.002 * (1 + (i % 3) * 0.4);
        if (u.t === "coin") { it.rotation.y = t * (0.7 + i * 0.1); it.rotation.x = Math.sin(t * 0.5 + i) * 0.25; }
        else if (u.t === "ring") { it.rotation.x = 1.1 + Math.sin(t * 0.6) * 0.2; it.rotation.y = t * 0.5; }
        else { it.rotation.x = t * 0.4 + i; it.rotation.y = t * 0.55; }
      });
      gl.render(scene, cam); raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && vis && !d.hidden) raf = requestAnimationFrame(frame); }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; kick(); }).observe(host);
    d.addEventListener("visibilitychange", kick);
    cv.classList.add("ready"); kick();
  }
})();
