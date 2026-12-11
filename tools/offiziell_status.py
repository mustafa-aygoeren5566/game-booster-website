"""Offizielle Hersteller-Statusquellen (gleiche Logik wie der Discord-Status-Bot auf dem Server).
Liefert {ezMod-SKU: Status im ezMod-Format}. Faellt eine Quelle aus, fehlt nur deren SKU –
ezmod_status.py nimmt dann den ezMod-Wert.
"""
import html, json, re, urllib.request

UA = {"User-Agent": "GameBooster-StatusWaechter/1.0 (Reseller)"}


def holen(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode(errors="ignore")


def woerter(t):
    t = re.sub(r"<script.*?</script>|<style.*?</style>", "", t, flags=re.S)
    return [z.strip() for z in html.unescape(re.sub(r"<[^>]+>", "\n", t)).split("\n") if z.strip()]


def umsetzen(t):
    t = t.lower()
    if "risk" in t:
        return "working/risky"
    if re.search(r"\btesting\b|\btests?\b", t):
        return "working/testing"
    if "unfrozen" in t or "updated" in t or "working" in t or "undetected" in t or t == "ready" or t == "online":
        return "undetected"
    if "updating" in t or "frozen" in t or "maintenance" in t or "on update" in t:
        return "updating"
    if "detect" in t or "offline" in t:
        return "major outage"
    return None


def telegram(kanal):
    t = holen("https://t.me/s/" + kanal)
    for x in re.findall(r'tgme_widget_message_text[^>]*>(.*?)</div>', t, re.S):
        yield html.unescape(re.sub(r"<[^>]+>", "", re.sub(r"<br\s*/?>", "\n", x)))


FEC_EMOJI = {"✅": "undetected", "⚠️": "working/testing", "⚠": "working/testing", "🚫": "working/risky", "🧠": "updating", "🔫": "updating"}


def fecurity(erg):
    # letzter Status-Post mit ROB RUN; Zeilen wie "✅ ROB RUN ..." / "✅ FN ..." (nur das erste Emoji zaehlt)
    text = [t for t in telegram("fecstatus") if "ROB RUN" in t][-1]
    for z in (x.strip() for x in text.split("\n")):
        for sku, key in (("FECROBRUN", "ROB RUN"), ("FECFN", "FN")):
            if re.match(r"^\S+\s*" + key + r"\b", z):
                st = next((v for k, v in FEC_EMOJI.items() if z.startswith(k)), None)
                if st:
                    erg[sku] = st


def arcane(erg):
    w = woerter(holen("https://e-arcane.cc/eu/statuses"))
    for sku, spiel in (("ARCROBRN", "Rob Run"), ("ARCFNITE", "Fortnite")):
        if spiel in w:
            u = umsetzen(w[w.index(spiel) + 3])
            if u:
                erg[sku] = u


def dullwave(erg):
    for txt in telegram("dullwaves"):
        kopf = txt.split("\n")[0].upper()
        sku = "DWROBRUN" if "ROB RUN" in kopf else "DWFN" if "FORTNITE" in kopf else None
        g = txt.lower()
        st = "updating" if "frozen" in g else "undetected" if "updated" in g else None
        if sku and st:
            erg[sku] = st  # neuester Post gewinnt (Reihenfolge alt -> neu)


def pussycat(erg):
    for g in json.loads(holen("https://api.meowmania.space/api/public/status"))["games"]:
        if g["game"] == "robrun":
            st = {"ready": "undetected", "updating": "updating", "maintenance": "updating", "detected": "major outage"}.get(g["status"])
            if st:
                erg["PUSSROB"] = st


def ghost(erg):
    for sku, pfad in (("GHTROBRNF1D", "ghost-rob-run"), ("GHSFNE1D", "ghost-fortnite")):
        w = woerter(holen("https://ghost.one/en/" + pfad))
        if "Product status:" in w:
            u = umsetzen(w[w.index("Product status:") + 1])
            if u:
                erg[sku] = u


def phoenix(erg):
    for sku, pfad in (("PHOERBI", "internal"), ("PHOERBE", "external")):
        for x in woerter(holen("https://phoenix-hack.ru/en/rob-run/" + pfad)):
            if x.lower() in ("working", "undetected", "updating", "on update", "frozen", "testing", "detected"):
                erg[sku] = umsetzen(x) or "major outage"
                break


def ancient(erg):
    # kein offizieller Kanal bekannt -> CheatSeller
    for sku, pfad in (("ANCROBRNN", "rob-run/ancient"), ("ANCFN", "fortnite/ancient")):
        m = re.search(r"Cheat status: ([^<]+)", holen("https://cheatseller.com/catalog/" + pfad))
        if m and umsetzen(m.group(1)):
            erg[sku] = umsetzen(m.group(1))


def alle():
    erg = {}
    for f in (fecurity, arcane, dullwave, pussycat, ghost, phoenix, ancient):
        try:
            f(erg)
        except Exception as e:
            print(f"Quelle {f.__name__} nicht lesbar: {e}")
    return erg


if __name__ == "__main__":
    print(json.dumps(alle(), indent=1))
