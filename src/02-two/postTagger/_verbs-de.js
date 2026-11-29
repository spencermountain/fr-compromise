// verbs whose complement takes 'de' - so the 'du' or 'des' after them is 'de + le',
// and not the partitive article: 'il vient du Canada', but 'il boit du thé'

// 'elle joue du piano', 'il parle des enfants'
const always = [
  'venir', 'revenir', 'provenir', 'parvenir',
  'parler', 'reparler', 'discuter', 'rêver', 'douter', 'rire', 'souffrir', 'jouir',
  'sortir', 'ressortir', 'arriver', 'partir', 'repartir', 'rentrer', 'descendre', 'tomber',
  'dépendre', 'profiter', 'bénéficier', 'disposer', 'hériter', 'jouer', 'témoigner',
  'résulter', 'découler', 'émaner', 'dater', 'raffoler', 'triompher', 'abuser',
]
// only with a reflexive pronoun - 'il se sert du couteau', but 'il sert du café'
const reflexive = [
  'servir', 'occuper', 'souvenir', 'approcher', 'rapprocher', 'éloigner', 'moquer', 'méfier',
  'apercevoir', 'débarrasser', 'inspirer', 'échapper', 'passer', 'charger', 'tromper', 'agir',
  'plaindre', 'réjouir', 'soucier', 'priver', 'séparer', 'détacher', 'emparer', 'évader',
]

// every form of these verbs, as { viens: true, venait: true }
const allForms = function (list, transform) {
  const out = {}
  list.forEach(inf => {
    out[inf] = true
    const tenses = [transform.toPresentTense(inf), transform.toImperfect(inf), transform.toFutureTense(inf), transform.toConditional(inf)]
    tenses.forEach(forms => {
      Object.values(forms || {}).forEach(str => {
        if (str) {
          out[str] = true
        }
      })
    })
    const prt = transform.toPastParticiple(inf)
    if (prt) {
      ;[prt, prt + 'e', prt + 's', prt + 'es'].forEach(str => (out[str] = true))
    }
  })
  return out
}

let cache = null
const verbsDe = function (transform) {
  cache = cache || { always: allForms(always, transform), reflexive: allForms(reflexive, transform) }
  return cache
}
export default verbsDe
