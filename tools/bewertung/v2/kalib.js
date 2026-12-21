// Kalibrierung mit gleich teuren Mannschaften (Bewertung 2, Konzept Schritt 5).
//   node v2/kalib.js start                         → daten/g2-r0.json (Startwerte: Endgewichte Lauf 2, sonst gelernt 25.11./Bauchgefühl)
//   node v2/kalib.js lauf <runde> <von> <anzahl>    → daten/k2-r<runde>-<von>.jsonl (Spielpaare)
//   node v2/kalib.js auswerten <runde>              → Bericht, daten/g2-r<runde+1>.json
// Ein Paar: Mannschaft A (6 Feldspieler aus dem Pool), Mannschaft B mit gleichem Gesamtwert (±1 %), gleicher Torhüter,
// beide Seiten gespielt (gleiche Zufallszahlen). 25 % der Paare ohne Angleichen, um den Maßstab (Tore je Wertpunkt) zu messen.
const fs = require('fs'), path = require('path');
const S = require('../sim'), M = require('./merkmale2'), E = require('./erlaubt');
const D = path.join(__dirname, '../daten');
// LINEUP=10 (11 gegen 11) für den Übertragungs-Check; Dateien bekommen dann das Kürzel „-11“
const LINEUP = +(process.env.LINEUP || 6), TAG = LINEUP === 6 ? '' : `-${LINEUP + 1}`, TOL = 0.01, ANTEIL_FREI = 0.25;
const cmd = process.argv[2];
// Einheit (Konvention 21.12.2026): 120 WP = 1 Tor Tordifferenz je Spiel im Testaufbau (6 Feldspieler + Torhüter, Bot gegen Bot).
// Bis Lauf 6 wurde der Maßstab in jeder Runde neu gemessen und die Gewichte damit umgerechnet; dadurch ist die Einheit von Lauf zu
// Lauf geschlichen (0,0088 → 0,0080 Tore je WP). Jetzt ist er fest; gemessen wird er nur noch zur Kontrolle.
const G_FIX = 1 / 120;

// Merkmale, die nicht negativ werden dürfen: Einsatzaktionen (freiwillig), Grün, Token
const nieNegativ = k => /^[AD]\|[A-Z]+\|1\|/.test(k) || k.startsWith('grün') || k.startsWith('Token');
function startwerte() {
  // Lauf 7: Start mit dem Zwischenstand aus Lauf 6/6b/6c (v2/start-lauf7.json, feste Einheit, Regeneriert-Kopplung); ältere Startdateien werden auf die neuen Merkmale übertragen
  const f = path.join(__dirname, 'start-lauf7.json');
  if (fs.existsSync(f)) { const r = JSON.parse(fs.readFileSync(f, 'utf8')).w; const w = 'Zusammenspiel|tempo×Tempo-Einsatz' in r ? { ...r } : M.uebertrage(r); for (const k in w) if (nieNegativ(k) && w[k] < 0) w[k] = 0; return w; }
  const w = {};
  const csv = fs.readFileSync(path.join(__dirname, '../ergebnisse/gewichte.csv'), 'utf8').trim().split('\n').slice(1);
  for (const l of csv) { const [k, , g] = l.split(';'); w[k] = +g.replace(',', '.'); }
  for (const k in w) if (nieNegativ(k) && w[k] < 0) w[k] = 0;
  return w;
}
const wert = (f, w) => Object.entries(f).reduce((s, [k, v]) => s + v * (k in w ? w[k] : M.prior(k)), 0);

if (cmd === 'start') {
  fs.mkdirSync(D, { recursive: true });
  fs.writeFileSync(path.join(D, 'g2-r0.json'), JSON.stringify({ runde: 0, w: startwerte() }, null, 1));
  console.log('Startwerte gespeichert: daten/g2-r0.json');
}

