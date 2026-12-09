// Whop-Checkout fuer gamebooster-services.de.
// Der Preis kommt NUR aus store.js auf dem Server (DETAILS[...].plaene), nie vom Browser.
// Secret in Cloudflare Pages: WHOP_API_KEY (Einstellungen -> Variablen und Geheimnisse).
const PRODUKT = "prod_f5x2CFNvE3o1B"; // unsichtbares Whop-Produkt "Bestellung Gamebooster"

async function plaene(ctx, name) {
  const r = await ctx.env.ASSETS.fetch(new URL("/services/store.js", ctx.request.url));
  const js = await r.text();
  ctx.dbg = r.status + " " + js.length + " " + js.slice(0, 40);
  const key = JSON.stringify(name) + ":{";
  const i = js.indexOf(key);
  if (i < 0) return null;
  const ende = js.indexOf("\n", i);
  const zeile = js.slice(i, ende < 0 ? undefined : ende);
  const m = zeile.match(/plaene:(\[\[.*?\]\])\}/);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch { return null; }
}

export async function onRequestPost(ctx) {
  const antwort = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
  if (!ctx.env.WHOP_API_KEY) return antwort({ fehler: "nicht eingerichtet" }, 503);
  let b;
  try { b = await ctx.request.json(); } catch { return antwort({ fehler: "ungueltig" }, 400); }
  const dek = v => { try { return decodeURIComponent(String(v || "")); } catch { return ""; } };
  const name = dek(b.name).slice(0, 120), dauer = dek(b.plan).slice(0, 60);
  const menge = Math.min(10, Math.max(1, parseInt(b.menge) || 1));
  const nr = String(b.nr || "").replace(/[^A-Z0-9.\-]/gi, "").slice(0, 60);
  const pl = await plaene(ctx, name);
  const p = pl && pl.find(x => x[0] === dauer);
  if (!p) return antwort({ fehler: "produkt", dbg: ctx.dbg }, 404);
  const preis = Math.round(p[1] * menge * 100) / 100;
  const host = "https://gamebooster-services.de";
  const r = await fetch("https://api.whop.com/api/v1/checkout_configurations", {
    method: "POST",
    headers: { "Authorization": "Bearer " + ctx.env.WHOP_API_KEY, "Api-Version-Date": "2026-11-04-1", "Content-Type": "application/json" },
    body: JSON.stringify({
      variant: { product_id: PRODUKT, title: `${name} · ${dauer}${menge > 1 ? " · " + menge + "x" : ""}`.slice(0, 80), billing_type: "one_time", initial_price: preis, currency: "eur" },
      redirect_url: `${host}/?bezahlt=${encodeURIComponent(nr)}`,
      metadata: { nr, name, plan: dauer, menge: String(menge) }
    })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.purchase_url) return antwort({ fehler: "whop" }, 502);
  return antwort({ url: d.purchase_url });
}
