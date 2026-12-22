// Direkter Gegentest (Lauf 3): dieselbe Mannschaft einmal mit, einmal ohne ein Merkmal, gleiche Zufallszahlen, beide Seitenwahlen.
// Vergleicht die gemessene Wirkung mit dem, was die Gewichte dafür ansetzen.
//   node v2/ab.js <A|D> <Zone (LO, ZO, RO, ZM, LD, ZD, RD; keine Klasse wie OA)> <0|1> <Aktion> [Paare=1500] [Gewichte=daten/g2-r8.json]
//   Aktion „Token-B“ usw.: dieselbe Zeile, in der Variante liegt Token B auf Option <0|1>.
// pos 1: Basis ohne Einsatzaktion, Variante mit; pos 0: Basis Querpass bzw. „--“, Variante mit der Aktion als Standard.
const fs = require('fs'), path = require('path');
const S = require('../sim'), M = require('./merkmale2');
const D = path.join(__dirname, '../daten');
const [, , TEST, nArg, wArg] = process.argv;
const N = +nArg || 1500;
const W = JSON.parse(fs.readFileSync(wArg || path.join(D, 'g2-r8.json'), 'utf8'));
const wert = c => Object.entries(M.features(c)).reduce((s, [k, v]) => s + v * (k in W.w ? W.w[k] : M.prior(k)), 0);
const { pool } = JSON.parse(fs.readFileSync(path.join(D, 'pool2.json'), 'utf8'));
const r = S.seeded(4242);
const norm = row => { row.ato = row.a.map((o, i) => M.optTok(row.a, row.ato, row.at, i)); row.dto = row.d.map((o, i) => M.optTok(row.d, row.dto, row.dt, i)); row.at = ''; row.dt = ''; };
const extra = [], trials = [];
let modell = 0;
// Kopplungstests (seit 21.12.2026): prüfen gezielt die Merkmale, die nur auf wenigen Karten vorkommen
const T = {
  // Regeneriert / erschöpft: ZM Angriff Standard „--“ gegen die Aktion; Einsatz Dribbling in den Zonen EZ (ZM selbst ohne Einsatz)
  'Regeneriert-3E': { akt: '-- und Regeneriert', ez: ['ZO', 'LO', 'RO'] }, 'Regeneriert-7E': { akt: '-- und Regeneriert', ez: ['ZO', 'LO', 'RO', 'LD', 'ZD', 'RD'] },
  'erschöpft-3E': { akt: '-- und erschöpft', ez: ['ZO', 'LO', 'RO'] }, 'erschöpft-7E': { akt: '-- und erschöpft', ez: ['ZO', 'LO', 'RO', 'LD', 'ZD', 'RD'] },
  // Schuss-Option (statt Querpass) in Zone Z bei festem Schusswert S
  'Schuss-ZO-0': { schuss: 'ZO', s: 0 }, 'Schuss-ZO-7': { schuss: 'ZO', s: 7 }, 'Schuss-ZM-0': { schuss: 'ZM', s: 0 }, 'Schuss-ZM-7': { schuss: 'ZM', s: 7 },
  'Schuss-LO-0': { schuss: 'LO', s: 0 }, 'Schuss-LO-7': { schuss: 'LO', s: 7 },
  // Assist +5 bei einer Vorlage in ZO (grün oder normal), sonst keine Vorlage/Flanke
  'Assist-Vorlage-grün': { assist: 1 }, 'Assist-Vorlage-normal': { assist: 0 },
  // Merkmalsanalyse 22.12. (Konsistenztest mit Druckkarten): Präsenz × Dribbling, Einsatz-Sättigung, Assist × Flanke
  'Präsenz-mit-Dribbling': { praes: true, dribbling: ['LO', 'ZM', 'RO'] }, 'Präsenz-ohne-Dribbling': { praes: true, dribbling: [] },
  'Einsatz-erste': { einsatz: 0 }, 'Einsatz-siebte': { einsatz: 6 },
  'Assist-Flanke': { flanke: true },
};
const t0 = T[TEST]; if (!t0) { console.error('Unbekannter Test: ' + TEST + ' (bekannt: ' + Object.keys(T).join(', ') + ')'); process.exit(1); }
for (let t = 0; t < N; t++) {
  const ids = new Set(); while (ids.size < 12) ids.add(Math.floor(r() * pool.length));
  const L = [...ids].map(j => pool[j]);
  const base = JSON.parse(JSON.stringify(L[0])), vari = JSON.parse(JSON.stringify(L[0]));
  base.id = 'XB' + t; vari.id = 'XV' + t;
  for (const card of [base, vari]) for (const z of Object.keys(card.z)) norm(card.z[z]);
  if (t0.praes) {
    for (const card of [base, vari]) for (const z of Object.keys(card.z)) { const x = card.z[z]; x.a = x.a.map(([a, g]) => [a === 'Dribbling' ? 'Querpass' : a, g]); if (t0.dribbling.includes(z)) x.a[0] = ['Dribbling', 0]; }
    base.praesenz = 2; vari.praesenz = 6;
  } else if (t0.einsatz !== undefined) {
    const EZ = ['LO', 'RO', 'ZO', 'LD', 'RD', 'ZD'];
    for (const card of [base, vari]) for (const z of Object.keys(card.z)) {
      const x = card.z[z]; x.a = [x.a[0]]; x.ato = [x.ato[0] || '']; x.d = [x.d[0]]; x.dto = [x.dto[0] || ''];
      if (EZ.indexOf(z) > -1 && EZ.indexOf(z) < t0.einsatz) { if (z.endsWith('D')) { x.d.push('Tackling'); x.dto.push(''); } else { x.a.push(['Dribbling', 0]); x.ato.push(''); } }
    }
    vari.z.ZM.a.push(['Dribbling', 0]); vari.z.ZM.ato.push('');
  } else if (t0.flanke) {
    for (const card of [base, vari]) for (const z of Object.keys(card.z)) { const x = card.z[z]; x.a = x.a.map(([a, g]) => [a === 'Vorlage' || a === 'Flanke' ? 'Querpass' : a, g]); if (z === 'LO' || z === 'RO') x.a[0] = ['Flanke', 0]; }
    base.assist = 1; vari.assist = 6;
  } else if (t0.akt) {
    for (const card of [base, vari]) for (const z of Object.keys(card.z)) {
      const x = card.z[z]; x.a = [x.a[0]]; x.ato = [x.ato[0] || '']; x.d = [x.d[0]]; x.dto = [x.dto[0] || ''];
      if (t0.ez.includes(z)) { x.a.push(['Dribbling', 0]); x.ato.push(''); }
    }
    base.z.ZM.a[0] = ['--', 0]; vari.z.ZM.a[0] = [t0.akt, 0]; base.z.ZM.ato[0] = ''; vari.z.ZM.ato[0] = '';
  } else if (t0.schuss) {
    for (const card of [base, vari]) { card.schuss = t0.s; for (const z of Object.keys(card.z)) card.z[z].a = card.z[z].a.map(([a, g]) => [a === 'Schuss' ? 'Querpass' : a, g]); }
    base.z[t0.schuss].a[0] = ['Querpass', 0]; vari.z[t0.schuss].a[0] = ['Schuss', 0];
  } else {
    for (const card of [base, vari]) for (const z of Object.keys(card.z)) {
      const x = card.z[z]; x.a = x.a.map(([a, g]) => [a === 'Vorlage' || a === 'Flanke' ? 'Querpass' : a, g]);
      if (z === 'ZO') x.a[0] = ['Vorlage', t0.assist];
    }
    base.assist = 1; vari.assist = 6;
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
console.log(`${('K|' + TEST).padEnd(28)} gemessen ${wp(mean).padStart(6)} ± ${wp(se).padStart(4)} WP   Modell ${(modell / N).toFixed(1).padStart(6)} WP   Abweichung ${((mean / g - modell / N) / (se / g)).toFixed(1).padStart(5)} σ   (${n} Paare)`);
