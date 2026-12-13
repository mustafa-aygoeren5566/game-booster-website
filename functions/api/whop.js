// Whop-Checkout fuer gamebooster-services.de.
// Der Preis kommt NUR aus store.js auf dem Server (DETAILS[...].plaene), nie vom Browser.
// Secret in Cloudflare Pages: WHOP_API_KEY (Einstellungen -> Variablen und Geheimnisse).
import { discordAusToken } from "./discord.js";
const PRODUKT = "prod_f5x2CFNvE3o1B"; // unsichtbares Whop-Produkt "Bestellung Gamebooster"

async function plaene(ctx, name) {
  const r = await ctx.env.ASSETS.fetch(new URL("/services/store.js", ctx.request.url));
  const js = await r.text();
  const key = JSON.stringify(name) + ":{";
  const i = js.indexOf(key);
  // Eintrag geht bis zum naechsten Produkt-Schluessel (kann mehrzeilig sein)
  const rest = i < 0 ? "" : js.slice(i + key.length);
  const n = rest.search(/\n\s*"[^"\n]+":\{/);
  const eintrag = n < 0 ? rest : rest.slice(0, n);
  const m = eintrag.match(/plaene:(\[\[[^\n]*?\]\])/);
  if (!m) {
    // ohne Planliste: Grundpreis aus PRODUKTE (["Name",preis,"€"]) als Plan "Ab"
    const k = "[" + JSON.stringify(name) + ",";
    const g = js.indexOf(k);
    if (g < 0) return null;
    const p = parseFloat(js.slice(g + k.length, g + k.length + 12));
    return p > 0 ? [["Ab", p]] : null;
  }
  try { return JSON.parse(m[1]); } catch { return null; }
}

// Whop erlaubt nur kurze Titel (~30 Zeichen): Spielname weg, dann kuerzen.
function titel(name, dauer, menge) {
  const kurz = name.replace(/\s*[–-]\s*(Rob Run|Fortnite)$/i, "");
  const rest = " " + dauer + (menge > 1 ? " x" + menge : "");
  return (kurz.slice(0, Math.max(5, 30 - rest.length)).trim() + rest).slice(0, 30);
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
  // Discord-Pflicht, sobald die Discord-Secrets eingetragen sind
  const discord = await discordAusToken(ctx.env, b.dc);
  if (ctx.env.DISCORD_CLIENT_SECRET && !discord) return antwort({ fehler: "discord" }, 401);
  const pl = await plaene(ctx, name);
  const p = pl && pl.find(x => x[0] === dauer);
  if (!p) return antwort({ fehler: "produkt" }, 404);
  const preis = Math.round(p[1] * menge * 100) / 100;
  const host = "https://gamebooster-services.de";
  const r = await fetch("https://api.whop.com/api/v1/checkout_configurations", {
    method: "POST",
    headers: { "Authorization": "Bearer " + ctx.env.WHOP_API_KEY, "Api-Version-Date": "2026-11-04-1", "Content-Type": "application/json" },
    body: JSON.stringify({
      variant: { product_id: PRODUKT, title: titel(name, dauer, menge), billing_type: "one_time", initial_price: preis, currency: "eur", override_tax_type: "inclusive" },
      redirect_url: `${host}/?bezahlt=${encodeURIComponent(nr)}`,
      metadata: { nr, discord, name, plan: dauer, menge: String(menge) }
    })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.purchase_url) return antwort({ fehler: "whop" }, 502);
  return antwort({ url: d.purchase_url, id: d.id });
}
