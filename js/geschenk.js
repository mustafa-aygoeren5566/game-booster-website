// Weihnachten: "Verschenken" bewerben, nur bis 17.12. (ab 18.12. laeuft die Weihnachtsaktion mit Rabatt).
// Eine laufende Rabatt-Aktion hat immer Vorrang vor der Geschenk-Leiste.
(function () {
  var BIS = new Date("2026-12-17T23:59:59");
  if (new Date() > BIS) return;
  var hint = document.getElementById("gskHint");
  if (hint) hint.hidden = false;
  // Pfeil: restliche Erklaerung zum Verschenken ein-/ausklappen
  var mehr = document.getElementById("gskMehr"), rest = document.getElementById("gskRest");
  if (mehr && rest) mehr.onclick = function () {
    var auf = rest.hidden; rest.hidden = !auf; mehr.setAttribute("aria-expanded", auf ? "true" : "false");
  };
  // Kauf-Fenster: nur aussen herum leicht weihnachtlich (goldene Lichtkante + 2 kleine Schneeflocken), innen bleibt alles ruhig
  var bx = document.querySelector("#buy .bx");
  if (bx && !bx.classList.contains("gsk-bx")) {
    bx.classList.add("gsk-bx");
  }
  function aktion() { try { return typeof promoOn === "function" && promoOn(); } catch (e) { return false; } }
  function leiste() {
    if (aktion()) return;
    var t = document.getElementById("annTxt"), an = t && t.closest(".ann");
    if (!t || !an) return;
    // Schneeflocke + rotes Geschenk mit goldener Schleife (eigene Zeichnung)
    var flocke = '<svg class="gsk-s{r}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2 2.2M12 2l2 2.2M12 22l-2-2.2M12 22l2-2.2M3.3 7l.6 2.9M3.3 7l2.9-.9M20.7 17l-.6-2.9M20.7 17l-2.9.9M3.3 17l2.9.9M3.3 17l.6-2.9M20.7 7l-2.9-.9M20.7 7l-.6 2.9"/></svg>';
    var paket = '<svg class="gsk-b" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9.5" width="18" height="11.5" rx="2" fill="#dc2626"/><rect x="2.2" y="7.2" width="19.6" height="4" rx="1.3" fill="#ef4444"/><rect x="10.6" y="7.2" width="2.8" height="13.8" fill="#fbbf24"/><rect x="3" y="12.6" width="18" height="1.6" fill="#b91c1c" opacity=".5"/><path d="M12 7.2C10.4 3.6 6.4 3 6.1 5.6c-.2 1.7 2.6 1.6 5.9 1.6zm0 0c1.6-3.6 5.6-4.2 5.9-1.6.2 1.7-2.6 1.6-5.9 1.6z" fill="#fbbf24"/></svg>';
    t.innerHTML = flocke.replace("{r}", "") + paket +
      '<span class="gsk-t"><span class="gsk-l">Game-VPN verschenken: </span>−15 % mit Code GESCHENK15</span>' + paket + flocke.replace("{r}", " r");
    t.style.display = "";
    an.className = "ann pa pf-weihnacht gsk";
  }
  // Banner-Bild im Aktions-Bereich (gleicher Platz wie das Black-Friday-Bild), Klick oeffnet den Kauf
  function banner() {
    if (aktion() || document.getElementById("prBild")) return;
    var el = document.getElementById("promo");
    if (!el) return;
    var pk = '<svg class="gsk-tb" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9.5" width="18" height="11.5" rx="2" fill="#dc2626"/><rect x="2.2" y="7.2" width="19.6" height="4" rx="1.3" fill="#ef4444"/><rect x="10.6" y="7.2" width="2.8" height="13.8" fill="#fbbf24"/><path d="M12 7.2C10.4 3.6 6.4 3 6.1 5.6c-.2 1.7 2.6 1.6 5.9 1.6zm0 0c1.6-3.6 5.6-4.2 5.9-1.6.2 1.7-2.6 1.6-5.9 1.6z" fill="#fbbf24"/></svg>';
    var w = document.createElement("div");
    w.className = "gsk-ban";
    w.innerHTML =
      '<h2 class="gsk-ti">' + pk + '<span>Das Geschenk für jeden CoD-Spieler</span>' + pk + '</h2>' +
      '<div class="gsk-lk" aria-hidden="true"></div>' +
      '<div class="gsk-bb">' +
      '<a id="prBild" href="#preise" class="pbild gsk-pb"><img src="img/aktion-geschenk.webp?v=2" alt="Game-VPN verschenken: 15 % mit Code GESCHENK15" width="1983" height="793" decoding="async"></a></div>';
    el.parentNode.insertBefore(w, el);
  }
  leiste(); banner();
  setTimeout(function () { leiste(); banner(); }, 1500);   // nach dem Laden der Aktionen vom Server nochmal pruefen
})();
