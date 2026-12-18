# Turniere zu viert – Vorschlag (Denkmodell, nicht gebaut)

Stand 09.12.2026, Wunsch Lukas. Zunächst für ein Offline-Spiel am Tisch gedacht; online wäre es später möglich. Beide Turniere sind bisher nur für zwei Spieler gebaut.

## Gemeinsamer Rahmen
- **Vorrunde:** Jeder gegen jeden, drei Runden, je zwei Spiele parallel (zwei Tische).

  | Runde | Tisch 1 | Tisch 2 |
  |---|---|---|
  | 1 | A – B | C – D |
  | 2 | A – C | B – D |
  | 3 | A – D | B – C |

- **Tabelle:** Sieg 3, Remis 1, Niederlage 0. Bei Gleichstand: Tordifferenz, dann Tore, dann direkter Vergleich, dann Los.
- **Finalrunde:** Finale 1. gegen 2., Spiel um Platz 3: 3. gegen 4., beide 11 gegen 11, parallel.
- Jeder bestreitet damit vier Spiele, wie im Turnier zu zweit.

## Marktwert-Turnier zu viert (7 · 7 · 7 · 11)
- **Budgets und Finalbudget:** wie zu zweit (25 / 45 / 65 Mio., Finale 80 Mio.). **Kein Siegerbonus** (den gibt es nur zu zweit, Absprache 18.12.): Zu viert spielt man jede Runde gegen einen anderen, die Siege entscheiden über Finale und Spiel um Platz 3.
- **Markt:** ein gemeinsamer Markt für alle vier.
  - Wer dran ist, nennt einen Stapel. Davon werden **4** Karten aufgedeckt (statt 3), mit den 3 offenen liegen 7 aus.
  - Dann kauft **jeder** genau eine Karte: zuerst wer dran ist, danach im Uhrzeigersinn. So sind alle Kader gleichzeitig voll (7 Züge pro Runde).
  - Am Ende des Zugs bleiben die 3 neuesten Karten liegen, die übrigen kommen unter ihren Stapel. Der Nächste im Uhrzeigersinn ist dran.
- **Wer anfängt:** Runde 1 zufällig, danach der Tabellenletzte; bei Gleichstand der mit weniger Toren.
- **Zwangsverkauf:** wie zu zweit, nur wählt der linke Nachbar den Spieler aus, der verkauft wird.
- **Torhüter:** Die Torhüter der Runden-Stufe liegen offen, jeder kauft genau einen pro Runde. Pro Stufe braucht es mindestens 4, besser 5 Torhüter, damit auch der Letzte noch wählen kann. Platzwart Paule bleibt der Notnagel.
- **Leere Stapel:** Ist ein Stapel leer, kann er nicht mehr genannt werden (so verhält sich die Engine schon heute).

### Kartenbedarf
Geschätzt aus 40 Bot-Turnieren zu zweit (7 · 7 · 7 · 11), hochgerechnet auf vier Spieler. Gezählt sind alle gekauften Karten, die bis zum Finale im Besitz bleiben, einschließlich Torhüter.

| Stapel | Schnitt bei 4 Spielern | höchster Wert (Bot) | mit 40 Karten pro Stapel |
|---|---|---|---|
| Fünftligisten | 24 | 30 | passt |
| Vereinsstapel | 32 | 42 | in Runde 3 kann er leer werden |
| Nationalspieler | 28 | 34 | passt |

Dazu liegen 3 bis 7 Karten offen. Die Bots kaufen am liebsten im Vereinsstapel (mittlere Preise). Besteht der Vereinsstapel nur aus 40 VfL-Karten, kann er gegen Ende leerlaufen. Das wäre eher ein Spielelement (Knappheit) als ein Fehler. Wer das nicht will: Schalke im Vereinsstapel behalten.

## Turnier mit Draft zu viert (Simons Modell)
Simons Turnier, nur mit vier Spielern; Vorschlag zum Besprechen mit Simon.
- **Stationen:** Station 1 bis 3 sind die Vorrunden, Station 4 die Finalrunde.
- **Märkte:** Jeder hat einen eigenen Markt mit **2** offenen Karten (statt 3), sonst reichen die VfL-Karten nicht. Mit einem Draft-Token darf man aus dem Markt eines beliebigen Gegners ziehen.
- **Ziehen:** reihum, beginnend beim Tabellenletzten (Station 1: zufällig).
- **Picks:** Station 1: 7 Fünftligisten (davon genau ein Torhüter); Station 2 und 3: je 3 VfL; Station 4: **1 VfL und 3 Nationalspieler** (statt 2 und 2).
- **Beutezug:** nach jedem Vorrundenspiel wie bisher (Sieger holt eine Karte vom Verlierer, der bekommt Ersatz und einen Token). Im Finale und im Spiel um Platz 3 nicht.

### Kartenbedarf (gerechnet, nicht simuliert)
| Stufe | gezogen | Ersatz Beutezug | offen (4 × 2) | Summe |
|---|---|---|---|---|
| Fünftligisten | 24 Feldspieler + 4 Torhüter | ca. 2 | 8 | ca. 38 |
| VfL | 28 | ca. 3 | 8 | ca. 39 |
| Nationalspieler | 12 | – | 8 | ca. 20 |

Mit den bisherigen Regeln (3 offene Karten, 2 + 2 im Finale) bräuchte es etwa 47 VfL-Karten.

## Offene Fragen
- Spielen die beiden Tische gleichzeitig (Zeitbedarf), oder nacheinander?
- Torhüter: 5 pro Stufe einplanen?
