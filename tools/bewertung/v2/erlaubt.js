// Erlaubte Aktionen je Zonenklasse (Lesart der Beschlüsse vom 11.12.2026, siehe KONZEPT-NEUBEWERTUNG.md).
// Zonenklassen wie in merkmale.js: OA (außen offensiv), ZO, ZM, DA (außen defensiv), ZD.
// pos: 0 = Standardaktion (vor dem „/“), 1 = Einsatzaktion (hinter dem „/“).
const ALLE = ['OA', 'ZO', 'ZM', 'DA', 'ZD'];
const NICHTS = ['--', '-- und erschöpft', '-- und Regeneriert'];
const ANGRIFF = {
  'Querpass': ALLE, 'Dribbling': ALLE, 'Ball sichern': ALLE, 'Sprint': ALLE,
  'Rückpass': ['OA', 'ZO', 'ZM', 'DA'],
  'Steilpass': ['OA', 'ZM', 'DA', 'ZD'],
  'Flanke': ['OA', 'ZM'],
  'Schuss': ['OA', 'ZO', 'ZM'],
  'Vorlage': ['OA', 'ZO', 'ZM'],
  'Diagonalball': ['DA', 'ZD'],   // aus LD, ZD, RD (Klarstellung Lukas 20.12.)
  'Befreiungsschlag': ['ZM', 'DA', 'ZD'],
  'Kerze': ALLE,
  'Seitenwechsel': ['OA', 'DA'],              // nur auf Außenfeldern (19.12.)
  'Ballverlust': ALLE, 'Fehlpass': ALLE,      // nur als Standardaktion
  '--': ALLE, '-- und erschöpft': ALLE, '-- und Regeneriert': ALLE,
};
const ABWEHR = {
  'Tackling': ALLE, 'Passabfangen': ALLE, 'Gelb': ALLE, 'Ballgewinn': ALLE, 'Schuss blocken': ALLE,
  '--': ALLE, '-- und erschöpft': ALLE, '-- und Regeneriert': ALLE,
};
const NUR_STANDARD = new Set(['Ballverlust', 'Fehlpass', ...NICHTS]);
// Ersatz für Aktionen, die es nicht mehr gibt oder die in der Zone nicht mehr erlaubt sind
function ersatz(seite, aktion, klasse) {
  if (seite === 'D') { if (aktion === 'Block') return 'Schuss blocken'; return ABWEHR[aktion] ? aktion : '--'; }
  if (aktion === 'Slapstick' || aktion === 'Hoch und weit' || aktion === 'Hereingabe') return '--';
  const ok = ANGRIFF[aktion];
  if (ok && ok.includes(klasse)) return aktion;
  if (aktion === 'Flanke' || aktion === 'Diagonalball' || aktion === 'Rückpass' || aktion === 'Seitenwechsel') return 'Querpass';
  if (aktion === 'Kerze') return 'Befreiungsschlag';
  return ok ? 'Querpass' : '--';
}
// Alle erlaubten Kombinationen (für die Abdeckung im Pool)
function kombinationen() {
  const out = [];
  for (const [seite, liste] of [['A', ANGRIFF], ['D', ABWEHR]])
    for (const [a, kl] of Object.entries(liste)) for (const k of kl) for (const pos of [0, 1]) {
      if (a === '--') continue;                       // Nullniveau, kein Merkmal
      if (pos === 1 && NUR_STANDARD.has(a)) continue;
      out.push({ seite, aktion: a, klasse: k, pos });
    }
  return out;
}
module.exports = { ANGRIFF, ABWEHR, NUR_STANDARD, NICHTS, ersatz, kombinationen };
