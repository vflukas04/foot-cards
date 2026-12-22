# Erkenntnisse 18.–22.12.2026: Neubewertung, Druckvorbereitung, Trainer

Stand 22.12.2026. Zusammenfassung der Arbeit vor dem ersten Druck des Papier-Prototyps. Details zur Bewertung: `tools/bewertung/KONZEPT-NEUBEWERTUNG.md`, zu den Trainern: `TURNIER-MW.md`.

## 1. Marktwerte (Bewertung 2)

**Was funktioniert hat**
- **Feste Einheit statt gemessener Steigung:** 120 WP = 1 Tor Differenz pro Spiel (6+1, Bot gegen Bot). Wird die Steigung jedes Mal neu gemessen, driften alle Werte von Lauf zu Lauf. Mit fester Einheit bleiben Läufe vergleichbar.
- **Strikte Zielbereiche ohne Toleranz:** 5. Liga 40–80, VfL 70–110, Natio 100–140 WP; Torhüter 55–135 WP (3–15 Mio.). Feldspieler (WP − 30) × 0,15 Mio., Torhüter (WP − 35) × 0,15 Mio. Karten außerhalb werden an den Karten angepasst, nicht an der Formel.
- **Vollständige Kalibrierung, gemittelt:** Endwerte = Mittel aus zwei Läufen (verschiedene Startwerte), jeweils Runden 5–9. Einzelne Direkttests dienen nur der Diagnose, nicht dem Setzen von Werten.
- **Kopplungen statt Einzelmerkmale:** Wichtige Effekte hängen von Kombinationen ab: Schusswert je Zone als Kurve (Knicke bei 3 und 6), Assist × goldene Vorlage, Regeneriert/erschöpft × Anzahl Einsatzaktionen, Gelb-Paare. Einzelmerkmale allein haben diese Effekte falsch verteilt.
- **25 % gezielte Paare** in der Kalibrierung (Schuss je Zone, Assist × Flanke, zweite Gelb-Option) verbessern die Schätzung seltener Merkmale.
- **Abwehrregeln als Nebenbedingung:** außer Gelb und „--…“ ist Standard ≥ 0 und Einsatz ≤ Standard.
- **Echte Karten nicht im Kalibrierpool.** Gebaute Testkarten reichen; echte Karten dürfen etwas daneben liegen.

**Was der Konsistenztest gezeigt hat** (97.136 Spiele mit Druckkarten, Werte aus Lauf 10)
- Gleich teure Teams sind fair: mittlere Tordifferenz −0,01 ± 0,02.
- Einzelne Karten weichen um etwa ±7 WP (±1 Mio.) ab. Das ist die Genauigkeitsgrenze des Modells und wurde für den Prototyp akzeptiert.
- Clever zusammengestellte, „unterbewertete“ Kader gewinnen 67 % ihrer Spiele. Das ist gewollt: Zusammenstellung soll sich lohnen.
- Stapel-Verzerrung klein (VfL etwa −3 WP pro Karte), Torhüter-Steigung 1,10.

**Fehler, aus denen wir gelernt haben**
- Ein Test setzte „erschöpft“ fälschlich auf 0, weil der Bot die Aktion nie wählte (eine Zone hatte eine eigene Einsatzaktion). Vor jedem Direkttest prüfen, ob die Aktion im Test überhaupt gespielt wird.
- Präsenz × Dribbling sah in der Regression wie ein Effekt aus, im Direkttest gab es keinen. Regressionsbefunde erst direkt testen, dann ins Modell.
- Eine pauschale Toleranz (1,5 WP) widersprach der Vereinbarung „strikte Bereiche“. Vereinbarungen vor dem Rechnen nachlesen.
- Ein Lauf mit echten Karten im Pool wurde ohne Absprache gestartet. Neue Läufe vorher kurz abstimmen.

**Offen für später**
- Schusswert 0 in ZM und LO wird um 3–4 WP zu hoch bewertet.
- Assist-Kopplungen schwanken zwischen Läufen; Gelb-Paare sind instabil.
- Echte Karten weichen um etwa ±1 Mio. ab; VfL-Stapel im Schnitt leicht zu teuer.

## 2. Ablauf und Werkzeuge

