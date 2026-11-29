import methods from './methods/index.js'
import words, { verbForms, adjForms, adjSame, adjToo, infinitives, participles } from './model/lexicon.js'
import root from './compute/root.js'

export default {
  methods: {
    two: {
      transform: methods
    }
  },
  words,
  model: {
    two: {
      // the other readings of a word, for the postTagger
      verbForms,
      adjForms,
      // masculine adjectives that do not change in the plural - 'gros', 'français', 'heureux'
      adjSame,
      // forms of an adjective that a noun or adverb wins in the lexicon - 'fines', 'juste', 'brève'
      adjToo,
      // every infinitive and past-participle, whatever tag won them in the lexicon
      infinitives,
      participles,
    }
  },
  compute: {
    root: root
  }
}