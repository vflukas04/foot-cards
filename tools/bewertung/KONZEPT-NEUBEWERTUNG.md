# Konzept: Neubewertung der Marktwerte (Bewertung 2)

Stand 18.12.2026, Entwurf zur Abstimmung (Lukas, Simon). Grundlage ist das Verfahren vom 25.11. (`README.md`). Neu sind vor allem die Testkarten: Sie folgen den abgesprochenen Ziel-Häufigkeiten und decken jede erlaubte Aktion je Zone ab, auch die, die heute auf keiner Karte steht.

## Voraussetzungen
Vor dem Rechnen muss der Regelstand fest sein, sonst stimmen die Werte nach der nächsten Änderung nicht mehr:
- „Grüne Aktionen stoppt nur Gelb“ (PR #78) und mehr Schuss blocken / Block ersetzt (PR #79) entschieden.
- Aktionsregeln vom 11.12. (siehe unten), Höchstwert 8, Torhüter-Regeln vom 12.12.
- Empfehlung: Rechnen ja, aber neue Marktwerte erst **nach dem ersten Echttest** einspielen. Bis dahin ändern sich keine Karten.

## Schritte
1. **Aktionsliste je Zonenklasse festschreiben** (Tabelle unten). Zonenklassen wie bisher: außen offensiv (OA), ZO, ZM, außen defensiv (DA), ZD; links und rechts gleich. Je Aktion vor und hinter dem „/“, Angriff und Abwehr getrennt, Grün als eigene Variante.
2. **Ziel-Häufigkeiten** aus `ziel-haeufigkeiten.json` (Absprache 18.12.). Gezählt wird, was auf den Karten steht; Einsatzaktionen zählen ⅓.
3. **Bauchgefühl-Startwerte** für alle Kombinationen ohne Daten (z. B. Steilpass aus OA, Sprint in ZO, Schuss blocken in DA vor dem „/“, „-- und erschöpft“ in der Abwehr). Claude schlägt vor, Lukas prüft. Bestehende gelernte Werte dienen als Startwerte für den Rest.
4. **Testkarten neu bauen** (`testkarten.js`):
   - Je Zone werden die Aktionen nach den Ziel-Häufigkeiten gezogen (Mitte der Range), nicht mehr zu 70 % von echten Karten kopiert. So rechnen die Bots in einem Kartenpool, wie er werden soll.
   - Jede erlaubte Kombination kommt in mindestens 150 Testkarten vor (seltene werden gezielt beigemischt), damit sie einen eigenen Wert bekommt.
   - Spielerwerte 0–8, Torhüter-Eigenschaften 0–4, Verteilungen aus den echten Karten.
5. **Simulation und Lernen** wie bisher: 60.000 Spiele 5 gegen 5, Ridge-Regression zum Bauchgefühl hin.
6. **Tauschtest** aller echten Karten gegen die Vergleichskarte, 800 Grundkader; Eichfaktor neu bestimmen.
7. **Torhüter** neu: xG mit dem neuen Schussmix und den Regeln vom 12.12. (1 gegen 1 wird immer abgezogen). Ausstrahlung erstmals einrechnen.
8. **Euro**: Mindestwert 0,5 Mio. bleibt; durchschnittliche VfL-Karte = 5 Mio. Danach **Marktwert-Bereiche je Stufe** ableiten (Fünftliga, VfL, Bundesliga, Nationalteams).
9. **Nachholbedarf**: Karten außerhalb ihres Stufen-Bereichs oder mit Aktionen, die nicht mehr erlaubt sind, werden Editor-Todos. Häufigkeits-Check je Vereinsdeck als Warnung im Editor.

Laufzeit etwa 1,5 Stunden auf 2 Kernen.

## Aktionsliste je Zonenklasse (Lesart der Beschlüsse vom 11.12., bitte prüfen)
| Aktion | OA | ZO | ZM | DA | ZD | Bemerkung |
|---|---|---|---|---|---|---|
| Querpass, Dribbling, Ball sichern, „--“ | ja | ja | ja | ja | ja | |
| Rückpass | ja | ja | ja | ja | nein | aus ZD vorerst raus |
| Steilpass | ja (nach ZO) | nein | ja | ja | ja | neu: aus OA |
| Sprint | ja | ja (innerhalb ZO) | ja | ja | ja | neu: in ZO |
| Flanke | ja | nein | ja | nein | nein | aus DA raus |
| Schuss | sehr selten | ja | ja | nein | nein | |
| Vorlage | ja | ja | ja | nein | nein | immer nach ZO mit Schuss |
| Diagonalball | nein | nein | nein | nein | ja | nur noch aus ZD |
| Befreiungsschlag | nein | nein | ja | ja | ja | |
| Kerze | ? | ja | ja | ja | ja | OA offen |
| Seitenwechsel | ja | ? | ? | ja | ? | offen |
| „-- und erschöpft“ / „-- und regeneriert“ | ja | ja | ja | ja | ja | Angriff und Abwehr |
| Ballverlust / Fehlpass | ja | ja | ja | ja | ja | negativ |
| Slapstick, Block | nein | nein | nein | nein | nein | raus |
| Abwehr: Tackling, Passabfangen, Gelb | ja | ja | ja | ja | ja | |
| Abwehr: Ballgewinn | sehr selten | sehr selten | ja | ja | ja | vorn zu stark |
| Abwehr: Schuss blocken | selten | selten | ja | ja | ja | überall erlaubt, vorn wenig Nutzen |

## Offene Entscheidungen
- Positionen feiner unterscheiden (Mittelstürmer, hängende Spitze, ZDM, ZM, ZOM)? Nur nötig, wenn die Ranges je Position gelten sollen.
- Bots vorher nachtrainieren? Bekannte Schwäche: Einsatzaktionen kommen teils negativ heraus, obwohl sie freiwillig sind (Bot nutzt sie zu oft). Alternative: Einsatzaktionen in der Formel auf mindestens 0 begrenzen.
- Gewicht der Einsatzaktionen bei den Häufigkeiten: ⅓ (Annahme).
