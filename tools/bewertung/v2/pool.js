// Hypothetische Spieler für die Neubewertung (Bewertung 2).
// Aufbau: je Positionstyp und Zone die Zeilen echter Karten (bereinigt nach erlaubt.js), so gewichtet,
// dass die Ziel-Häufigkeiten (ziel-haeufigkeiten.json) im Mittel getroffen werden. Danach wird jede erlaubte
// Kombination auf mindestens MIN Karten aufgefüllt. Spielerwerte von einer echten Karte desselben Typs, leicht verrauscht.
// node v2/pool.js [anzahl=20000] [pruef=4000] [seed=1]  → daten/pool2.json und Häufigkeitstabelle
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../..');
const CARDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'challengers/iteration-3/src/cards.json'), 'utf8'));
const POS = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/editor/positionen.json'), 'utf8'));
const ZIEL = JSON.parse(fs.readFileSync(path.join(__dirname, '../ziel-haeufigkeiten.json'), 'utf8'));
const E = require('./erlaubt');
const N = +(process.argv[2] || 20000), NP = +(process.argv[3] || 4000), SEED = +(process.argv[4] || 1), MIN = 150;
const ZONES = ['LO', 'ZO', 'RO', 'ZM', 'LD', 'ZD', 'RD'];
const CLS = { LO: 'OA', RO: 'OA', ZO: 'ZO', ZM: 'ZM', LD: 'DA', RD: 'DA', ZD: 'ZD' };
const MIRROR = { LO: 'RO', RO: 'LO', ZO: 'ZO', ZM: 'ZM', LD: 'RD', RD: 'LD', ZD: 'ZD' };
const TYP = { IV: 'IV', LV: 'AV', RV: 'AV', '6': '6', ZM: 'ZM', '10': '10', LF: 'FL', RF: 'FL', ST: 'ST' };
const RECHTS = new Set(['RV', 'RF']);
const GEW = [1, ZIEL.gewichtEinsatz];
const GRUPPE = { ...ZIEL.bereiche, alle: ZONES };
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(SEED);
const pick = arr => arr[Math.floor(R() * arr.length)];

// 1. Zeilen je Typ und Zone (kanonisch: Außenspieler links)
function clean(row, z) {
  const k = CLS[z];
  const a = []; for (const [x, g] of row.a) { const y = E.ersatz('A', x, k); if (!a.some(o => o[0] === y)) a.push([y, a.length === 0 && E.NUR_STANDARD.has(y) ? 0 : g]); }
  const d = []; for (const x of row.d) { const y = E.ersatz('D', x, k); if (!d.includes(y)) d.push(y); }
  if (a.length > 1 && E.NUR_STANDARD.has(a[1][0])) a.pop();
  if (d.length > 1 && E.NICHTS.includes(d[1])) d.pop();
  const out = { a, at: row.at || '', d, dt: row.dt || '' };
  if (row.ato) out.ato = row.ato; if (row.dto) out.dto = row.dto;
  return out;
}
const rows = {}, share = {}, realByTyp = {};
for (const p of CARDS.players) {
  const t = TYP[POS[p.id]]; if (!t) continue;
  share[t] = (share[t] || 0) + 1; (realByTyp[t] = realByTyp[t] || []).push(p);
  for (const z of ZONES) {
    const zc = RECHTS.has(POS[p.id]) ? MIRROR[z] : z;   // rechte Außen nach links spiegeln
    ((rows[t] = rows[t] || {})[zc] = rows[t][zc] || []).push({ r: clean(p.z[z], z), w: 1 });
  }
}
const TYPEN = Object.keys(share), NREAL = TYPEN.reduce((s, t) => s + share[t], 0);

// 2. Gewichte so anpassen, dass die Ziel-Häufigkeiten im Mittel getroffen werden
const zaehl = (r, seite, x) => (seite === 'A' ? r.a.map(o => o[0]) : r.d).reduce((s, y, i) => s + (y === x ? GEW[i] : 0), 0);
function erwartet(seite, x, gruppe) {
  let s = 0;
  for (const t of TYPEN) for (const z of GRUPPE[gruppe]) {
    const L = rows[t][z], W = L.reduce((a, o) => a + o.w, 0);
    s += share[t] / NREAL * L.reduce((a, o) => a + o.w * zaehl(o.r, seite, x), 0) / W;
  }
  return 100 * s / GRUPPE[gruppe].length;
}
const ziele = [];
for (const [seite, key] of [['A', 'angriff'], ['D', 'abwehr']])
  for (const [x, v] of Object.entries(ZIEL[key])) for (const [g, r] of Object.entries(v)) if (Array.isArray(r)) ziele.push({ seite, x, g, lo: r[0], hi: r[1], ziel: (r[0] + r[1]) / 2 });
for (let it = 0; it < 300; it++) for (const z of ziele) {
  const ist = erwartet(z.seite, z.x, z.g); if (ist <= 0) continue;
  const f = Math.pow(Math.max(0.05, z.ziel) / ist, 0.5);
  for (const t of TYPEN) for (const zz of GRUPPE[z.g]) for (const o of rows[t][zz]) if (zaehl(o.r, z.seite, z.x) > 0) o.w = Math.min(50, Math.max(0.02, o.w * f));
}

