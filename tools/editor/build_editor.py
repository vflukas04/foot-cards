"""Baut den Karten-Editor (eine einzelne HTML-Seite) aus editor.src.html und den aktuellen Spieldaten.

Aufruf: python3 tools/editor/build_editor.py <ausgabe.html>
Eingebettet werden: challengers/iteration-3/src/cards.json (Kartenstand), die Stand-Kennung aus
challengers/iteration-3/index.html und die Bewertung 2 aus tools/bewertung/v2 (gewichte-final.json, torhueter-formel.json).
"""
import json
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[2]
it3 = root / 'challengers' / 'iteration-3'
out = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent / 'editor.html'

cards = json.loads((it3 / 'src' / 'cards.json').read_text(encoding='utf-8'))
stand = re.search(r'const BUILD = "([0-9a-f]+)"', (it3 / 'index.html').read_text(encoding='utf-8')).group(1)


# Bewertung 2 (Stand 20.12.2026): Merkmalsgewichte (Mittel Lauf 3/3b) und Torhüter-Formel
v2 = root / 'tools' / 'bewertung' / 'v2'
gew = json.loads((v2 / 'gewichte-final.json').read_text(encoding='utf-8'))
tf = json.loads((v2 / 'torhueter-formel.json').read_text(encoding='utf-8'))
value = {'w': gew['w'], 'gk': {'seite': tf['seitenfeld_links_und_rechts'], 'mitte': tf['mittelfeld'], 'je_punkt': tf['je_punkt']}}
src = (Path(__file__).parent / 'editor.src.html').read_text(encoding='utf-8')
html = (src.replace('/*DATA*/null', json.dumps(cards, ensure_ascii=False, separators=(',', ':')))
           .replace('/*VALUE*/null', json.dumps(value, ensure_ascii=False, separators=(',', ':')))
           .replace('/*STAND*/null', json.dumps(stand))
           .replace('/*POS*/null', (Path(__file__).parent / 'positionen.json').read_text(encoding='utf-8')))
out.write_text(html, encoding='utf-8')
print(f'gebaut: {out} (Stand {stand}, {len(cards["players"])} Feldspieler, {len(cards["gks"])} Torhüter, Bewertung 2: {len(gew["w"])} Merkmale)')
