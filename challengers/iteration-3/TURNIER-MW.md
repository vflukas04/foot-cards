# Marktwert-Turnier (Lukas)

Stand 19.11.2026. Eigener Modus in Iteration 3, neben dem Turnier mit Draft. In der Übersicht: „Marktwert-Turnier“, an einem Gerät oder online mit Spielcode.

## Ablauf (seit 09.12.2026 nur noch 7 · 7 · 7 · 11)
- **Drei Vorrunden 7 gegen 7**, jede mit einem neuen Kader (6 Feldspieler + Torhüter). Der Kader einer Runde wird nicht mitgenommen.

  | Runde | Spiel | offen zu Beginn | Budget | Siegerbonus |
  |---|---|---|---|---|
  | 1 | 7 gegen 7 | 3 Fünftligisten | 50 Mio. | 2,5 Mio. für Runde 2 |
  | 2 | 7 gegen 7 | 3 aus dem Vereinsstapel | 75 Mio. | 3,5 Mio. für Runde 3 |
  | 3 | 7 gegen 7 | 3 Nationalspieler | 100 Mio. | 5 Mio. fürs Finale |

- **Finale** 11 gegen 11. Jeder wählt aus seinen drei Kadern 10 Feldspieler, mindestens einen aus jeder Runde, und einen seiner drei Torhüter. Jede Karte kostet wieder ihren Marktwert, Budget 125 Mio. (plus Siegerbonus).
- **Turniersieger** ist der Sieger des Finales. Bei Remis zählen die Siege in den Vorrunden, dann deren Tordifferenz.
- Keine Auswechselspieler (erste Version).
- Die frühere Variante 5 · 7 · 9 · 11 (18 / 48 / 80 Mio., Finale 85 Mio.) ist gestrichen. Die Engine kennt sie nur noch, damit alte gespeicherte Turniere weiterlaufen.

## Markt
- **Drei Stapel:** Fünftligisten (Flutlicht, Ascheplatz, Lokomotive Leibniz), Vereinsstapel (VfL, Schalke), Nationalmannschaften (Männer und Frauen). In jeder Runde darf jeder Stapel genannt werden.
- **Ein Zug:** Wer dran ist, nennt einen Stapel. Davon werden 3 Karten aufgedeckt, mit den 3 offenen liegen 6 aus. Er kauft eine Karte zum Marktwert, danach kauft der andere eine. Am Ende des Zugs bleiben die 3 neuesten Karten liegen, die übrigen kommen unter ihren Stapel. Dann ist der andere dran.
- Beide kaufen in jedem Zug genau eine Karte, deshalb sind beide Kader gleichzeitig voll.
- **Torhüter:** Die Torhüter der Runden-Stufe liegen von Anfang an offen. Statt eines Feldspielers darf man einen Torhüter kaufen, genau einen pro Runde. Kann sich jemand keinen Torhüter leisten, auch nicht mit Verkauf, springt Platzwart Paule ein (höchstens 0,5 Mio.).
- **Wer anfängt:** Runde 1 zufällig, danach der Verlierer des letzten Spiels, bei Remis der andere als in der Runde davor.
- **Restgeld** verfällt.

## Zwangsverkauf
- Wer kaufen muss und sich nichts leisten kann, muss verkaufen. Der Gegner wählt den Spieler aus, der zum vollen Marktwert auf den Markt geht. Danach kauft man zwei Karten. Die gerade verkaufte Karte darf man nicht sofort zurückkaufen.
- Der Gegner darf nur einen Spieler wählen, dessen Verkauf reicht, damit danach zwei Karten bezahlbar sind. Nur wenn kein einzelner Spieler reicht, wählt er zwei, die zusammen reichen. Dann kauft man drei.
- Torhüter werden nicht verkauft.
- Reicht auch kein Verkauf (sehr selten), kauft man die billigste passende Karte trotzdem. Das Minus wird vom nächsten Budget abgezogen.