// 3. Karten bauen
function ziehe(L) { const W = L.reduce((a, o) => a + o.w, 0); let u = R() * W; for (const o of L) { u -= o.w; if (u <= 0) return o.r; } return L[L.length - 1].r; }
const typListe = TYPEN.flatMap(t => Array(share[t]).fill(t));
function karte(j) {
  const t = pick(typListe), rechts = (t === 'AV' || t === 'FL') && R() < 0.5;
  const c = { id: `H${j}`, name: `Hypothetisch ${j}`, typ: t, nr: 0, col: 'grau', z: {} };
  const vorbild = pick(realByTyp[t]);
  for (const s of ['tempo', 'praesenz', 'assist', 'kopf', 'schuss']) { let v = vorbild[s]; if (R() < 0.3) v += R() < 0.5 ? -1 : 1; c[s] = Math.max(0, Math.min(8, v)); }
  for (const z of ZONES) c.z[rechts ? MIRROR[z] : z] = JSON.parse(JSON.stringify(ziehe(rows[t][z])));
  return c;
}
const alle = Array.from({ length: N + NP }, (_, j) => karte(j));
const pool = alle.slice(0, N), pruef = alle.slice(N);

// 4. Abdeckung: jede erlaubte Kombination in mindestens MIN Karten des Pools
const key = (s, k, i, a) => `${s}|${k}|${i}|${a}`;
function zaehleKomb(liste) { const m = {}; for (const c of liste) for (const z of ZONES) { const r = c.z[z], k = CLS[z]; r.a.forEach(([a], i) => { m[key('A', k, i, a)] = (m[key('A', k, i, a)] || 0) + 1; }); r.d.forEach((a, i) => { m[key('D', k, i, a)] = (m[key('D', k, i, a)] || 0) + 1; }); } return m; }
let m = zaehleKomb(pool), aufgefuellt = 0;
for (let pass = 0; pass < 6; pass++, m = zaehleKomb(pool)) for (const kb of E.kombinationen()) {
  const kk = key(kb.seite, kb.klasse, kb.pos, kb.aktion);
  let fehl = MIN - (m[kk] || 0);
  const zs = ZONES.filter(z => CLS[z] === kb.klasse);
  for (let tries = 0; fehl > 0 && tries < 50 * MIN; tries++) {
    const c = pick(pool), z = pick(zs), r = c.z[z];
    if (kb.seite === 'A') {
      if (r.a.some(o => o[0] === kb.aktion)) continue;
      if (kb.pos === 0) r.a[0] = [kb.aktion, 0]; else if (r.a.length > 1) r.a[1] = [kb.aktion, 0]; else r.a.push([kb.aktion, 0]);
    } else {
      if (r.d.includes(kb.aktion)) continue;
      if (kb.pos === 0) r.d[0] = kb.aktion; else if (r.d.length > 1) r.d[1] = kb.aktion; else r.d.push(kb.aktion);
    }
    fehl--; aufgefuellt++;
  }
}
m = zaehleKomb(pool);

// 5. Prüfen und speichern
function haeufigkeit(liste, seite, x, g) {
  let s = 0; for (const c of liste) for (const z of GRUPPE[g]) s += zaehl(c.z[z], seite, x);
  return 100 * s / (liste.length * GRUPPE[g].length);
}
console.log(`Pool ${pool.length}, Prüfpool ${pruef.length}, Typen ${TYPEN.map(t => `${t} ${share[t]}`).join(', ')}; aufgefüllt: ${aufgefuellt} Einträge`);
console.log('Aktion            Bereich  Ziel      Pool  Prüfpool  echte Karten');
const echt = CARDS.players.map(p => ({ z: Object.fromEntries(ZONES.map(z => [z, clean(p.z[z], z)])) }));
for (const z of ziele) {
  const a = haeufigkeit(pool, z.seite, z.x, z.g), b = haeufigkeit(pruef, z.seite, z.x, z.g), e = haeufigkeit(echt, z.seite, z.x, z.g);
  const ok = a >= z.lo && a <= z.hi ? '' : '  ← außerhalb';
  console.log(`${z.x.padEnd(17)} ${z.g.padEnd(7)} ${(z.lo + '–' + z.hi).padEnd(8)} ${a.toFixed(1).padStart(5)} ${b.toFixed(1).padStart(8)} ${e.toFixed(1).padStart(12)}${ok}`);
}
const knapp = E.kombinationen().filter(kb => (m[key(kb.seite, kb.klasse, kb.pos, kb.aktion)] || 0) < MIN);
console.log(`Kombinationen unter ${MIN}: ${knapp.length}`); if (process.env.ZEIG) console.log(knapp.map(kb => `${kb.seite}|${kb.klasse}|${kb.pos}|${kb.aktion}: ${m[key(kb.seite, kb.klasse, kb.pos, kb.aktion)] || 0}`).join("\n"));
fs.mkdirSync(path.join(__dirname, '../daten'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '../daten/pool2.json'), JSON.stringify({ seed: SEED, stand: new Date().toISOString(), pool, pruef }));
