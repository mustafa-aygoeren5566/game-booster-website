"""Status-Waechter: liest den Status der Rob-Run-Produkte bei ezMod (mit deren Erlaubnis)
und schreibt services/status.json fuer die Status-Seite und das Feld oben im Store.

Aufruf:  python tools/ezmod_status.py
Optional: Umgebungsvariable EZMOD_TOKEN, falls ezMod einen Schluessel vergibt.
Exit 0 = geschrieben/unveraendert, 1 = Abruf fehlgeschlagen (alte Datei bleibt).
"""
import json, os, sys, time, urllib.request
from pathlib import Path

QUELLE = "https://ezmod.vip/wp-json/cps/v1/map"
ZIEL = Path(__file__).resolve().parent.parent / "services" / "status.json"

# Unser Produktname -> ezMod-SKU(s). Bei mehreren zaehlt der schlechteste Status.
PRODUKTE = {
    "Fecurity – Rob Run": ["FECROBRUN"],
    "Ancient – Rob Run": ["ANCROBRNN"],
    "Dullwave – Rob Run": ["DWROBRUN"],
    "Pussycat – Rob Run": ["PUSSROB"],
    "Arcane – Rob Run": ["ARCROBRN"],
    "Ghost – Rob Run": ["GHTROBRNF1D", "GHTROBRNE1D"],
    "Phoenix Internal – Rob Run": ["PHOERBI"],
    "Phoenix External – Rob Run": ["PHOERBE"],
}
# ezMod-Status -> unser Status (online/update/offline)
UMSETZUNG = {
    "undetected": "online",
    "working/testing": "test",
    "working/risky": "test",
    "updating": "update",
    "major outage": "offline",
}
RANG = {"online": 0, "test": 1, "update": 2, "offline": 3}


def abrufen():
    kopf = {"User-Agent": "GameBooster-StatusWaechter/1.0 (Reseller, Rob Run)",
            "Accept": "application/json"}
    if os.environ.get("EZMOD_TOKEN"):
        kopf["Authorization"] = "Bearer " + os.environ["EZMOD_TOKEN"]
    with urllib.request.urlopen(urllib.request.Request(QUELLE, headers=kopf), timeout=30) as r:
        return json.load(r)["map"]


def main():
    try:
        karte = abrufen()
    except Exception as e:
        print(f"Abruf fehlgeschlagen ({e}) – status.json bleibt wie sie ist.")
        return 1
    ergebnis = {}
    for name, skus in PRODUKTE.items():
        werte = [UMSETZUNG.get(str(karte.get(s, "")).lower()) for s in skus]
        werte = [w for w in werte if w]
        if not werte:
            print(f"Warnung: kein Status fuer {name} ({', '.join(skus)})")
            continue
        ergebnis[name] = max(werte, key=RANG.get)
    if not ergebnis:
        print("Keine Rob-Run-Produkte gefunden – nichts geschrieben.")
        return 1
    # Alle Spiele: Status jeder ezMod-SKU (fuer neue Produkte wie Fortnite, Apex ...)
    alle = {k: UMSETZUNG.get(str(v).lower(), str(v).lower()) for k, v in sorted(karte.items())}
    alt = json.loads(ZIEL.read_text(encoding="utf-8")) if ZIEL.exists() else {}
    if alt.get("produkte") == ergebnis and alt.get("alle") == alle:
        print("Unveraendert.")
        return 0
    neu = {"geprueft": time.strftime("%d.%m.%Y %H:%M"), "produkte": ergebnis, "alle": alle}
    ZIEL.write_text(json.dumps(neu, ensure_ascii=False, indent=1), encoding="utf-8")
    for n, s in ergebnis.items():
        if alt.get("produkte", {}).get(n) != s:
            print(f"GEAENDERT: {n}: {alt.get('produkte', {}).get(n, '-')} -> {s}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
