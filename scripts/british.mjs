// The British spellings that never ship (owner 2026-11-27: American English on every website).
// scripts/verify-spelling.mjs reads the site with this list. Each entry is a whole-word pattern.
// Left out on purpose: "cancelled" and "travelled" (fine in American English too), "analyses"
// (the American plural of analysis), "towards", "dialogue".

// verbs that end -ize in American English (and their -ization nouns)
const IZE = ['apologi', 'authori', 'capitali', 'categori', 'centrali', 'characteri', 'civili', 'computeri', 'criticali', 'critici', 'customi', 'digiti', 'dramati', 'economi', 'emphasi', 'energi', 'equali', 'familiari', 'finali', 'formali', 'generali', 'harmoni', 'hospitali', 'initiali', 'itemi', 'jeopardi', 'legali', 'locali', 'materiali', 'maximi', 'memoriali', 'memori', 'minimi', 'mobili', 'moderni', 'moneti', 'nationali', 'neutrali', 'normali', 'optimi', 'organi', 'penali', 'personali', 'polari', 'populari', 'prioriti', 'privati', 'publici', 'randomi', 'rationali', 'reali', 'recogni', 'revitali', 'saniti', 'scrutini', 'seriali', 'sociali', 'speciali', 'stabili', 'standardi', 'summari', 'symboli', 'sympathi', 'synchroni', 'tokeni', 'utili', 'verbali', 'visuali', 'vocali']

export const BRITISH = [
  // -our
  '\\w*colour\\w*', '\\w*favour\\w*', '\\w*behaviour\\w*', '\\w*neighbour\\w*', '\\w*flavour\\w*', '(?:dis)?honour\\w*', 'harbour\\w*', 'humour\\w*', 'labour\\w*', 'rumour\\w*', 'savour\\w*', 'tumour\\w*', 'vapour\\w*', 'odour\\w*', 'parlour\\w*', 'armour\\w*', 'endeavour\\w*',
  // -ise / -yse
  `(?:dis|un|re|pre|over)?(?:${IZE.join('|')})s(?:e|ed|es|er|ers|ing|ation|ations|ational)`,
  'analys(?:e|ed|ing|er|ers)', 'paralys(?:e|ed|ing)',
  // -re
  'centre[ds]?', 'centring', 'centrepieces?', 'epicentres?', 'theatres?', '(?:kilo|centi|milli)?metres?', 'litres?', 'fibres?', 'calibre', 'sombre',
  // -ce / -se
  '(?:un)?licen[c](?:e|es|ed|ing)', 'defences?', 'offences?', 'pretences?', 'practis(?:e|ed|es|ing)',
  // doubled and single l
  '(?:re|un)?labell(?:ed|ing)', 'modell(?:ed|ing|er|ers)', 'signall(?:ed|ing)', 'levell(?:ed|ing)', 'fuell(?:ed|ing)', 'totall(?:ed|ing)', 'diall(?:ed|ing|er|ers)', 'counsell(?:or|ors|ed|ing)', 'marvellous', 'woollen', 'jewellery',
  'enrol', 'enrols', 'enrolments?', 'fulfil', 'fulfils', 'fulfilments?', 'instalments?', 'skilful\\w*', 'wilful\\w*',
  // the rest
  'greys?', 'greyed', 'greyer', 'greyish', 'greyscale', 'catalogue[ds]?', 'cataloguing', 'programmes?', 'judgements?', 'judgemental', 'acknowledgements?', 'artefacts?', 'orientated',
  'cheques?', 'tyres?', 'kerbs?', 'aluminium', 'pyjamas', 'storeys?', 'cos(?:y|ier|iest)', 'mould(?:s|y|ed|ing)?', 'draughts?', 'sceptic(?:s|al|ism)?', 'ageing', 'whilst', 'amongst', 'learnt', 'spelt',
  'enquir(?:e|es|ed|ing|y|ies)', 'per cent', 'postcodes?', 'specialit(?:y|ies)', 'manoeuvr\\w*', 'paediatric\\w*',
]
const RE = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${BRITISH.join('|')})(?![\\p{L}\\p{N}_])`, 'giu')
// words that are also good Spanish, passed on Spanish pages
const SPANISH_TOO = /^(cheques?)$/i

// every British word in a text, with a little of what stands around it
export function britishIn(text, es = false) {
  const t = String(text).replace(/https?:\/\/[^\s"'<>)]+/g, ' ')
  return [...t.matchAll(RE)].filter((m) => !(es && SPANISH_TOO.test(m[0])))
    .map((m) => ({ word: m[0], at: m.index, near: t.slice(Math.max(0, m.index - 45), m.index + m[0].length + 45).replace(/\s+/g, ' ').trim() }))
}
