"""Preis-Waechter fuer den Reported Spoofer (shop.reported.lol, WooCommerce).

Liest die Einkaufspreise ueber die oeffentliche WooCommerce-Store-API und passt unsere
Verkaufspreise an, wenn sich dort etwas aendert (auch Sale-Preise / automatische Rabatte und gueltige Codes aus tools/reported_coupons.json).
Unser Aufschlag bleibt dabei je Laufzeit gleich (Verhaeltnis aus tools/reported_ek.json),
gerundet nach oben auf x,49 / x,99.

Aufruf: python tools/reported_preise.py   (Exit 0 = ok/unveraendert, 1 = Abruf fehlgeschlagen)
"""
import json, math, re, sys, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EK_DATEI = ROOT / "tools" / "reported_ek.json"
STORE = ROOT / "services" / "store.js"
STATUS = ROOT / "services" / "status.js"
API = "https://shop.reported.lol/?rest_route=/wc/store/v1/products&include=92,94,95,3578&per_page=10"
# WooCommerce-Produkt-ID -> unsere Laufzeit
LAUFZEIT = {92: "15 Tage", 94: "30 Tage", 95: "90 Tage", 3578: "365 Tage"}
REIHE = ["15 Tage", "30 Tage", "90 Tage", "365 Tage"]
NAME = "Reported Spoofer"


def abrufen():
    req = urllib.request.Request(API, headers={"User-Agent": "GameBooster-PreisWaechter/1.0 (Reseller)", "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        daten = json.load(r)
    ek = {}
    for p in daten:
        lz = LAUFZEIT.get(p["id"])
        if not lz:
            continue
        pr = p["prices"]
        teiler = 10 ** int(pr.get("currency_minor_unit", 0))
        # niedrigster aktuell gueltiger Preis (Sale zaehlt mit)
        werte = [int(pr[k]) for k in ("price", "sale_price", "regular_price") if str(pr.get(k, "")).isdigit()]
        ek[lz] = min(werte) / teiler
    if set(ek) != set(REIHE):
        raise RuntimeError(f"unvollstaendig: {ek}")
    return ek


CART = "https://shop.reported.lol/?rest_route=/wc/store/v1/cart"
COUPONS = ROOT / "tools" / "reported_coupons.json"


def _post(url, daten=None, token=None):
    kopf = {"User-Agent": "GameBooster-PreisWaechter/1.0 (Reseller)", "Content-Type": "application/json"}
    if token:
        kopf["Cart-Token"] = token
    req = urllib.request.Request(url, data=None if daten is None else json.dumps(daten).encode(),
                                 headers=kopf, method="GET" if daten is None else "POST")
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.headers.get("Cart-Token"), json.load(r)
    except urllib.error.HTTPError as e:
        return e.code, None, {}


def mit_coupons(ek):
    """Prueft bekannte Codes in einem Test-Warenkorb (keine Bestellung) und nimmt je Laufzeit den besten Preis."""
    if not COUPONS.exists():
        return ek
    codes = [c for c in json.loads(COUPONS.read_text(encoding="utf-8")).get("codes", []) if c.strip()]
    beste = dict(ek)
    for code in codes:
        try:
            _, tok, _ = _post(CART)
            for pid in LAUFZEIT:
                _post(CART + "/add-item", {"id": pid, "quantity": 1}, tok)
            st, _, warenkorb = _post(CART + "/apply-coupon", {"code": code}, tok)
            if st != 200:
                print(f"Coupon {code}: ungueltig/abgelaufen")
                continue
            for it in warenkorb.get("items", []):
                lz = LAUFZEIT.get(it["id"])
                t = it["totals"]
                preis = int(t["line_total"]) / 10 ** int(t.get("currency_minor_unit", 0))
                if lz and preis < beste[lz]:
                    beste[lz] = preis
            print(f"Coupon {code}: gueltig")
        except Exception as e:
            print(f"Coupon {code}: Pruefung fehlgeschlagen ({e})")
    return beste


def runden(x):
    """nach oben auf x,49 oder x,99"""
    g = math.floor(x)
    for kand in (g + 0.49, g + 0.99, g + 1.49):
        if kand >= x - 1e-9:
            return round(kand, 2)


def de(x):
    return f"{x:.2f}".replace(".", ",") + " €"


def main():
    try:
        ek = mit_coupons(abrufen())
    except Exception as e:
        print(f"Abruf fehlgeschlagen ({e}) – nichts geaendert.")
        return 1
    alt = json.loads(EK_DATEI.read_text(encoding="utf-8"))
    if alt["ek"] == ek:
        print("Unveraendert:", ek)
        return 0
    vk = {}
    for lz in REIHE:
        faktor = alt["vk"][lz] / alt["ek"][lz]
        vk[lz] = alt["vk"][lz] if ek[lz] == alt["ek"][lz] else runden(ek[lz] * faktor)
        if ek[lz] != alt["ek"][lz]:
            print(f"GEAENDERT {lz}: EK {alt['ek'][lz]} -> {ek[lz]}, VK {alt['vk'][lz]} -> {vk[lz]}")

    s = STORE.read_text(encoding="utf-8")
    i = s.find(f'"{NAME}":{{')
    altp = re.search(r"plaene:\[\[.*?\]\]", s[i:]).group(0)
    beliebt = {lz: ",1" if f'["{lz}",' in altp and re.search(r'\["%s",[\d.]+,1\]' % re.escape(lz), altp) else "" for lz in REIHE}
    plaene = "plaene:[" + ",".join(f'["{lz}",{vk[lz]}{beliebt[lz]}]' for lz in REIHE) + "]"
    s = s[:i] + re.sub(r"plaene:\[\[.*?\]\]", plaene, s[i:], count=1)
    s = re.sub(r'\["%s",[\d.]+,"€"\]' % re.escape(NAME), f'["{NAME}",{vk[REIHE[0]]},"€"]', s, count=1)
    STORE.write_text(s, encoding="utf-8")

    t = STATUS.read_text(encoding="utf-8")
    liste = "[" + ",".join(f'["{lz}","{de(vk[lz])}"]' for lz in REIHE) + "]"
    t = re.sub(r'(\["%s",)\[\[.*?\]\]' % re.escape(NAME), lambda m: m.group(1) + liste, t, count=1)
    STATUS.write_text(t, encoding="utf-8")

    h = (ROOT / "services" / "index.html").read_text(encoding="utf-8")
    h = re.sub(r"store\.js\?v=(\d+)", lambda m: f"store.js?v={int(m.group(1)) + 1}", h, count=1)
    (ROOT / "services" / "index.html").write_text(h, encoding="utf-8")
    EK_DATEI.write_text(json.dumps({"ek": ek, "vk": vk}, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