## Budgets zu den neuen Marktwerten (22./23.12.2026)
Mit der Neubewertung (Bewertung 2, Lauf 10) haben sich die Marktwerte etwa verdoppelt und die Stapel liegen enger beieinander (5. Liga 1,5–7,5, VfL 6–12, Natio 10,5–16,5, Torhüter 3–15 Mio.). Die Budgets wurden deshalb neu gesetzt, auf Wunsch von Lukas als runde Werte.

| Runde | Budget | je Karte | Siegerbonus |
|---|---|---|---|
| 1 | 50 Mio. | 7,1 Mio. | 2,5 Mio. für Runde 2 |
| 2 | 75 Mio. | 10,7 Mio. | 3,5 Mio. für Runde 3 |
| 3 | 100 Mio. | 14,3 Mio. | 5 Mio. fürs Finale |
| Finale | 125 Mio. | 11,4 Mio. | |

Bot gegen Bot, je 300 Turniere mit den Druckkarten, verglichen mit den alten Werten und Budgets (25 / 45 / 65 / 80 Mio.):

| | alt (25/45/65/80) | genau angepasst (49/77/104/135) | rund (50/75/100/125) |
|---|---|---|---|
| Runde 1: 5. Liga / VfL | 71 % / 29 % | 74 % / 26 % | 67 % / 33 % |
| Runde 2: VfL / Natio | 91 % / 9 % | 92 % / 8 % | 98 % / 2 % |
| Runde 3: VfL / Natio | 7 % / 94 % | 6 % / 94 % | 15 % / 85 % |
| Zwangsverkäufe je Turnier | 0,26 | 0,27 | 0,43 |
| Finalbudget zwischen billigster und teuerster Elf | 75 % | 77 % | 67 % |

Mit den runden Werten gibt es in Runde 2 kaum noch Nationalspieler, in Runde 3 mehr VfL-Spieler, etwas mehr Zwangsverkäufe und ein etwas knapperes Finale. Das wurde als vertretbar eingeschätzt. 150 Mio. im Finale wären mehr als die teuerste mögliche Elf (im Mittel 147 Mio.) und würden das Finalbudget wirkungslos machen.

## Herleitung 7 · 7 · 7 · 11 (08.12.2026, alte Marktwerte)
Drei Vorrunden 7 gegen 7 (6 Feldspieler + Torhüter) mit wachsendem Budget, Finale wie gehabt 11 gegen 11. Alles andere (Markt, Stapel, offene Karten je Runde, Zwangsverkauf, Torhüter) bleibt gleich. Die Budgets dieses Abschnitts gelten nicht mehr (siehe oben).

| Runde | Spiel | offen zu Beginn | Budget | Siegerbonus |
|---|---|---|---|---|
| 1 | 7 gegen 7 | 3 Fünftligisten | 25 Mio. | 1,5 Mio. für Runde 2 |
| 2 | 7 gegen 7 | 3 aus dem Vereinsstapel | 48 Mio. | 1,9 Mio. für Runde 3 |
| 3 | 7 gegen 7 | 3 Nationalspieler | 62 Mio. | 2,0 Mio. fürs Finale |
| Finale | 11 gegen 11 | aus allen drei Kadern | 81 Mio. | |

Herleitung (Startwerte, nach den ersten Partien anpassen):
- **Vorrunden:** gleiches Geld pro Kaderplatz wie in der Standardvariante (3,6 / 6,9 / 8,9 Mio. je Karte, also 25 / 48 / 62 Mio. für 7 Karten). Damit kann man in jeder Runde ungefähr so stark einkaufen wie bisher in derselben Runde.
- **Finale:** Im Finale stehen wieder 18 Feldspieler zur Wahl, aber mehr billige aus Runde 1 und weniger teure aus Runde 3 als bisher. Das Finalbudget ist so gesetzt, dass es zwischen der billigsten und der teuersten erlaubten Final-Elf an derselben Stelle liegt wie in der Standardvariante (etwa 76 % des Wegs). Bot-Test (120 Turniere): billigste Elf 46 Mio., teuerste 93 Mio., Budget samt Bonus 82 Mio.
- **Siegerbonus:** etwa 3 % des nächsten Budgets, fürs Finale wie bisher 2 Mio.
- Bot gegen Bot (je 40–120 Turniere): keine Fehler; Zwangsverkäufe 0,45 pro Turnier (Standard 0,3–0,4), Restgeld wie bisher 1–2 Mio. pro Runde.
- Im Code: `MWT_VARIANTS.v777` in `engine.js`.

