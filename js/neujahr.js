// Neujahr: Banner-Bild mit Timer statt der Aktions-Leiste, blendet sich nach dem 06.01. selbst aus (dann wieder normale Leiste).
// Daten kommen aus index1.js: BALD = geplante Aktion (Countdown bis Start), PROMO = laufende Aktion (Code + Restzeit).
(function () {
  if (new Date() > new Date("2027-01-06T23:59:59")) return;
  var el = document.getElementById("promo");
  if (!el || document.getElementById("njBild")) return;
  var a = document.createElement("a");
  a.id = "njBild"; a.href = "#preise"; a.className = "pbild gsk-pb";
  a.innerHTML = '<img src="img/aktion-neujahr.webp?v=1" alt="Frohes neues Jahr 2027" width="1983" height="793" decoding="sync">' +
    '<span class="nj" hidden><span class="nj-k"><b></b><i></i></span><span class="nj-z" role="timer">' +
    ["Tage", "Std", "Min", "Sek"].map(function (n) { return "<span><u></u><small>" + n + "</small></span>"; }).join("") +
    '</span><span class="nj-t"></span></span>';
  // Silvester-Rahmen: Lichterkette per CSS (.nj-r), Feuerwerk an den vier Ecken
  function feuerwerk(k, f1, f2) {
    var l = "";
    for (var i = 0; i < 16; i++) {
      var w = i * Math.PI / 8, r = i % 2 ? 34 : 46, x = Math.cos(w), y = Math.sin(w), f = i % 2 ? f2 : f1;
      l += '<path d="M' + (50 + x * 11).toFixed(1) + " " + (50 + y * 11).toFixed(1) + "L" + (50 + x * (r - 6)).toFixed(1) + " " + (50 + y * (r - 6)).toFixed(1) + '" stroke="' + f + '" stroke-width="1.7" stroke-linecap="round"/>' +
        '<circle cx="' + (50 + x * r).toFixed(1) + '" cy="' + (50 + y * r).toFixed(1) + '" r="1.9" fill="' + f + '"/>';
    }
    return '<svg class="nj-f ' + k + '" viewBox="0 0 100 100" fill="none" aria-hidden="true">' + l + '<circle cx="50" cy="50" r="4" fill="#fff3cf"/></svg>';
  }
  var rahmen = document.createElement("div");
  rahmen.className = "nj-r";
  rahmen.innerHTML = feuerwerk("a", "#ffc64d", "#ffe9b0") + feuerwerk("b", "#ff4a38", "#ffc64d") + feuerwerk("c", "#ff4a38", "#ffc64d") + feuerwerk("d", "#ffc64d", "#ffe9b0");
  rahmen.insertBefore(a, rahmen.firstChild);
  el.parentNode.insertBefore(rahmen, el);
  var box = a.querySelector(".nj"), pct = a.querySelector("b"), kopf = a.querySelector("i"), fuss = a.querySelector(".nj-t"), u = a.querySelectorAll("u");
  function datum(s) { return s.split("-").reverse().join("."); }
  function setz(e, t) { if (e.textContent !== t) e.textContent = t; }
  // Leiste ganz oben: gleiche Form wie die Weihnachts-Leiste (gsk), mit Stern + Rakete statt Flocke + Geschenk
  var stern = '<svg class="gsk-s{r}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>';
  var rakete = '<svg class="gsk-b" viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(35 12 12)"><path d="M12 15v8.5" stroke="#d6a35c" stroke-width="1.5" stroke-linecap="round"/><rect x="8.6" y="6.4" width="6.8" height="10.6" rx="1.2" fill="#dc2626"/><path d="M8.6 9.2h6.8v2.2H8.6zM8.6 13.4h6.8v1.6H8.6z" fill="#fbbf24"/><path d="M12 .6l4.4 6.2H7.6z" fill="#fbbf24"/></g></svg>';
  function leiste(p, b) {
    var t = document.getElementById("annTxt"), an = t && t.closest(".ann");
    if (!an) return;
    var txt = "−" + (+(p || b).pct) + " % " + (p ? "mit Code " + p.code : "auf alle Abos ab " + datum(b.ab).slice(0, 6));
    if (!t.querySelector(".nj-l")) t.innerHTML = stern.replace("{r}", "") + rakete +
      '<span class="gsk-t"><span class="gsk-l">Frohes neues Jahr: </span><span class="nj-l"></span></span>' + rakete + stern.replace("{r}", " r");
    setz(t.querySelector(".nj-l"), txt);
    t.style.display = "";
    if (an.className !== "ann pa pf-silvester gsk") an.className = "ann pa pf-silvester gsk";
  }
  // Raketen-Show (ca. 10 s): Raketen starten aus den beiden Flaschen im Bild und fliegen quer von den Seiten herein
  var laeuft = 0, showAn = 0;
  var pics = null;
  function laden() {   // Bilder erst kurz vor der Show holen
    if (pics) return;
    pics = ["img/nj-rakete.webp?v=1"].map(function (u) { var i = new Image(); i.src = u; return i; });
  }
  function raketen() {
    laden();
    Promise.all(pics.map(function (i) { return i.decode(); })).then(show).catch(function (e) { console.warn("neujahr: Raketenbilder", e); });
  }
  function show() {
    if (showAn || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var cv = document.createElement("canvas"), g = cv.getContext("2d");
    if (!g) return;
    try { sessionStorage.setItem("njShow", "1"); } catch (e) { }
    showAn = 1; cv.className = "nj-show"; cv.setAttribute("aria-hidden", "true"); rahmen.appendChild(cv);
    var W = rahmen.clientWidth, H = rahmen.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1), k = Math.max(.5, Math.min(1, W / 1000));
    cv.width = W * dpr; cv.height = H * dpr; g.scale(dpr, dpr);
    function z(a, b) { return a + Math.random() * (b - a); }
    var FARB = [["#ffc64d", "#fff0c0"], ["#ff4433", "#ffb199"], ["#ffd98a", "#ff5a3c"], ["#ffffff", "#ffc64d"]];
    var flug = [], teil = [], blitz = [], rauch = [], i;
    // Flaschenhaelse im Bild (Pixel im Original 1983x793), umgerechnet auf den sichtbaren Ausschnitt (object-fit: cover)
    var bi = a.querySelector("img"), br0 = bi.getBoundingClientRect(), rr = rahmen.getBoundingClientRect(), ms = Math.max(br0.width / 1983, br0.height / 793);
    function imBild(p) { return { x: br0.left - rr.left - rahmen.clientLeft + br0.width / 2 + (p[0] - 991.5) * ms, y: br0.top - rr.top - rahmen.clientTop + br0.height / 2 + (p[1] - 396.5) * ms }; }
    var hals = [[665, 532, 722, 575], [1391, 542, 1332, 578]].map(function (p) {
      var h = imBild(p); h.kerze = imBild([p[2], p[3]]); return h;
    }).filter(function (p) { return p.x > 20 && p.x < W - 20; });
    function quer(t, x) {
      var links = flug.length % 4 < 2, zx = x || (links ? z(.3, .85) : z(.15, .7)) * W;
      flug.push({ t: t, d: z(1.05, 1.45), x0: links ? -90 * k : W + 90 * k, y0: z(.6, 1.05) * H, x1: zx, y1: z(.14, .45) * H, h: z(.08, .24) * H, f: FARB[flug.length % 4], gr: z(.9, 1.15) });
    }
    // Start aus der Flasche: Rakete steckt drin (ab zeig), Lunte brennt (ab zuend), Abheben (t)
    function ausFlasche(zeig, zuend, t, n) {
      var p = hals[n]; if (!p) return;
      var seite = p.x < W / 2 ? 1 : -1, neig = z(.03, .1) * -seite, dx = Math.sin(neig), dy = -Math.cos(neig);
      var x0 = p.x + dx * 39 * k, y0 = p.y + dy * 39 * k, zx = Math.max(.12 * W, Math.min(.88 * W, p.x + z(-.15, .12) * seite * W)), zy = z(.12, .24) * H;
      flug.push({ t: t, zeig: zeig, zuend: zuend, d: z(1.15, 1.35), x0: x0, y0: y0, cx: x0 + dx * H * .3, cy: y0 + dy * H * .3, x1: zx, y1: zy, w0: Math.atan2(dy, dx), f: FARB[flug.length % 4], gr: .8, hoch: 1, hals: p, dreh: seite });
    }
    ausFlasche(0, .9, 2.3, 0); ausFlasche(0, 1.9, 3.3, 1);
    ausFlasche(4, 4.7, 5.9, 0); ausFlasche(4.8, 5.5, 6.7, 1);
    for (i = 0; i < 8; i++) quer(2.9 + i * .55 + z(0, .15));
    for (i = 0; i < 6; i++) quer(7.6 + i * .07, (i + .7) / 6.4 * W);   // Finale: alle fast gleichzeitig
    function ort(r, u) {
      if (r.hoch) { var e = 1 - u; return [e * e * r.x0 + 2 * e * u * r.cx + u * u * r.x1, e * e * r.y0 + 2 * e * u * r.cy + u * u * r.y1]; }
      return [r.x0 + (r.x1 - r.x0) * u, r.y0 + (r.y1 - r.y0) * u - Math.sin(u * Math.PI) * r.h]; }
    function knall(r) {
      blitz.push({ x: r.x1, y: r.y1, a: 1 });
      for (var m = 0; m < 9; m++) rauch.push({ x: r.x1 + z(-30, 30) * k, y: r.y1 + z(-30, 30) * k, vx: z(-30, 30) * k, vy: z(-34, 6) * k, r: z(34, 60) * k, a: 0, l: z(1.4, 2.4) });
      for (var n = 0; n < 100 * k; n++) {
        var w = Math.random() * 6.283, v = (n % 3 ? z(260, 430) : z(60, 240)) * k;
        teil.push({ x: r.x1 + Math.cos(w) * v * .09, y: r.y1 + Math.sin(w) * v * .09, vx: Math.cos(w) * v, vy: Math.sin(w) * v, l: z(1, 1.8), a: 0, f: r.f[n % 2], s: z(1.3, 2.6) * k, g: 110 * k, kopf: 1 });
      }
    }
    // weiche Rauchwolke einmal vorzeichnen
    var wolke = document.createElement("canvas"); wolke.width = wolke.height = 64;
    (function (c) { var v = c.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, "rgba(190,178,170,.55)"); v.addColorStop(.5, "rgba(150,138,132,.22)"); v.addColorStop(1, "rgba(120,110,105,0)"); c.fillStyle = v; c.fillRect(0, 0, 64, 64); })(wolke.getContext("2d"));
    // Rakete (Foto-Ausschnitt 365x78, Spitze zeigt nach rechts, Duese bei x=74); kraft = Staerke der Flamme 0..1
    function lage(r, x, y, w) { var m = .36 * k * r.gr; g.translate(x, y); g.rotate(w); if (r.hoch ? r.dreh < 0 : Math.cos(w) < 0) g.scale(1, -1); g.scale(m, m); g.translate(-pics[0].naturalWidth / 2, -pics[0].naturalHeight / 2); }
    function punkt(r, x, y, w, fx, fy) { var m = .36 * k * r.gr, a = (fx - pics[0].naturalWidth / 2) * m, b = (fy - pics[0].naturalHeight / 2) * m * ((r.hoch ? r.dreh < 0 : Math.cos(w) < 0) ? -1 : 1); return [x + a * Math.cos(w) - b * Math.sin(w), y + a * Math.sin(w) + b * Math.cos(w)]; }
    function objekt(r, x, y, w, kraft, sicht) {
      var f = z(.8, 1.2) * kraft;
      if (kraft > 0) {
        g.save(); lage(r, x, y, w); g.globalCompositeOperation = "lighter";
        [[190 * f, 26, "rgba(255,90,20,.55)"], [125 * f, 17, "rgba(255,180,60,.8)"], [62 * f, 9, "rgba(255,250,225,1)"]].forEach(function (l) {
          var v = g.createLinearGradient(74, 0, 74 - l[0], 0); v.addColorStop(0, l[2]); v.addColorStop(1, "rgba(255,80,10,0)");
          g.fillStyle = v; g.beginPath(); g.moveTo(74, 38 - l[1] * .55); g.quadraticCurveTo(74 - l[0] * .35, 38 - l[1], 74 - l[0], 38); g.quadraticCurveTo(74 - l[0] * .35, 38 + l[1], 74, 38 + l[1] * .55); g.fill();
        });
        var q = g.createRadialGradient(66, 38, 0, 66, 38, 95); q.addColorStop(0, "rgba(255,190,90," + .6 * kraft + ")"); q.addColorStop(1, "rgba(255,110,20,0)"); g.fillStyle = q; g.fillRect(-29, -57, 190, 190);
        g.restore();
      }
      g.save(); g.globalAlpha = sicht;
      if (r.hoch) { g.beginPath(); g.rect(0, 0, W, r.hals.y + 1); g.clip(); }   // Stab verschwindet im Flaschenhals
      lage(r, x, y, w); g.drawImage(pics[0], 0, 0); g.restore();
    }
    function lunte(a) { var e = 1 - a; return [e * e * 84 + 2 * e * a * 44 + a * a * 96, e * e * 50 + 2 * e * a * 78 + a * a * 104]; }   // 0 = an der Duese, 1 = Ende
    function glut(x, y, R, a) { var v = g.createRadialGradient(x, y, 0, x, y, R); v.addColorStop(0, "rgba(255,245,210," + a + ")"); v.addColorStop(.3, "rgba(255,170,60," + a * .55 + ")"); v.addColorStop(1, "rgba(255,90,20,0)"); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = v; g.fillRect(x - R, y - R, 2 * R, 2 * R); g.restore(); }
    function steht(r, t) {
      if (t < r.zeig) return;
      var sicht = Math.min(1, (t - r.zeig) / .45), brennt = (t - r.zuend) / (r.t - .35 - r.zuend), kraft = Math.max(0, (t - r.t + .35) / .35), x = r.x0 + (kraft ? z(-1, 1) * 1.1 * k : 0), y = r.y0, n, q;
      objekt(r, x, y, r.w0, kraft * .8, sicht);
      if (brennt < 1) {   // Restliche Lunte zeichnen
        var rest = 1 - Math.max(0, brennt);
        g.save(); g.globalAlpha = sicht; g.strokeStyle = "#d9c7a0"; g.lineWidth = Math.max(1, 1.5 * k); g.lineCap = "round"; g.beginPath();
        for (n = 0; n <= 10; n++) { q = lunte(rest * n / 10); q = punkt(r, x, y, r.w0, q[0], q[1]); if (n) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }
        g.stroke(); g.restore();
        if (brennt >= 0) {   // Funkenspitze wandert zur Duese
          glut(q[0], q[1], z(13, 21) * k, .95);
          for (n = 0; n < 3; n++) { var w = z(0, 6.283), v = z(30, 105) * k; teil.push({ x: q[0], y: q[1], vx: Math.cos(w) * v, vy: Math.sin(w) * v - 20 * k, l: z(.15, .42), a: 0, f: n ? "#ffc050" : "#fff3cf", s: z(.8, 1.6) * k, g: 120 * k }); }
          if (Math.random() < .4) rauch.push({ x: q[0], y: q[1], vx: z(-6, 6), vy: z(-34, -18) * k, r: z(4, 7) * k, a: 0, l: z(.6, 1.1) });
        } else if (t > r.zuend - .5) {   // Funke springt von der Wunderkerze zur Lunte
          var u = (t - r.zuend + .5) / .5, K = r.hals.kerze, fx = K.x + (q[0] - K.x) * u, fy = K.y + (q[1] - K.y) * u - Math.sin(u * Math.PI) * 26 * k;
          glut(fx, fy, 13 * k, .95);
          teil.push({ x: fx, y: fy, vx: z(-14, 14), vy: z(-10, 20), l: z(.2, .4), a: 0, f: "#ffc050", s: 1.3 * k, g: 60 * k });
        }
      } else {   // Duese zuendet: Funken und Rauch schlagen am Hals heraus
        for (n = 0; n < 4; n++) teil.push({ x: r.hals.x, y: r.hals.y - 6 * k, vx: z(-150, 150) * k, vy: z(-50, 70) * k, l: z(.2, .5), a: 0, f: n % 2 ? "#ffb040" : "#fff0c0", s: z(1.2, 2.4) * k, g: 160 * k });
        rauch.push({ x: r.hals.x, y: r.hals.y, vx: z(-60, 60) * k, vy: z(-14, 10) * k, r: z(8, 14) * k, a: 0, l: z(.8, 1.5) });
      }
    }
    var t0 = 0, alt = 0;
    function bild(now) {
      if (!t0) t0 = alt = now;
      var t = (now - t0) / 1000, dt = Math.min(.05, (now - alt) / 1000), n, q; alt = now;
      g.clearRect(0, 0, W, H);
      rauch = rauch.filter(function (p) { p.a += dt; return p.a < p.l; });
      rauch.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += 26 * k * dt; g.globalAlpha = .6 * (1 - p.a / p.l); g.drawImage(wolke, p.x - p.r, p.y - p.r, 2 * p.r, 2 * p.r); });
      g.globalAlpha = 1;
      g.globalCompositeOperation = "lighter";
      blitz = blitz.filter(function (b) { b.a -= dt * 3; return b.a > 0; });
      blitz.forEach(function (b) { var R = (W < 560 ? 130 : 170) * k, v = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, R); v.addColorStop(0, "rgba(255,235,190," + b.a * .38 + ")"); v.addColorStop(1, "rgba(255,120,30,0)"); g.fillStyle = v; g.fillRect(b.x - R, b.y - R, 2 * R, 2 * R); });
      teil = teil.filter(function (p) { p.a += dt; return p.a < p.l; });
      g.lineCap = "round";
      for (n = 0; n < teil.length; n++) {
        q = teil[n]; var br = Math.pow(.32, dt); q.vx *= br; q.vy = q.vy * br + q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt;
        g.globalAlpha = Math.max(0, 1 - q.a / q.l); g.strokeStyle = q.f; g.lineWidth = q.s; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x - q.vx * .07, q.y - q.vy * .07); g.stroke();
        if (q.kopf) { g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(q.x, q.y, q.s * .75, 0, 6.283); g.fill(); }
      }
      g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      flug = flug.filter(function (r) {
        var u = (t - r.t) / r.d;
        if (u < 0) { if (r.hoch) steht(r, t); return true; }
        if (u >= 1) { knall(r); return false; }
        if (r.hoch) u = Math.pow(u, 2);   // zieht aus der Flasche heraus an
        var a = ort(r, u), b = ort(r, u + .02), w = Math.atan2(b[1] - a[1], b[0] - a[0]);
        var heck = 40 * k * r.gr, hx = a[0] - Math.cos(w) * heck, hy = a[1] - Math.sin(w) * heck;
        rauch.push({ x: hx, y: hy, vx: -Math.cos(w) * 30 * k + z(-10, 10), vy: z(-16, 6) * k, r: z(9, 15) * k, a: 0, l: z(.8, 1.5) });
        for (var j = 0; j < 3; j++) teil.push({ x: hx, y: hy, vx: -Math.cos(w) * z(60, 170) * k + z(-28, 28), vy: -Math.sin(w) * z(60, 170) * k + z(-28, 28), l: z(.25, .6), a: 0, f: j ? "#ffb040" : "#fff0c0", s: z(1.5, 3.4) * k, g: 60 * k });
        objekt(r, a[0], a[1], w, 1, 1);
        return true;
      });
      if (t < 13 && (flug.length || teil.length || rauch.length)) requestAnimationFrame(bild); else { cv.remove(); showAn = 0; }
    }
    requestAnimationFrame(bild);
  }
  // Vom Start bis einschliesslich 02.01.: einmal pro Besuch, sobald das Bild zur Haelfte zu sehen ist
  function besuch() {
    var jetzt = new Date(), war = 0;
    try { war = sessionStorage.getItem("njShow"); } catch (e) { }
    if (war || jetzt < new Date("2026-12-30T00:00:00") || jetzt > new Date("2027-01-02T23:59:59") || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); setTimeout(raketen, 400); }
    }, { threshold: .5 });
    io.observe(rahmen);
  }
  besuch();
  // Vorschau zum Ansehen: Adresse mit ?raketen=1 aufrufen
  if (/[?&]raketen=1/.test(location.search)) setTimeout(function () { rahmen.scrollIntoView({ block: "center", behavior: "instant" }); setTimeout(raketen, 900); }, 1200);
  function tick() {
    var p = null, b = null, ziel, jetzt = new Date();
    try { if (promoOn()) p = PROMO; b = BALD; } catch (e) { }
    if (p) {
      ziel = new Date(p.bis + "T23:59:59");
      setz(kopf, "Jetzt aktiv"); setz(fuss, "Code " + p.code + " · endet am " + datum(p.bis));
    } else if (b && new Date(b.ab + "T00:00:00") > jetzt) {
      ziel = new Date(b.ab + "T00:00:00");
      setz(kopf, "auf alle Abos"); setz(fuss, "Startet am " + datum(b.ab).slice(0, 6) + " um 00:00 Uhr");
      laeuft = 1;
    } else if (laeuft && b && jetzt - new Date(b.ab + "T00:00:00") < 60000) {
      // Timer ist gerade abgelaufen: Nullen stehen lassen, Raketen-Show, danach laedt die Seite neu (Code vom Server)
      ziel = jetzt; setz(kopf, "Jetzt geht's los"); setz(fuss, "Rabatt wird freigeschaltet");
      if (laeuft === 1) { laeuft = 2; raketen(); }
    } else { box.hidden = true; return; }
    setz(pct, "−" + (+(p || b).pct) + " %");
    var s = Math.max(0, Math.floor((ziel - jetzt) / 1000));
    if (b && !p && s < 600) laden();
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (n, i) { setz(u[i], String(n).padStart(2, "0")); });
    box.hidden = false;
    if (laeuft !== 2 || p) leiste(p, b);
  }
  // Startzeit erreicht, waehrend die Seite offen ist: laufende Aktion samt Code vom Server holen
  var ab = 0;
  setInterval(function () {
    try { if (!ab && !promoOn() && BALD && new Date(BALD.ab + "T00:00:05") <= new Date() && new Date() - new Date(BALD.ab + "T00:00:00") < 60000) { ab = 1; setTimeout(function () { location.reload(); }, 7500 + Math.random() * 4500); } } catch (e) { }
    tick();
  }, 1000);
  tick();
  try { promoBereit.then(tick); } catch (e) { }   // sofort nach der Serverantwort, ohne Aufblitzen der alten Leiste
})();