- **Rechenläufe über GitHub Actions** (Push auf `bewertung-lauf`, 20 parallele Jobs je Runde, Ergebnisse in `bewertung-ergebnisse`). Nur ein Lauf wartet; für weitere Seeds temporäre Branches nutzen. Nie mit fehlgeschlagenem Commit pushen.
- **Lange lokale Rechnungen** müssen innerhalb einer Sitzungsantwort fertig werden, sonst werden sie abgebrochen.
- **Editor als Quelle für den Druck:** Neue Karten stehen nur im Editor. Die Druck-PDFs werden deshalb aus dem Editor-Stand gebaut, nicht aus `cards.json`. Neue Vereine (z. B. RW Roth) müssen bewusst einem Stapel zugeordnet oder ausgeschlossen werden.
- **Bestätigungen früh einplanen:** Vor dem Druck standen 94 Vorschläge auf „offen“. Kleine Änderungen (Position, Bezeichnung) gelten seit 22.12. ohne Bestätigung; Werte und Namen brauchen sie weiterhin.
- **Kaderpläne schriftlich ablegen:** Der VfL-Stapel hatte 41 statt 40 Karten, weil der Positionsplan nirgends festgehalten war. Gestrichen wurde Kammerbauer (größte Abweichung im Konsistenztest, Rechtsverteidiger überbesetzt).

## 3. Spieldesign

- **Trainer:** Dauerboni (+1 im Duell, Halbzeitansprache, Last-Minute) waren deutlich ungleich (+0,10 bis +0,44 Tore pro Spiel). Fähigkeiten, die den Start-Token kosten, liegen gleichauf (+0,02 bis +0,09, im Rauschen). Der Bot nutzt sie selten; wie stark sie mit Menschen wirken, zeigt erst das Spiel am Tisch. Online setzt das Spiel die Fähigkeit automatisch ein, am Tisch entscheidet der Spieler.
- **Gelb-Rot:** Die Karte bleibt im Stapel, spielt „--“, verliert Präsenz-, Kopfball- und Tempo-Duelle, kein Schuss nach Vorlage, kein Assist, nicht auswechselbar. Das hält die Stapel gleich lang und macht Gelb-Rot trotzdem spürbar.
- **Draft-Turnier (Simon):** pro Station 1 neuer Draft-Token, +1 nach verlorenem Beutezug, Rest verfällt. Mehr als zwei Token hat man nie.

## 4. Material und Druck

- **Fotos:** möglichst volle Ausschnitte wie bei den alten Karten (Spielszene, ganzer Kopf, Arme sichtbar). Das Wappen deckt die linke obere Ecke ab. Fotos, in denen der Kopf schon am Bildrand abgeschnitten ist, nicht verwenden. Echte Fotos und Wappen nur im privaten Fotopaket, nie im Repo.
- **Avatare:** keine Markenlogos, Arme sichtbar; auf der Karte zählt nur der Oberkörper.
- **Rendern:** Schriften lokal einbetten, sonst fällt die Vorschau auf eine Ersatzschrift zurück.
- **Druckmaterial in echter Größe** erzeugen und Mengen der Kleinteile festlegen; ein Übersichtsbogen ersetzt keinen Druckbogen.
- **Kurzregel:** Platz ist knapp; Ergänzungen gehen auf die Rückseite.

## 5. Für die Weiterentwicklung

1. Erstes Spiel am Tisch auswerten: Spielzeit, Verständlichkeit der Kurzregel, Trainerfähigkeiten, Gelb-Rot.
2. Regelheft fertig schreiben (Kapitel 5–9).
3. Zeitleiste bei 7 gegen 7 erklären: Die Felder sind in 10-Minuten-Schritten beschriftet, ein Durchlauf hat dort aber nur 6 Karten. Die Regel funktioniert, wenn man die Felder als Durchläufe liest (Ende nach 9 Durchläufen); auf der Kurzregel steht das noch nicht.
4. Offene Modellpunkte (Abschnitt 1) in einem gemeinsamen Lauf angehen.
5. Online: Trainerfähigkeit optional selbst auslösen statt automatisch.
6. Torhüter-Erschöpfung (Postfach #57).