if (cmd === 'lauf') {
  const runde = +process.argv[3], von = +process.argv[4], n = +process.argv[5];
  const { pool } = JSON.parse(fs.readFileSync(path.join(D, 'pool2.json'), 'utf8'));
  S.setExtra(pool);
  const W = JSON.parse(fs.readFileSync(path.join(D, `g2-r${runde}.json`), 'utf8')).w;
  const F = pool.map(c => M.features(c)), V = F.map(f => wert(f, W));
  const gks = S.CARDS.gks.map(g => g.id);
  const out = fs.createWriteStream(path.join(D, `k2${TAG}-r${runde}-${von}.jsonl`));
  for (let i = von; i < von + n; i++) {
    const r = S.seeded(runde * 1000003 + i * 7 + 11), pick = () => Math.floor(r() * pool.length);
    const A = new Set(); while (A.size < LINEUP) A.add(pick());
    const B = new Set(); while (B.size < LINEUP) { const j = pick(); if (!A.has(j)) B.add(j); }
    const sum = s => [...s].reduce((x, j) => x + V[j], 0), va = sum(A);
    const frei = r() < ANTEIL_FREI;
    if (!frei) for (let t = 0; t < 4000 && Math.abs(sum(B) - va) > TOL * Math.abs(va); t++) {
      const bl = [...B], out = bl[Math.floor(r() * bl.length)], inn = pick();
      if (A.has(inn) || B.has(inn)) continue;
      const neu = sum(B) - V[out] + V[inn];
      if (Math.abs(neu - va) < Math.abs(sum(B) - va)) { B.delete(out); B.add(inn); }
    }
    const gk = gks[Math.floor(r() * gks.length)];
    const ia = [...A].map(j => pool[j].id), ib = [...B].map(j => pool[j].id);
    const d1 = S.match({ A: ia, B: ib, gkA: gk, gkB: gk, lineup: LINEUP, seed: i * 7919 + runde });
    const d2 = S.match({ A: ib, B: ia, gkA: gk, gkB: gk, lineup: LINEUP, seed: i * 7919 + runde });
    if (!d1.ok || !d2.ok) continue;
    const g1 = d1.a - d1.b, g2 = d2.a - d2.b;
    const dF = {};
    for (const j of A) for (const [k, v] of Object.entries(F[j])) dF[k] = (dF[k] || 0) + v;
    for (const j of B) for (const [k, v] of Object.entries(F[j])) dF[k] = (dF[k] || 0) - v;
    for (const k in dF) if (Math.abs(dF[k]) < 1e-9) delete dF[k];
    out.write(JSON.stringify({ i, frei, d: (g1 - g2) / 2, dV: va - sum(B), dF }) + '\n');
  }
  out.end();
}

