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
  function tick() {
    var p = null, b = null, ziel, jetzt = new Date();
    try { if (promoOn()) p = PROMO; b = BALD; } catch (e) { }
    if (p) {
      ziel = new Date(p.bis + "T23:59:59");
      setz(kopf, "Jetzt aktiv"); setz(fuss, "Code " + p.code + " · endet am " + datum(p.bis));
    } else if (b && new Date(b.ab + "T00:00:00") > jetzt) {
      ziel = new Date(b.ab + "T00:00:00");
      setz(kopf, "auf alle Abos"); setz(fuss, "Startet am " + datum(b.ab).slice(0, 6) + " um 00:00 Uhr");
    } else { box.hidden = true; return; }
    setz(pct, "−" + (+(p || b).pct) + " %");
    var s = Math.max(0, Math.floor((ziel - jetzt) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (n, i) { setz(u[i], String(n).padStart(2, "0")); });
    box.hidden = false;
    leiste(p, b);
  }
  // Startzeit erreicht, waehrend die Seite offen ist: laufende Aktion samt Code vom Server holen
  var ab = 0;
  setInterval(function () {
    try { if (!ab && !promoOn() && BALD && new Date(BALD.ab + "T00:00:05") <= new Date() && new Date() - new Date(BALD.ab + "T00:00:00") < 60000) { ab = 1; setTimeout(function () { location.reload(); }, 3000 + Math.random() * 5000); } } catch (e) { }
    tick();
  }, 1000);
  tick();
  try { promoBereit.then(tick); } catch (e) { }   // sofort nach der Serverantwort, ohne Aufblitzen der alten Leiste
})();
