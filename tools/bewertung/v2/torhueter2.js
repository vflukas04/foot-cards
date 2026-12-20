// Torhüter im Mannschaftstest (Bewertung 2, Schritt 7): dieselben Mannschaften, einmal mit Torhüter X, einmal mit einem
// Referenz-Torhüter (Felder 3-3-3, alle Eigenschaften 1). Gleiche Zufallszahlen, beide Seitenwahlen. Ergebnis: Tore je Spiel,
// die X gegenüber der Referenz wert ist; mit dem Maßstab g (Tore je Wertpunkt) in Wertpunkte umgerechnet.
//   node v2/torhueter2.js <ids,kommagetrennt|alle> [Paare=1500] [LINEUP=6]
const fs = require('fs'), path = require('path');
const S = require('../sim');
const D = path.join(__dirname, '../daten');
const ids = process.argv[2] === 'alle' ? S.CARDS.gks.map(g => g.id) : process.argv[2].split(',');
const N = +process.argv[3] || 1500, LINEUP = +(process.env.LINEUP || 6);
const { pool } = JSON.parse(fs.readFileSync(path.join(D, 'pool2.json'), 'utf8'));
const REF = { id: 'KREF', name: 'Referenz', pos: 'TW', nr: 1, col: 'grau', club: 'dfb', fields: [3, 3, 3], dist: 1, ovo: 1, box: 1, aura: 1 };
S.setExtra(pool, [REF]);
for (const id of ids) {
  const r = S.seeded(777);
  let sum = 0, sq = 0, n = 0, gegen = 0;
  for (let t = 0; t < N; t++) {
    const set = new Set(); while (set.size < 2 * LINEUP) set.add(Math.floor(r() * pool.length));
    const L = [...set].map(j => pool[j].id), A = L.slice(0, LINEUP), B = L.slice(LINEUP);
    const gkB = S.CARDS.gks[Math.floor(r() * S.CARDS.gks.length)].id;
    let d = 0;
    for (const swap of [0, 1]) for (const [gk, sgn] of [[id, 1], ['KREF', -1]]) {
      const seed = t * 7919 + swap * 13;
      const m = swap ? S.match({ A: B, B: A, gkA: gkB, gkB: gk, lineup: LINEUP, seed }) : S.match({ A, B, gkA: gk, gkB, lineup: LINEUP, seed });
      const diff = swap ? m.b - m.a : m.a - m.b;
      d += sgn * diff; if (sgn === 1) gegen += swap ? m.a : m.b;
    }
    d /= 2; sum += d; sq += d * d; n++;
  }
  const mean = sum / n, se = Math.sqrt((sq / n - mean * mean) / n);
  const g = S.CARDS.gks.find(x => x.id === id);
  console.log(JSON.stringify({ id, name: g.name, felder: g.fields.join('-'), d: g.dist, o: g.ovo, s: g.box, a: g.aura, tore: +mean.toFixed(4), se: +se.toFixed(4), gegentore: +(gegen / n / 2).toFixed(3), paare: n, lineup: LINEUP }));
}
