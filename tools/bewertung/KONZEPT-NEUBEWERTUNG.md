# Konzept: Neubewertung der Marktwerte (Bewertung 2)

Stand 18.12.2026, Entwurf zur Abstimmung (Lukas, Simon). Grundlage ist das Verfahren vom 25.11. (`README.md`). Neu sind vor allem die Testkarten: Sie folgen den abgesprochenen Ziel-Häufigkeiten und decken jede erlaubte Aktion je Zone ab, auch die, die heute auf keiner Karte steht.

## Voraussetzungen
Vor dem Rechnen muss der Regelstand fest sein, sonst stimmen die Werte nach der nächsten Änderung nicht mehr:
- „Grüne Aktionen stoppt nur Gelb“ (PR #78, gemergt 18.12.), Block ersetzt und mehr Schuss blocken (PR #79, gemergt 19.12.).
- Aktionsregeln vom 11.12. (siehe unten), Höchstwert 8, Torhüter-Regeln vom 12.12.
- Empfehlung: Rechnen ja, aber neue Marktwerte erst **nach dem ersten Echttest** einspielen. Bis dahin ändern sich keine Karten.

## Grundidee (Absprache 18.12.)
Sehr viele hypothetische Spieler werden nach den Ziel-Häufigkeiten gebaut. Dann spielen immer **gleich teure Mannschaften** gegeneinander. Gewinnt eine Mannschaft systematisch, weil sie mehr von einem Merkmal hat (z. B. mehr Schuss blocken), ist dieses Merkmal zu billig und wird teurer gemacht. Das wird wiederholt, bis gleich teure Mannschaften gleich stark sind. Das ist genau der Maßstab, an dem die Marktwerte gemessen werden (Ziel: etwa 8 % Genauigkeit).

## Schritte
1. **Aktionsliste je Zonenklasse festschreiben** (Tabelle unten). Merkmale wie bisher: Aktion × Zonenklasse × vor/hinter „/“, Grün als eigene Variante, Spielerwerte, Token, die Kombinationen Schuss × Schussoptionen und Tempo × Steilpass/Sprint.
2. **Startwerte**: die gelernten Gewichte vom 25.11.; Kombinationen ohne Daten bekommen einen Bauchgefühl-Wert.
3. **Bots prüfen** (vor dem Rechnen, sonst stimmen die Werte der Einsatzaktionen nicht): Kosten fürs Erschöpfen und für Token neu einstellen (`tools/bot-training`), gegen den bisherigen Bot testen. Zusätzlich mit dem Spielarchiv vergleichen (bisher 6 Partien, 335 Züge): Wie oft zahlen Lukas und Simon für Einsatzaktionen, wie oft der Bot? Für echtes Training reicht das Archiv noch nicht.
4. **Pool bauen**: 20.000 hypothetische Spieler.
   - Nach Positionstypen (IV, AV, 6, 8, 10, Flügel, ST), damit die Zonen einer Karte zusammenpassen. Zonen unabhängig voneinander auszulosen ergäbe Karten, die es so nie gibt.
   - Häufigkeiten je Zone aus `ziel-haeufigkeiten.json`, Spielerwerte 0–8 passend zur Position, Torhüter aus den echten Verteilungen.
   - Jede erlaubte Kombination kommt in mindestens 150 Spielern vor.
   - 4.000 weitere Spieler bleiben als Prüfpool zurück und werden nur zum Testen genutzt.
5. **Runde k (wiederholen)**:
   - Marktwert jedes Spielers aus den aktuellen Gewichten.
   - Mannschaften losen (7 gegen 7 wie im Turnier, Feldspieler plus Torhüter) und nur Paare mit gleichem Gesamtwert (±1 %) gegeneinander spielen lassen. Verschiedene Budgethöhen, damit billige und teure Mannschaften vorkommen.
   - Etwa 100.000 Spiele je Runde, Seiten getauscht, gleiche Zufallszahlen für beide Seiten.
   - Auswertung: Tordifferenz gegen den Unterschied der Merkmalssummen. Jedes Merkmal mit Wirkung ist falsch bepreist; Gewicht entsprechend anpassen (gedämpft, mit Unsicherheit).
   - Abbruch, wenn kein Merkmal mehr deutlich wirkt und gleich teure Mannschaften im Prüfpool innerhalb von 8 % liegen. Erwartet: 6–10 Runden.
6. **Nebenbedingungen**: Einsatzaktionen nie negativ (sie sind freiwillig). Negativ dürfen nur Standardaktionen sein, die schaden: Ballverlust, Fehlpass, „-- und erschöpft“. Keine Untergrenze für Marktwerte (vorerst offen).
7. **Torhüter**: xG mit neuem Schussmix und den Regeln vom 12.12., Ausstrahlung neu. Im Mannschaftstest mitlaufen lassen (verschiedene Torhüter), damit Torhüter- und Feldspieler-Euro zusammenpassen.
8. **Prüfung an echten Karten**: Tauschtest aller echten Karten gegen die Formel; gleich teure echte Mannschaften; Stichprobe 11 gegen 11.
9. **Euro**: durchschnittliche VfL-Karte = 5 Mio. Danach Marktwert-Bereiche je Stufe und Nachholbedarf (Editor-Todos, Häufigkeits-Warnung je Vereinsdeck).

## Rechenzeit
Grob 100.000 Spiele je Runde, 6–10 Runden, dazu Tauschtest: auf den 2 Kernen hier 6–10 Stunden. Vorschlag: als GitHub-Action im Repo laufen lassen (für öffentliche Repos kostenlos, bis 6 Stunden je Lauf, mehrere Läufe parallel). Ergebnisse landen als Datei im Repo, Simon kann es selbst wieder anstoßen.

## Was zu bedenken ist
- **Die Werte gelten für den Bot.** Wo er schlecht entscheidet, ist ein Merkmal falsch bewertet. Deshalb Schritt 3 zuerst.
- **Die Werte hängen vom Pool ab.** Passabfangen ist mehr wert, wenn viele Pässe gespielt werden. Deshalb wird der Pool nach den Ziel-Häufigkeiten gebaut, nicht nach den heutigen Karten.
- **Zusammenspiel** (Flankengeber + Kopfballspieler, Vorlage + Schütze) steckt nur im Durchschnitt drin. Wenn es deutlich wirkt, ein Mannschaftsmerkmal ergänzen.
- **Streuung**: Ein Spiel streut um etwa 2,3 Tore. Für 0,05 Tore Unterschied braucht es rund 10.000 Spiele je Vergleich; daher die großen Zahlen.
- **Regelstand einfrieren**: Jede Regeländerung während der Rechnung macht sie ungültig. Der Lauf merkt sich den Stand (Build).

## Aktionsliste je Zonenklasse (Beschlüsse 11.12., ergänzt 19.12.)
| Aktion | OA | ZO | ZM | DA | ZD | Bemerkung |
|---|---|---|---|---|---|---|
| Querpass, Dribbling, Ball sichern, „--“ | ja | ja | ja | ja | ja | |
| Rückpass | ja | ja | ja | ja | nein | aus ZD vorerst raus |
| Steilpass | ja (nach ZO) | nein | ja | ja | ja | neu: aus OA |
| Sprint | ja | ja (innerhalb ZO) | ja | ja | ja | neu: in ZO |
| Flanke | ja | nein | ja | nein | nein | aus DA raus |
| Schuss | sehr selten | ja | ja | nein | nein | |
| Vorlage | ja | ja | ja | nein | nein | immer nach ZO mit Schuss |
| Diagonalball | nein | nein | nein | ja | ja | aus der Abwehr: LD, ZD, RD (Klarstellung 20.12.; Bewertung 2 hatte DA nicht im Pool, Gegentest 20.12.: aus LD als Standard 0,0 ± 1,2 WP gegenüber Querpass, als Einsatz 0,1 ± 1,3 WP, passt zu den Gewichten) |
| Befreiungsschlag | nein | nein | ja | ja | ja | |
| Kerze | ja | ja | ja | ja | ja | |
| Seitenwechsel | ja | nein | nein | ja | nein | nur auf Außenfeldern |
| „-- und erschöpft“ / „-- und regeneriert“ | ja | ja | ja | ja | ja | Angriff und Abwehr |
| Ballverlust / Fehlpass | ja | ja | ja | ja | ja | negativ |
| Slapstick, Block | nein | nein | nein | nein | nein | raus |
| Abwehr: Tackling, Passabfangen, Gelb | ja | ja | ja | ja | ja | |
| Abwehr: Ballgewinn | sehr selten | sehr selten | ja | ja | ja | vorn zu stark |
| Abwehr: Schuss blocken | selten | selten | ja | ja | ja | überall erlaubt, vorn wenig Nutzen |

## Entschieden (18.12.)
- Positionen bleiben wie bisher.
- Einsatzaktionen nie negativ.
- Keine Untergrenze für Marktwerte, vorerst offen.
- Grundsatz: gleich teuer = gleich stark. Kein eigener Schritt für Star-/Lückenfüller-Mannschaften; das mittelt sich über die gelosten Mannschaften (19.12.).

## Offen
- Gewicht der Einsatzaktionen bei den Häufigkeiten: ⅓ (Annahme).
- Rechnen per GitHub-Action?
- Hauptgröße 7 gegen 7 (Absprache 19.12.); Prüfung, ob sich die Werte 1:1 auf 11 gegen 11 übertragen (11 gegen 11 bleibt Standard).

## Stand 19.12. (erste Schritte)
- **Bots (Schritt 3):** Kosten fürs Erschöpfen und für Token getestet (je 1500 Kaderpaare 7 gegen 7, Seiten getauscht). Die heutigen Werte (1,5 / 1) sind am besten; mehr wie weniger Zahlen ist schlechter (−0,03 bis −0,17 Tore pro Spiel). Kein Nachtrainieren nötig. Spielarchiv (6 Partien): Im Angriff wählt ihr die Einsatzaktion in 36 % der Fälle mit zwei Optionen, der Bot in 16 %; in der Abwehr 22 % gegen 27 %. Kleine Stichprobe (±9 Prozentpunkte).
- **Pool (Schritt 4):** `v2/pool.js` baut 20.000 + 4.000 Spieler nach Positionstypen; alle Ziel-Häufigkeiten getroffen (Ballgewinn vorn 0,8 statt höchstens 0,5, weil seltene Kombinationen aufgefüllt werden). Jede erlaubte Kombination mindestens 150-mal (`v2/erlaubt.js`).
- **Kalibrierung (Schritt 5):** `v2/kalib.js` läuft. Probe mit 2 Runden à 8.000 Paaren: Merkmale mit deutlicher Fehlbewertung 49 → 34 von 184, restliche Fehlbewertung je Mannschaft 0,19 → 0,15 Tore. Für belastbare Werte braucht es deutlich mehr Paare je Runde (Ziel 50.000).

## Stand 19.12. (erster großer Lauf, GitHub-Action)
- 8 Runden à 80.000 Paare 7 gegen 7, danach Prüfrunde und 16.000 Paare 11 gegen 11. Ergebnisse auf dem Branch `bewertung-ergebnisse`.
- Restliche Fehlbewertung je Mannschaft: 0,15 → 0,075 Tore nach Runde 1, danach Plateau (0,07–0,085). Weitere Runden bringen nichts mehr.
- Ursache des Plateaus: 34 Einsatzaktionen hängen an der Untergrenze 0 und wollen negativ werden. Direkte Tauschtests: Steilpass als Einsatzaktion in ZM ist neutral (+0,01 ± 0,06); der negative Wert im Pool kommt daher, dass sich alle Einsatzaktionen einer Mannschaft dieselben Erschöpfungen und Token teilen (abnehmender Zusatznutzen, linear nicht abbildbar). Gelb als Einsatzaktion in ZO war echt schädlich (−0,13), weil der Bot dort foulte: Bot-Fix PR #81 (−0,04 danach).
- 11 gegen 11 mit den Gewichten aus 7 gegen 7: Restfehlbewertung 0,13 Tore je Mannschaft, also etwa doppelt so viel wie im 7 gegen 7 bei 10 statt 6 Feldspielern. Auffällig: Tackling in ZM ist im 11 gegen 11 weniger wert, Schusswert ebenfalls.

## Lauf 3 (20.12.2026)
Befund aus Lauf 2, per direktem Gegentest bestätigt (gleiche Mannschaft mit/ohne Merkmal, je 1.500 Paare):
- Token hatten einen festen Wert, egal an welcher Aktion sie hängen. Man bekommt sie aber nur, wenn man genau diese Aktion spielt. Köhlers Zeile „– / Gelb“ vorne mit B, G, R: Modell 12,7 WP, gemessen −0,5 ± 1,7 WP.
- Alle Pool-Karten mit Gelb vorne als Einsatz waren Kopien dieser einen Zeile (Typ 6er, immer B, G, R); Gelb und Token ließen sich nicht trennen.
- Der Schusswert-Bonus galt für Standard- und Einsatz-Schuss gleich; deshalb wollte der Grundwert des Einsatz-Schusses unter 0. In der Summe stimmte der Wert (Einsatz-Schuss vorne: Modell 5,8 WP, gemessen 7,3 ± 1,8 WP).

Änderungen:
1. Token je Farbe getrennt nach Standard- und Einsatzaktion (`v2/merkmale2.js`).
2. Zusammenspiel Schuss-/Tempowert × Optionen ebenso getrennt.
3. Pool: Token immer je Option ausgeschrieben; jede erlaubte Kombination in 150 zufällige Karten aller Typen eingesetzt, mit zufälligen Token, und jede Kombination auf mindestens 50 Karten mit Token aufgefüllt; Gewicht einer Vorlage höchstens 3.
4. Start mit den Endgewichten von Lauf 2 (`v2/start-lauf3.json`), danach 8 Runden, Prüfrunden 7 gg 7 und 11 gg 11, dazu ein direkter Gegentest für 16 Merkmale (`v2/ab.js`).

### Ergebnis Lauf 3 (20.12.2026, Ordner `ergebnisse-v2-lauf3`)
- Restliche Fehlbewertung je Mannschaft 7 gg 7: 0,051 Tore ≈ 5,8 WP (Lauf 2: 0,084 ≈ 9,2 WP); 11 gg 11: 0,085 ≈ 9,8 WP (Lauf 2: 0,113 ≈ 12,5 WP).
- Direkter Gegentest, 17 Merkmale je 3.000 Paare: alle innerhalb 2,5 σ (größte Abweichung Dribbling ZM Standard, gemessen 14,2 ± 1,9, Modell 9,8 WP). Drei Tests der Action liefen nicht, weil OA/DA Zonenklassen sind, keine Zonen; lokal nachgeholt (LO/LD) und in der Action korrigiert.
- Token an Einsatzaktionen: 0,9–1,5 WP, an Standardaktionen 3,6–4,3 WP. Gelb vorne als Einsatz: gemessen 0,6 ± 1,4, Modell 0.
- Torhüter (`v2/torhueter2.js`, 7 gg 7, je 1.500 Paare gegen einen Referenz-Torhüter 3-3-3, alle Eigenschaften 1): Spannweite etwa 75 WP von Hechtsprung/Paule (−50) bis Berger (+25). Ein gleicher Aufschlag auf alle Torhüter ändert das Gleichgewicht nicht, weil jede Mannschaft genau einen hat; der Bezugspunkt ist also frei wählbar.

### Lauf 3b und Torhüter-Formel (20.12.2026)
- Lauf 3b (anderer Zufalls-Pool, Seed 2): Restfehler 5,7 WP (7 gg 7) und 9,3 WP (11 gg 11), Gegentest alle Merkmale innerhalb 2 σ. Kartenwerte weichen im Mittel 1,8 WP von Lauf 3 ab; verwendet wird das Mittel beider Läufe.
- Torhüter-Formel aus 400 Zufallstorhütern (Felder 1–7, Eigenschaften 0–4): `v2/torhueter-formel.json`. Nullpunkt: Torhüter 7-7-7, alle Eigenschaften 0. In 11 gg 11 sind Torhüter rund 1,6-mal so viel wert; Preise gelten für 7 gg 7 (Absprache 20.12.).
- Marktwert (Variante B, Absprache 20.12.): Feldspieler (WP − 30) × 0,15 Mio., Torhüter (WP − 35) × 0,15 Mio. (WP-Nullpunkt 7-7-7/0000; Paule ≈ 4 Mio., ter Stegen ≈ 14 Mio., Spanne mittig in der Feldspieler-Spanne 1,5–16,5) Zielbereiche der Decks: 5. Liga 40–80, VfL 70–110, Natio 100–140 WP → 1,5–7,5 / 6–12 / 10,5–16,5 Mio.

## Lauf 4 und 4b (20.12. abends)
- Korrektur am Modell (Hinweis Lukas): Beim Steilpass entscheidet das Tempo der nächsten beiden Karten, nicht das des Passgebers. Das Zusammenspiel „Tempo × Optionen“ zählt deshalb nur noch Sprint. In Lauf 3/3b hatte Steilpass dadurch ein zu niedriges Eigengewicht (außen sogar negativ) und war hinter dem „/“ teils mehr wert als davor.
- Ballverlust, Fehlpass und „--“-Varianten hinter dem „/“ zählen 0 (kommen im Pool nicht vor, ergeben spielerisch keinen Sinn).
- Regel (Absprache 20.12.): In der Abwehr außer Gelb ist eine Einsatzaktion höchstens so viel wert wie dieselbe Aktion als Standard. Gekappt: Schuss blocken hinter dem „/“ außen vorne und außen hinten.
- Restfehlbewertung je Mannschaft: 6,0 WP (7 gg 7), 9,1 bzw. 8,9 WP (11 gg 11); Merkmale Lauf 4 gegen 4b: SD 1,2 WP. `v2/gewichte-final.json` ist jetzt das Mittel aus Lauf 4 und 4b.
- Kartenwerte im Mittel +2,1 WP (SD 2,8); Zielbereiche und Überlappungen der Druckstapel praktisch unverändert.

## Lauf 5 und 5b (21.12. nachts)
- Assist gekoppelt an Vorlage, Flanke und Ballhalten in ZO (Hinweis Lukas; Assist wirkt im Spiel nur über den nächsten Schuss oder das Kopfballduell). Je Assistpunkt: Vorlage vor dem „/“ 1,1 WP, Flanke 1,2 WP, Ballhalten in ZO etwa 0; unabhängig davon 0,4 WP.
- Restfehlbewertung je Mannschaft 5,4/5,7 WP (7 gg 7), 9,6/9,1 WP (11 gg 11); Merkmale Lauf 5 gegen 5b: SD 1,0 WP. Gegentests alle innerhalb 2 σ.
- Regeln: Abwehr außer Gelb – Einsatz höchstens Standard (gekappt: Schuss blocken außen vorne/hinten); Abwehr-Standard außer Gelb nie unter 0 (Schuss blocken außen vorne −1,3 → 0).
- Prüfung vor/hinter dem „/“ für Spielerwerte 0–8: verbleibende Umkehrungen nur dort, wo der Zwang schadet (Ballverlust, Befreiungsschlag aus der Abwehr außen, Sprint bei Tempo bis 4, Rückpass) oder unter 1 WP (Messrauschen).
- Kartenwerte gegenüber Lauf 4 im Mittel +1,2 WP (SD 2,2).

## Lauf 6 bis 8 (21.12.2026)

**Regel:** Gelb-Rot-Karte bleibt im Deck, spielt „--“, verliert Präsenz-, Kopfball- und Tempoduelle, nach Vorlage kein Schuss, kein Assist, nicht auswechselbar (PR #91).

**Einheit fest:** 120 WP = 1 Tor Tordifferenz je Spiel im Testaufbau (6 Feldspieler + Torhüter, Bot gegen Bot). Bis Lauf 6 wurde der Maßstab je Runde neu gemessen; dadurch ist die Einheit von Lauf zu Lauf geschlichen (0,0088 → 0,0080 Tore je WP), während die Kartenwerte in Toren stabil blieben. Jetzt wird der Maßstab nur noch zur Kontrolle gemessen (Lauf 8: 0,0082). Die Torhüter-Formel wurde mit Faktor 1,0535 in dieselbe Einheit umgerechnet; Torhüterbereich 3–15 Mio. (55–135 WP).

**Neue Merkmale (aus Direkttests gefunden, Werte aus der Kalibrierung):**
- Gelb-Paare (Standard, Einsatz): mehrere Gelb-Optionen auf einer Karte erhöhen das Gelb-Rot-Risiko. Gewicht noch unruhig zwischen den Läufen.
- „-- und Regeneriert“ / „-- und erschöpft“ wirken nur über die Einsatzoptionen der Karte: √Anzahl × Einsatzoptionen. Ohne Einsatzoption exakt wirkungslos.
- Schusswert je Zonenklasse (ZO, ZM, OA; ZM mit Knick bei Schusswert 5). Direkttest: Schuss-Option in ZO bei Schusswert 0 ≈ 12–14 WP, bei 7 ≈ 24–25 WP; in ZM bei 0 ≈ 9–11 WP, bei 7 ≈ 45–49 WP.
- Assist × grüne Vorlage.

**Endstand:** Mittel aus Lauf 8, 8b, 8c, 8d (Pool-Startwerte 1–4), nur Abwehrregeln angewandt, keine Handkorrekturen. Restfehler je Lauf 5,4–5,8 WP (7 gg 7), 8,6–9,6 WP (11 gg 11). Ein Kartenwert streut zwischen zwei Läufen um ≈ 3 WP; das Mittel aus vier Läufen ist auf ≈ ±1,5 WP genau.

**Vorgehen (Absprache):** Direkttests dienen nur zur Diagnose. Kopplungstests laufen fest in jedem Lauf mit (K|… im Abgleich). Erst wenn eine Abweichung in zwei Läufen über 2,5σ liegt, wird ein Merkmal ergänzt oder umgebaut; die Werte bestimmt dann wieder die Kalibrierung. Das Modell bleibt bis zum Druck unverändert.

**Offene Punkte nach dem Druck:** Schuss-Option außen (LO/RO) bei Schusswert 7 in allen Läufen unterschätzt (gemessen 14,8, Modell ≈ 10–11, bis 3,6σ); Schuss-Option ZM bei Schusswert 0 überschätzt (8,7 gegen 13–16); Assist × grüne Vorlage von der Kalibrierung kleiner als im Test; Gelb-Paare-Standard instabil.

## Lauf 10 und Konsistenztest (22.12.2026)

- Schusswert als Kurve je Zone (Knicke bei 3 und 6); Kalibrierung mit 25 % gezielten Paaren (dieselbe Mannschaft, eine Karte in genau einem Merkmal verändert: Schuss-Option je Zone bei zufälligem Schusswert, Assist bei Flanken, zweite Gelb-Option).
- Nur zwei Läufe (10, 10b); statt weiterer Läufe werden je Lauf die Runden 5–9 gemittelt (an Lauf 8 geprüft: Streuung zwischen zwei Läufen 4,1 → 3,2 WP). Komplette Mehrfachläufe nur, wenn es einen Grund gibt.
- Kopplungstests danach fast alle im Rahmen; noch daneben: Schuss-Option bei Schusswert 0 im Mittelfeld und außen (Modell ≈ 3–4 WP zu hoch).
- Konsistenztest mit den Druckkarten (zufällige 6+1-Mannschaften nur aus Druckkarten, ≈ 100.000 Spiele, Skripte außerhalb des Repos): gleich teure Mannschaften spielen ausgeglichen (−0,012 ± 0,019 Tore). Einzelne Druckkarten weichen aber um etwa ±7 WP (≈ ±1 Mio.) von ihrem Modellwert ab; das hat sich durch die Schuss-Kurve nicht verbessert. Eine Merkmalsanalyse fand keine einzelne Kopplung, die das erklärt (das stärkste Signal, Präsenz × Dribbling, war im Direkttest ein Scheinzusammenhang).
- Entscheidung (Lukas, 22.12.): Für den Druck gelten die Modellwerte; ±1 Mio. je Karte wird akzeptiert. Eine Korrektur je Karte aus dem Konsistenztest wäre möglich, wird aber nicht verwendet.
