// Torhüter-Pool (Bewertung 2): viele zufällig erzeugte Torhüter, jeder im Mannschaftstest gegen den Referenz-Torhüter
// (Felder 3-3-3, alle Eigenschaften 1), wie v2/torhueter2.js. Aus den Ergebnissen wird eine Formel für Torhüterwerte
// geschätzt (auch für neue Torhüter aus dem Editor).
//   node v2/torhueter-pool.js <von> <schritt> [Anzahl=400] [Paare=300]   (LINEUP=6|10)
//   gibt je Torhüter eine JSON-Zeile aus: Felder, Eigenschaften, Tore ggü. Referenz, Standardfehler
const fs = require('fs'), path = require('path');
const S = require('../sim');
const D = path.join(__dirname, '../daten');
const VON = +process.argv[2] || 0, SCHRITT = +process.argv[3] || 1, ANZ = +process.argv[4] || 400, P = +process.argv[5] || 300;
const LINEUP = +(process.env.LINEUP || 6);
const { pool } = JSON.parse(fs.readFileSync(path.join(D, 'pool2.json'), 'utf8'));
const REF = { id: 'KREF', name: 'Referenz', pos: 'TW', nr: 1, col: 'grau', club: 'dfb', fields: [3, 3, 3], dist: 1, ovo: 1, box: 1, aura: 1 };
// Zufallstorhüter (20.12.): Felder 1–7, meist 2–5 (1: 4 %, 2–5: je 20 %, 6: 10 %, 7: 6 %); Distanz, 1 gegen 1, Strafraum,
// Ausstrahlung je 0–4 gleichverteilt
const rz = S.seeded(4711), int = (a, b) => a + Math.floor(rz() * (b - a + 1));
const feld = () => { const u = rz(); return u < 0.04 ? 1 : u < 0.84 ? 2 + Math.floor((u - 0.04) / 0.2) : u < 0.94 ? 6 : 7; };
const KS = [];
for (let i = 0; i < ANZ; i++) KS.push({ id: 'KZ' + i, name: 'Zufall ' + i, pos: 'TW', nr: 1, col: 'grau', club: 'dfb', fields: [feld(), feld(), feld()], dist: int(0, 4), ovo: int(0, 4), box: int(0, 4), aura: int(0, 4) });
S.setExtra(pool, [REF, ...KS]);
const echte = S.CARDS.gks.filter(g => !g.id.startsWith('K')).map(g => g.id);
for (let i = VON; i < ANZ; i += SCHRITT) {
  const k = KS[i], r = S.seeded(777 + i);
  let sum = 0, sq = 0;
  for (let t = 0; t < P; t++) {
    const set = new Set(); while (set.size < 2 * LINEUP) set.add(Math.floor(r() * pool.length));
    const L = [...set].map(j => pool[j].id), A = L.slice(0, LINEUP), B = L.slice(LINEUP);
    const gkB = echte[Math.floor(r() * echte.length)];
    let d = 0;
    for (const swap of [0, 1]) for (const [gk, sgn] of [[k.id, 1], ['KREF', -1]]) {
      const seed = (i * 100003 + t) * 7 + swap;
      const m = swap ? S.match({ A: B, B: A, gkA: gkB, gkB: gk, lineup: LINEUP, seed }) : S.match({ A, B, gkA: gk, gkB, lineup: LINEUP, seed });
      d += sgn * (swap ? m.b - m.a : m.a - m.b);
    }
    d /= 2; sum += d; sq += d * d;
  }
  const mean = sum / P, se = Math.sqrt((sq / P - mean * mean) / P);
  console.log(JSON.stringify({ id: k.id, fields: k.fields, dist: k.dist, ovo: k.ovo, box: k.box, aura: k.aura, tore: +mean.toFixed(4), se: +se.toFixed(4), paare: P, lineup: LINEUP }));
}
