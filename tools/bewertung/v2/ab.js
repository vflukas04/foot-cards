// Direkter Gegentest (Lauf 3): dieselbe Mannschaft einmal mit, einmal ohne ein Merkmal, gleiche Zufallszahlen, beide Seitenwahlen.
// Vergleicht die gemessene Wirkung mit dem, was die Gewichte dafür ansetzen.
//   node v2/ab.js <A|D> <Zone (LO, ZO, RO, ZM, LD, ZD, RD; keine Klasse wie OA)> <0|1> <Aktion> [Paare=1500] [Gewichte=daten/g2-r8.json]
//   Aktion „Token-B“ usw.: dieselbe Zeile, in der Variante liegt Token B auf Option <0|1>.
// pos 1: Basis ohne Einsatzaktion, Variante mit; pos 0: Basis Querpass bzw. „--“, Variante mit der Aktion als Standard.
const fs = require('fs'), path = require('path');
const S = require('../sim'), M = require('./merkmale2');
const D = path.join(__dirname, '../daten');
const [, , seite, zone, posS, aktion, nArg, wArg] = process.argv;
const pos = +posS, N = +nArg || 1500;
const W = JSON.parse(fs.readFileSync(wArg || path.join(D, 'g2-r8.json'), 'utf8'));
const wert = c => Object.entries(M.features(c)).reduce((s, [k, v]) => s + v * (k in W.w ? W.w[k] : M.prior(k)), 0);
const { pool } = JSON.parse(fs.readFileSync(path.join(D, 'pool2.json'), 'utf8'));
const r = S.seeded(4242);
const tokTest = aktion.startsWith('Token-') ? aktion.slice(6) : null;
const norm = row => { row.ato = row.a.map((o, i) => M.optTok(row.a, row.ato, row.at, i)); row.dto = row.d.map((o, i) => M.optTok(row.d, row.dto, row.dt, i)); row.at = ''; row.dt = ''; };
const extra = [], trials = [];
let modell = 0;
for (let t = 0; t < N; t++) {
  const ids = new Set(); while (ids.size < 12) ids.add(Math.floor(r() * pool.length));
  const L = [...ids].map(j => pool[j]);
  const base = JSON.parse(JSON.stringify(L[0])), vari = JSON.parse(JSON.stringify(L[0]));
  base.id = 'XB' + t; vari.id = 'XV' + t;
  const rb = base.z[zone], rv = vari.z[zone]; norm(rb); norm(rv);
  if (tokTest) {
    // beide: Querpass/Dribbling (Angriff) bzw. Tackling/Passabfangen (Abwehr), ohne Token; Variante: Token auf Option pos
    for (const x of [rb, rv]) { if (seite === 'A') { x.a = [['Querpass', 0], ['Dribbling', 0]]; x.ato = ['', '']; } else { x.d = ['Tackling', 'Passabfangen']; x.dto = ['', '']; } }
    (seite === 'A' ? rv.ato : rv.dto)[pos] = tokTest;
  } else if (seite === 'A') {
    if (pos === 1) { if (rb.a[0][0] === aktion) { rb.a[0] = ['Querpass', 0]; } rb.a = rb.a.slice(0, 1); rb.ato = ['']; rv.a = [rb.a[0].slice(), [aktion, 0]]; rv.ato = ['', '']; }
    else { rb.a = [['Querpass', 0]]; rb.ato = ['']; rv.a = [[aktion, 0]]; rv.ato = ['']; }
  } else {
    if (pos === 1) { if (rb.d[0] === aktion) rb.d[0] = 'Tackling'; rb.d = rb.d.slice(0, 1); rb.dto = ['']; rv.d = [rb.d[0], aktion]; rv.dto = ['', '']; }
    else { rb.d = ['--']; rb.dto = ['']; rv.d = [aktion]; rv.dto = ['']; }
  }
  modell += wert(vari) - wert(base);
  extra.push(base, vari);
  trials.push({ A: L.slice(1, 6).map(c => c.id), B: L.slice(6, 12).map(c => c.id), t });
}
S.setExtra(pool.concat(extra));
const gks = S.CARDS.gks.map(g => g.id);
let sum = 0, sq = 0, n = 0;
for (const { A, B, t } of trials) {
  const gk = gks[t % gks.length]; let d = 0;
  for (const swap of [0, 1]) for (const v of ['B', 'V']) {
    const team = ['X' + v + t, ...A], seed = t * 31 + swap;
    const m = swap ? S.match({ A: B, B: team, gkA: gk, gkB: gk, lineup: 6, seed }) : S.match({ A: team, B, gkA: gk, gkB: gk, lineup: 6, seed });
    d += (v === 'V' ? 1 : -1) * (swap ? m.b - m.a : m.a - m.b);
  }
  d /= 2; sum += d; sq += d * d; n++;
}
const mean = sum / n, se = Math.sqrt((sq / n - mean * mean) / n), g = W.g || 0.0092;
const wp = x => (x / g).toFixed(1);
console.log(`${(seite + '|' + zone + '|' + pos + '|' + aktion).padEnd(28)} gemessen ${wp(mean).padStart(6)} ± ${wp(se).padStart(4)} WP   Modell ${(modell / N).toFixed(1).padStart(6)} WP   Abweichung ${((mean / g - modell / N) / (se / g)).toFixed(1).padStart(5)} σ   (${n} Paare)`);
