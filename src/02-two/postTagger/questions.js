// the lexicon tags 'qui', 'que', 'où' and 'quand' as #QuestionWord,
// but they are relatives and conjunctions too - decide by their context

const wordOf = term => term.machine || term.implicit || term.normal

const isQuestion = terms => /\?/.test(terms[terms.length - 1].post)

// 'qui' in 'à qui', 'où' in 'd'où' - a question-word can follow a leading preposition
const startsClause = function (terms, i) {
  if (i === 0) {
    return true
  }
  const before = terms[i - 1]
  // 'bonjour, qui est là ?'
  if (/[,;:]/.test(before.post) || before.tags.has('Expression')) {
    return true
  }
  return before.tags.has('Preposition') && (i === 1 || /[,;:]/.test(terms[i - 2].post))
}

const retag = function (term, tag, world, reason) {
  const { setTag, unTag } = world.methods.one
  unTag([term], 'QuestionWord', world.model.one.tagSet)
  setTag([term], tag, world, false, reason)
}

const questions = function (doc) {
  const world = doc.world
  doc.docs.forEach(terms => {
    const asks = isQuestion(terms)
    terms.forEach((term, i) => {
      if (!term.tags.has('QuestionWord')) {
        return
      }
      const str = wordOf(term)
      const before = terms[i - 1]
      const isLast = i === terms.length - 1
      if (str === 'que' || str === 'qu') {
        // 'que fais-tu ?'
        if (asks && startsClause(terms, i)) {
          return
        }
        // 'le livre que tu lis'
        if (before && before.tags.has('Noun') && !before.tags.has('Pronoun') && before.normal !== 'parce') {
          retag(term, 'Pronoun', world, 'relative-que')
          return
        }
        // 'je pense que oui', 'plus grande que moi', 'parce que'
        retag(term, 'Conjunction', world, 'que-conjunction')
        return
      }
      if (str === 'quand') {
        // 'quand partez-vous ?', 'tu pars quand ?'
        if (asks && (startsClause(terms, i) || isLast)) {
          return
        }
        // 'je viendrai quand tu veux'
        retag(term, 'Conjunction', world, 'quand-conjunction')
        return
      }
      if (str === 'qui' || str === 'où') {
        // 'l'homme qui parle', 'la ville où je vis', 'celui qui'
        if (before && before.tags.has('Noun') && !startsClause(terms, i)) {
          retag(term, 'Pronoun', world, 'relative-' + str)
        }
      }
    })
  })
}
export default questions
