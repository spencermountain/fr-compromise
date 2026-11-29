// the last look at 'avoir' and 'être' - is each one a helper, or the verb itself?
// - 'elle [est] née', 'elle [a] mangé', 'elle a [été] vue' are auxiliaries
// - 'il [a] vingt ans', 'tu [as] raison' are the verb 'to have'

const endsClause = /[,;:.!?]/
const avoirNow = new Set(['ai', 'as', 'a', 'avons', 'avez', 'ont'])
// the subject of an inverted verb - 'a-t-il mangé', 'est-elle partie'
const inverted = new Set(['t', 'je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles'])

// participles of the verbs that take 'être', which are nouns or adjectives too - 'la partie', 'un mort', 'la sortie'
const takesEtre = /^(parti|sorti|entré|arrivé|venu|allé|mort|né|tombé|monté|descendu|rentré|revenu|retourné|devenu|resté|passé)(e|s|es)?$/

const wordOf = term => term.implicit || term.normal

// step over adverbs, and an inverted subject, to the word this verb may be helping
const nextWord = function (terms, i) {
  for (let k = i + 1; k < terms.length; k += 1) {
    if (endsClause.test(terms[k - 1].post)) {
      return null
    }
    const term = terms[k]
    if (term.tags.has('Adverb') || term.tags.has('Negative') || (term.tags.has('Pronoun') && inverted.has(wordOf(term)))) {
      continue
    }
    if (inverted.has(wordOf(term)) && wordOf(term) === 't') {
      continue
    }
    return term
  }
  return null
}

const verbPhrase = function (view) {
  const world = view.world
  const { setTag, unTag } = world.methods.one
  const tagSet = world.model.one.tagSet
  const participles = world.model.two.participles || {}
  const isParticiple = str => Object.prototype.hasOwnProperty.call(participles, str)

  view.docs.forEach(terms => {
    terms.forEach((term, i) => {
      const str = wordOf(term)
      const next = nextWord(terms, i)

      // 'a [été] construite' - the passive's participle, which may look like a noun or an adjective
      if (str === 'été' && term.tags.has('Copula') && next && !next.tags.has('Verb') && isParticiple(wordOf(next))) {
        const before = terms[i - 1]
        if (before && before.tags.has('Verb') && !endsClause.test(before.post)) {
          ;['Noun', 'Adjective'].forEach(old => unTag([next], old, tagSet))
          setTag([next], ['Verb', 'PastParticiple'], world, false, 'été-participle')
        }
      }

      // 'elle est [partie]', 'elle n'est pas [partie]' - a verb of motion that is also a noun or an adjective
      const isOther = next && (next.tags.has('Noun') || next.tags.has('Adjective')) && !next.tags.has('Verb')
      if (term.tags.has('Copula') && str !== 'été' && isOther && takesEtre.test(wordOf(next))) {
        ;['Noun', 'Adjective'].forEach(old => unTag([next], old, tagSet))
        setTag([next], ['Verb', 'PastParticiple'], world, false, 'être-motion-participle')
      }

      // 'elle [est] née', 'il s'[est] levé', 'a [été] vue' - 'être' before a participle is a helper
      if (term.tags.has('Copula') && next && next.tags.has('PastParticiple')) {
        setTag([term], 'Auxiliary', world, false, 'être-participle')
        return
      }

      // 'il [a] vingt ans' - with no participle to help, 'avoir' is the verb
      // (a lone 'ont' stays as the lexicon has it)
      if (term.tags.has('Auxiliary') && avoirNow.has(str) && next && !next.tags.has('PastParticiple')) {
        unTag([term], 'Auxiliary', tagSet)
        setTag([term], ['Verb', 'PresentTense'], world, false, 'avoir-main-verb')
      }
    })
  })
}

export default verbPhrase
