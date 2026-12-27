// Saubere Adressen ohne #: /shop, /faq, /agb ... springen zum Abschnitt mit derselben id.
// data-ziele am Script-Tag = Abschnitte dieser Seite mit eigener Adresse. Andere #-Links springen nur, ohne die Adresse zu aendern.
(function () {
  var Z = (document.currentScript.getAttribute("data-ziele") || "").split(" ").filter(Boolean);
  function el(id) { return id ? document.getElementById(id) : null; }
  function text(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function hin(id, art) { var e = el(id); if (e) e.scrollIntoView({ behavior: art, block: "start" }); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    var u; try { u = new URL(a.href); } catch (x) { return; }
    if (u.origin !== location.origin) return;
    var id = u.hash ? (u.pathname === location.pathname ? text(u.hash.slice(1)) : "") : u.pathname.slice(1);
    if (!el(id) || (!u.hash && Z.indexOf(id) < 0)) return;
    e.preventDefault();
    hin(id, matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth");
    if (Z.indexOf(id) >= 0 && location.pathname !== "/" + id) history.pushState(null, "", "/" + id + location.search);
  });
  // Aufruf von /shop oder altem Link /#shop. Unbekannte # (z. B. Anmelde-Token) bleiben unberuehrt.
  var pfad = location.pathname.replace(/^\/|\/$/g, ""), raute = text(location.hash.slice(1)), ziel = el(raute) ? raute : Z.indexOf(pfad) >= 0 ? pfad : "";
  if (!el(ziel)) return;
  if (raute) history.replaceState(null, "", (Z.indexOf(ziel) >= 0 ? "/" + ziel : location.pathname) + location.search);
  var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (nav && nav.type !== "navigate") return;   // Neuladen/Zurueck: Browser stellt die alte Stelle selbst her
  var selbst = false;
  ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (n) { addEventListener(n, function () { selbst = true; }, { once: true, passive: true }); });
  function los() { if (!selbst) hin(ziel, "instant"); }
  los(); addEventListener("load", function () { los(); setTimeout(los, 500); });   // nachladende Inhalte verschieben die Seite
})();
