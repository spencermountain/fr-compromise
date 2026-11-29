// determiners and verbs that give-away the number
const pluralDets = new Set(['les', 'des', 'ces', 'quelques', 'plusieurs', 'mes', 'tes', 'ses', 'nos', 'vos', 'leurs', 'deux', 'trois'])
const pluralVerbs = new Set(['sont', 'étaient', 'seront', 'seraient', 'sommes', 'êtes', 'étions', 'étiez', 'serons', 'serez'])
const wordOf = term => term.implicit || term.normal || term.text || ''

// 'gros' and 'français' look the same in the plural - so look around for a plural
const hasPluralNear = function (terms, i) {
  // 'des gros chiens', 'les chiens sont très gros'
  for (let n = i - 1; n >= 0 && n >= i - 3; n -= 1) {
    const str = wordOf(terms[n])
    if (pluralDets.has(str) || pluralVerbs.has(str) || terms[n].tags.has('PluralNoun')) {
      return true
    }
    if (/[,;:.!?]/.test(terms[n].post)) {
      break
    }
  }
  // 'de gros chiens'
  const after = terms[i + 1]
  if (after && !/[,;:.!?]/.test(terms[i].post) && (after.tags.has('PluralNoun') || (after.tags.has('Noun') && /[sx]$/.test(wordOf(after)) && !after.tags.has('Singular')))) {
    return true
  }
  return false
}

// guess a plural/singular tag each Adjective
const adjPlurals = function (terms, i, world) {
  const setTag = world.methods.one.setTag
  const term = terms[i]
  const tags = term.tags
  const str = wordOf(term)
  if (tags.has('Adjective')) {
    // 'un gros chien' - a masculine form that ends in -s or -x, already
    const same = world.model.two.adjSame
    if (same && same.hasOwnProperty(str)) {
      if (hasPluralNear(terms, i)) {
        return setTag([term], 'PluralAdjective', world, false, '3-plural-adj-near')
      }
      return null
    }
    if (str.endsWith('s') || str.endsWith('aux')) {
      return setTag([term], 'PluralAdjective', world, false, '3-plural-adj')
    }
  }
  return null
}
export default adjPlurals
