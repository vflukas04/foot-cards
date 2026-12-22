// Merkmale für Bewertung 2, Lauf 3 (20.12.2026). Wie merkmale.js, mit zwei Trennungen:
// 1. Token je Farbe getrennt nach Standardaktion (S) und Einsatzaktion (E). Einen Token bekommt man nur, wenn man genau
//    diese Aktion spielt; an einer selten gespielten Einsatzaktion ist er weniger wert (Lauf 2: Köhlers Gelb vorne).
// 2. Zusammenspiel Schuss- bzw. Tempowert × Optionen getrennt nach Standard- und Einsatzaktion.
const M = require('../merkmale');
// Lauf 4 (20.12.): nur Sprint hängt am eigenen Tempo. Beim Steilpass entscheidet das Tempo der nächsten Karten,
// nicht das des Passgebers (Hinweis Lukas). Die Merkmalsnamen bleiben, damit alte Gewichte lesbar sind.
const SHOT = new Set(['Schuss']), SPEED = new Set(['Sprint']);
// Lauf 5 (20.12. nachts, Hinweis Lukas): Assist zählt nur, wenn danach ein Mitspieler schießt oder köpft.
// Gekoppelt wird der Assist deshalb an Vorlage (Direktschuss), Flanke (Kopfballduell) und das Halten des Balls in ZO
// (Dribbling, Sprint, Ball sichern, „--“: die nächste Karte schießt aus ZO mit Assist). Siehe engine.js startShot/headerDuel.
const ZUARBEIT = { 'Vorlage': 'Vorlage', 'Flanke': 'Flanke' };
const HALTEN_ZO = new Set(['Dribbling', 'Sprint', 'Ball sichern', '--']);
function optTok(list, per, rowTok, i) { if (Array.isArray(per)) return per[i] || ''; if (!rowTok) return ''; return i === list.length - 1 ? rowTok : ''; }
const SE = i => (i === 0 ? 'S' : 'E');
function features(c) {
  const f = {};
  const add = (k, v = 1) => { f[k] = (f[k] || 0) + v; };
  const nShot = [0, 0], nSpeed = [0, 0], nAs = { Vorlage: [0, 0], Flanke: [0, 0], 'ZO-Halten': [0, 0] }, nGelb = [0, 0];
  let nReg = 0, nErs = 0, nEin = 0, nVgr = 0;
  const nShotZ = {};
  const RE = a => a === '-- und Regeneriert' || a === '-- und erschöpft';
  const zaehle = (a, i) => { if (a === '-- und Regeneriert') nReg++; else if (a === '-- und erschöpft') nErs++; else if (i === 1 && a !== '--') nEin++; };
  for (const [z, r] of Object.entries(c.z)) {
    const k = M.CLS[z];
    r.a.forEach(([a, g], i) => {
      zaehle(a, i); if (a === 'Vorlage' && g) nVgr++;
      if (a !== '--' && !RE(a)) add(`A|${k}|${i}|${a}`);
      if (g) add(`grün|${i}`);
      if (SHOT.has(a)) { nShot[i ? 1 : 0]++; (nShotZ[k] = nShotZ[k] || [0, 0])[i ? 1 : 0]++; } if (SPEED.has(a)) nSpeed[i ? 1 : 0]++;
      if (ZUARBEIT[a]) nAs[ZUARBEIT[a]][i ? 1 : 0]++; else if (z === 'ZO' && HALTEN_ZO.has(a)) nAs['ZO-Halten'][i ? 1 : 0]++;
      for (const t of optTok(r.a, r.ato, r.at, i)) add(`Token|${t}|${SE(i)}`);
    });
    r.d.forEach((a, i) => {
      zaehle(a, i);
      if (a !== '--' && !RE(a)) add(`D|${k}|${i}|${a}`);
      if (a === 'Gelb') nGelb[i ? 1 : 0]++;
      for (const t of optTok(r.d, r.dto, r.dt, i)) add(`Token|${t}|${SE(i)}`);
    });
  }
  for (const s of ['tempo', 'praesenz', 'assist', 'kopf', 'schuss']) add(`Wert|${s}`, c[s]);
  // Lauf 8 (Direkttests 21.12.): Der Schusswert wirkt je Zone verschieden stark (ZO flach: 1,6 WP je Punkt, bei Schusswert 0
  // ist eine Schuss-Option in ZO noch ≈ 14 WP wert; aus ZM als Distanzschuss deutlich steiler). Deshalb je Zonenklasse.
  for (const z of ['ZO', 'ZM', 'OA']) { const n = nShotZ[z] || [0, 0]; add(`Zusammenspiel|schuss×Schuss-${z}-Optionen`, c.schuss * n[0]); add(`Zusammenspiel|schuss×Schuss-${z}-Einsatz`, c.schuss * n[1]); }
  // Lauf 7 (Direkttest 21.12.): Schusswert wirkt nicht linear – von 2 auf 5 bringt mehr als von 5 auf 8. Zweite Steigung über 5.
  // Lauf 10 (22.12.): Schusswert als Kurve je Zone – die Steigung darf sich bei Schusswert 3 und 6 ändern (Konsistenztest mit den
  // Druckkarten und Direkttests: Distanz- und Außenschüsse mit niedrigem Wert bringen kaum etwas, mit hohem Wert viel).
  for (const z of ['ZO', 'ZM', 'OA']) { const n = nShotZ[z] || [0, 0], m = n[0] + n[1]; add(`Zusammenspiel|schuss-über-3×Schuss-${z}`, Math.max(0, c.schuss - 3) * m); add(`Zusammenspiel|schuss-über-6×Schuss-${z}`, Math.max(0, c.schuss - 6) * m); }
  add('Zusammenspiel|tempo×Tempo-Optionen', c.tempo * nSpeed[0]);
  add('Zusammenspiel|tempo×Tempo-Einsatz', c.tempo * nSpeed[1]);
  for (const [g, n] of Object.entries(nAs)) { add(`Zusammenspiel|assist×${g}-Optionen`, c.assist * n[0]); add(`Zusammenspiel|assist×${g}-Einsatz`, c.assist * n[1]); }
  // Lauf 7 (Hinweis Lukas, Direkttest 21.12.): grüne Vorlage kommt fast immer an, Assist zählt dort mehr
  add('Zusammenspiel|assist×Vorlage-grün', c.assist * nVgr);
  // Lauf 6 (21.12., Hinweis Simon): Gelb-Rot-Gefahr wächst mit der Zahl der Gelb-Optionen auf derselben Karte (Paare).
  add('Zusammenspiel|Gelb-Paare-Standard', nGelb[0] * (nGelb[0] - 1) / 2);
  add('Zusammenspiel|Gelb-Paare-Einsatz', nGelb[1] * nGelb[0] + nGelb[1] * (nGelb[1] - 1) / 2);
  // Lauf 7 (21.12., Hinweis Lukas): „-- und Regeneriert“ / „-- und erschöpft“ wirken nur über die Einsatzoptionen derselben Karte
  // (Direkttest: ohne Einsatzoptionen exakt 0; Wert ≈ 0,57 WP × √(Anzahl) × Einsatzoptionen). Eigene Merkmale je Zone entfallen.
  add('Zusammenspiel|Regeneriert×Einsatz', Math.sqrt(nReg) * nEin);
  add('Zusammenspiel|erschöpft×Einsatz', Math.sqrt(nErs) * nEin);
  return f;
}
// Startwerte für neue Merkmale: Token an Einsatzaktionen halb so viel wie an Standardaktionen, Zusammenspiel Einsatz halb so viel
function prior(name) {
  const p = name.split('|');
  if (p[0] === 'Token' && p.length === 3) return M.prior(`Token|${p[1]}`) * (p[2] === 'E' ? 0.5 : 1);
  if (name === 'Zusammenspiel|schuss×Schuss-Einsatz') return 0.5 * M.prior('Zusammenspiel|schuss×Schuss-Optionen');
  if (name === 'Zusammenspiel|tempo×Tempo-Einsatz') return 0.5 * M.prior('Zusammenspiel|tempo×Tempo-Optionen');
  return M.prior(name);
}
// Gewichte aus Lauf 1/2 (alte Merkmalsnamen) auf die neuen Namen übertragen
function uebertrage(w) {
  const n = {};
  for (const [k, v] of Object.entries(w)) {
    const p = k.split('|');
    if (p[0] === 'Token' && p.length === 2) { n[`Token|${p[1]}|S`] = v; n[`Token|${p[1]}|E`] = +(0.5 * v).toFixed(3); }
    else if (k === 'Zusammenspiel|schuss×Schuss-Optionen') { n[k] = v; n['Zusammenspiel|schuss×Schuss-Einsatz'] = +(0.5 * v).toFixed(3); }
    else if (k === 'Zusammenspiel|tempo×Tempo-Optionen') { n[k] = v; n['Zusammenspiel|tempo×Tempo-Einsatz'] = +(0.5 * v).toFixed(3); }
    else n[k] = v;
  }
  return n;
}
module.exports = { CLS: M.CLS, features, prior, uebertrage, optTok };