if (cmd === 'auswerten') {
  const runde = +process.argv[3];
  const W = JSON.parse(fs.readFileSync(path.join(D, `g2-r${runde}.json`), 'utf8')).w;
  const rows = fs.readdirSync(D).filter(f => f.startsWith(`k2${TAG}-r${runde}-`)).flatMap(f => fs.readFileSync(path.join(D, f), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)));
  const gleich = rows.filter(x => !x.frei), frei = rows.filter(x => x.frei);
  // Maßstab: Tore je Wertpunkt aus den freien Paaren
  const mx = frei.reduce((s, x) => s + x.dV, 0) / frei.length, my = frei.reduce((s, x) => s + x.d, 0) / frei.length;
  const gMess = frei.reduce((s, x) => s + (x.dV - mx) * (x.d - my), 0) / frei.reduce((s, x) => s + (x.dV - mx) ** 2, 0), g = G_FIX;
  // Gleich teure Paare: Wirkt ein Merkmal noch? d = Σ β_k ΔF_k (Ridge), β in Toren je Einheit
  const keys = [...new Set(rows.flatMap(x => Object.keys(x.dF)))].sort(), K = keys.length, idx = Object.fromEntries(keys.map((k, i) => [k, i]));
  const XtX = Array.from({ length: K }, () => new Float64Array(K)), Xty = new Float64Array(K);
  for (const x of rows) {
    const e = Object.entries(x.dF).map(([k, v]) => [idx[k], v]);
    // freie Paare: Wert-Teil herausrechnen, damit alle Paare dieselbe Frage beantworten (Restwirkung je Merkmal)
    const y = x.d - g * x.dV;
    for (const [a, va] of e) { Xty[a] += va * y; for (const [b, vb] of e) XtX[a][b] += va * vb; }
  }
  const lam = 0.002 * rows.length;
  for (let a = 0; a < K; a++) XtX[a][a] += lam;
  const beta = solve(XtX, Xty);
  const varY = rows.reduce((s, x) => s + (x.d - g * x.dV) ** 2, 0) / rows.length;
  const se = keys.map((k, a) => Math.sqrt(varY / XtX[a][a]));
  // Neue Gewichte (Wertpunkte): w + β/g, gedämpft; Nebenbedingungen
  const ETA = 0.7, Wn = { ...W };
  for (let a = 0; a < K; a++) { const k = keys[a]; const alt = k in W ? W[k] : M.prior(k); let neu = alt + ETA * beta[a] / g; if (nieNegativ(k)) neu = Math.max(0, neu); Wn[k] = +neu.toFixed(3); }
  if (!TAG) fs.writeFileSync(path.join(D, `g2-r${runde + 1}.json`), JSON.stringify({ runde: runde + 1, g, gMess, paare: rows.length, w: Wn }, null, 1));
  // Bericht
  const sdG = Math.sqrt(gleich.reduce((s, x) => s + x.d * x.d, 0) / gleich.length);
  console.log(`Runde ${runde}: ${rows.length} Paare (${gleich.length} gleich teuer, ${frei.length} frei). Maßstab fest ${g.toFixed(5)} Tore je Wertpunkt (gemessen ${gMess.toFixed(5)}; Abweichung heißt: Gewichte insgesamt zu groß/klein, wird über die Merkmale korrigiert).`);
  console.log(`Gleich teure Paare: mittlere Tordifferenz ${(gleich.reduce((s, x) => s + x.d, 0) / gleich.length).toFixed(3)}, Streuung ${sdG.toFixed(2)}`);
  const z = keys.map((k, a) => ({ k, b: beta[a], z: beta[a] / se[a], dw: ETA * beta[a] / g, alt: k in W ? W[k] : M.prior(k) })).sort((x, y) => Math.abs(y.z) - Math.abs(x.z));
  // Genauigkeit: Wie stark unterscheiden sich gleich teure Mannschaften noch (Modell-Schätzung), relativ zum Mannschaftswert?
  const pred = gleich.map(x => Object.entries(x.dF).reduce((s, [k, v]) => s + v * beta[idx[k]], 0));
  const sdRest = Math.sqrt(pred.reduce((s, p) => s + p * p, 0) / pred.length) / Math.SQRT2;
  console.log(`Restliche Fehlbewertung je Mannschaft: ${sdRest.toFixed(3)} Tore (≈ ${(sdRest / g).toFixed(1)} Wertpunkte)`);
  console.log(`Merkmale mit |z| > 2: ${z.filter(x => Math.abs(x.z) > 2).length} von ${K}`);
  console.log('Merkmal                                   alt     Änderung   z');
  for (const x of z.slice(0, 25)) console.log(`${x.k.padEnd(40)} ${x.alt.toFixed(2).padStart(6)} ${(x.dw >= 0 ? '+' : '') + x.dw.toFixed(2).padStart(7)}  ${x.z.toFixed(1).padStart(5)}`);
}

function solve(A, b) {
  const n = b.length, M2 = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M2[r][c]) > Math.abs(M2[p][c])) p = r;
    [M2[c], M2[p]] = [M2[p], M2[c]];
    for (let r = c + 1; r < n; r++) { const f = M2[r][c] / M2[c][c]; if (!f) continue; for (let k = c; k <= n; k++) M2[r][k] -= f * M2[c][k]; }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) { let s = M2[r][n]; for (let k = r + 1; k < n; k++) s -= M2[r][k] * x[k]; x[r] = s / M2[r][r]; }
  return x;
}