## Trainer (Schalter, seit 08.12.2026)
Häkchen „mit Trainern“ in der Übersicht. Vor allem anderen wird gedraftet: Wer in Runde 1 nicht zuerst einen Stapel nennt, wählt zuerst einen von fünf Trainern, danach der andere. Der Trainer gilt das ganze Turnier.

Jeder Trainer bringt **zum Anpfiff jedes Spiels einen Token** und hat **eine Fähigkeit, die genau diesen Token kostet** (seit 22.12.2026, wie auf den Druckkarten):

| Trainer | Token | Fähigkeit |
|---|---|---|
| Tobias Schweinsteiger | rot | Last-Minute: ab der 80. Minute Rot abgeben, einen eigenen Ballverlust rückgängig machen, Ball bleibt |
| Daniel Thioune | grün | Umschaltspiel: Grün im Tempo-Duell abgeben, +2 Tempo |
| Claus-Dieter Wollitz | rot | Offensivfußball: Rot im Angriff abgeben, zweiten Angreifer ziehen und einen der beiden behalten |
| Uwe Koschinat | blau | Lufthoheit: Blau im Kopfballduell abgeben (auch im Angriff), +2 Kopfball |
| Timo Schultz | blau | Kampfgeist: Blau im Präsenz-Duell abgeben, +2 Präsenz |

- Wer den Token im Spiel wieder bekommt, kann die Fähigkeit erneut nutzen.
- Online setzt das Spiel die Fähigkeit automatisch ein, sobald sie hilft: im Duell nur, wenn der Bonus das Duell kippt (Angriff zuerst, dann Abwehr); Offensivfußball nur bei einer schwachen ersten Karte; Last-Minute bei jedem Ballverlust ab der 80. (nicht beim Befreiungsschlag). Der Einsatz steht im Spielbericht.
- Tausch 22.12.2026: Wollitz und Schultz haben die Fähigkeiten getauscht (passender); Wollitz' Fähigkeit heißt „Offensivfußball“.
- Bot-Test (je 1.000 Spiele, gleiche Seeds mit und ohne Trainer): Tordifferenz pro Spiel +0,02 bis +0,09, jeweils ±0,12 bis ±0,17. Die Trainer sind damit im Rahmen der Messgenauigkeit gleich stark. Der Bot nutzt die Fähigkeiten selten; mit Menschen dürften sie stärker wirken.
- Bis 21.12.2026 galten Dauerboni (+1 im Duell, +1 auf Abschlüsse in der Schlussphase, Halbzeitansprache); die waren deutlich ungleich (Bot-Test +0,10 bis +0,44 Tore).
- Im Code: `COACHES` in `engine.js`. Gespeichert wird der Trainer im Turnier (`mwt.coach`) und für jedes Spiel in der Mannschaft (`teams[s].coach`).

## Marktwerte
`src/marktwerte.json`, erzeugt aus `tools/bewertung/ergebnisse` mit `python3 tools/turnier/marktwerte-export.py`. Danach `python3 build.py`. Karten ohne Wert kosten 5 Mio. Ändern sich Karten, die Marktwerte in `tools/bewertung` neu berechnen und exportieren.

## Werkzeuge
- `tools/turnier/durchlauf.js`: Turniere Bot gegen Bot, prüft den Ablauf.
- `tools/turnier/kadergroesse.js`: Spiele mit 4 bis 10 Feldspielern im Vergleich (Tore, Remis, leere Aktionen).

## Offen
- Budgets und Siegerbonus sind Startwerte. Nach den ersten Partien anpassen (`MWT_ROUNDS`, `MWT_FINAL` in `engine.js`).
- Der Bot kauft einfach und nennt selten höhere Stapel. Er dient nur zum Testen.
