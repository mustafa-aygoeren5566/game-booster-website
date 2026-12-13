// Discord-Login vor dem Whop-Checkout (gamebooster-services.de).
// Secrets in Cloudflare Pages: DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET.
// Ablauf: /api/discord?start -> Discord -> /api/discord?code=... -> /?dc=<id.ablauf.sig>
// Ohne Secrets: /?dc=off (Shop laeuft ohne Discord-Pflicht weiter).
const HOST = "https://gamebooster-services.de";
const RUECK = HOST + "/api/discord";

async function sig(secret, text) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const s = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(text));
  return [...new Uint8Array(s)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

// Token pruefen, gibt Discord-ID oder "" zurueck (von whop.js benutzt)
export async function discordAusToken(env, t) {
  const [id, ab, s] = String(t || "").split(".");
  if (!env.DISCORD_CLIENT_SECRET || !/^\d{15,22}$/.test(id || "") || !(+ab > Date.now() / 1000)) return "";
  return s === await sig(env.DISCORD_CLIENT_SECRET, id + "." + ab) ? id : "";
}

export async function onRequestGet(ctx) {
  const u = new URL(ctx.request.url), env = ctx.env;
  const zurueck = dc => Response.redirect(HOST + "/?dc=" + encodeURIComponent(dc), 302);
  if (!env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET) return zurueck("off");
  const code = u.searchParams.get("code");
  if (!code) {
    const q = new URLSearchParams({ client_id: env.DISCORD_CLIENT_ID, redirect_uri: RUECK, response_type: "code", scope: "identify", prompt: "none" });
    return Response.redirect("https://discord.com/oauth2/authorize?" + q, 302);
  }
  const r = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: env.DISCORD_CLIENT_ID, client_secret: env.DISCORD_CLIENT_SECRET, grant_type: "authorization_code", code, redirect_uri: RUECK })
  });
  const tok = await r.json().catch(() => ({}));
  if (!tok.access_token) return zurueck("fehler");
  const me = await (await fetch("https://discord.com/api/users/@me", { headers: { Authorization: "Bearer " + tok.access_token } })).json().catch(() => ({}));
  if (!me.id) return zurueck("fehler");
  const ab = Math.floor(Date.now() / 1000) + 6 * 3600;
  return zurueck(`${me.id}.${ab}.${await sig(env.DISCORD_CLIENT_SECRET, me.id + "." + ab)}`);
}
