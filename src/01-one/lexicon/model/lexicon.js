import lexData from './_data.js'
import { unpack } from 'efrt'
import transform from '../methods/index.js'
import misc from './misc.js'
import { properNouns } from 'compromise/shared'

const tagMap = {
  first: 'FirstPerson',
  second: 'SecondPerson',
  third: 'ThirdPerson',
  firstPlural: 'FirstPersonPlural',
  secondPlural: 'SecondPersonPlural',
  thirdPlural: 'ThirdPersonPlural',
}

const words = {}
// every reading of a word, even when another tag wins it in the lexicon -
// 'porte' is a noun, but also 'il porte'. the postTagger chooses by context.
// present-tense verb-forms, as { porte: ['FirstPerson', 'ThirdPerson'] }
const verbForms = {}
// adjective-forms, as { vieille: 'FemaleAdjective' }
const adjForms = {}
// masculine adjectives that are their own plural - 'un gros chien', 'des gros chiens'
const adjSame = {}
// forms of an adjective that another list wins - 'fin', 'fines', 'juste', 'brève'
const adjToo = {}
// every infinitive, even one that a noun wins in the lexicon - 'le déjeuner', 'ils peuvent déjeuner'
const infinitives = {}
// every past-participle, in each gender and number - 'envoyé', 'invités', 'prises'
const participles = {}
// words that only a conjugation gave us - 'tu élèves', 'tu portes' - a noun's plural wins over these
const conjugated = {}
Object.keys(lexData).forEach(tag => {
  const wordsObj = unpack(lexData[tag])
  Object.keys(wordsObj).forEach(w => {
    // an adjective that another list wins - 'la fin', but 'des tranches fines'
    if (tag === 'AdjectiveToo') {
      const res = transform.adjective.conjugate(w)
      adjForms[w] = 'MaleAdjective'
      adjForms[res.plural] = adjForms[res.plural] || 'MaleAdjective'
      adjForms[res.female] = adjForms[res.female] || 'FemaleAdjective'
      adjForms[res.femalePlural] = adjForms[res.femalePlural] || 'FemaleAdjective'
      ;[w, res.plural, res.female, res.femalePlural].forEach(str => {
        adjToo[str] = true
      })
      return
    }
    words[w] = tag

    // expand
    if (tag === 'MaleAdjective') {
      const res = transform.adjective.conjugate(w)
      adjForms[w] = 'MaleAdjective'
      if (res.plural === w) {
        adjSame[w] = true
      }
      adjForms[res.plural] = adjForms[res.plural] || 'MaleAdjective'
      adjForms[res.female] = adjForms[res.female] || 'FemaleAdjective'
      adjForms[res.femalePlural] = adjForms[res.femalePlural] || 'FemaleAdjective'
      words[res.female] = words[res.female] || 'FemaleAdjective'
      words[res.plural] = words[res.plural] || 'MaleAdjective'
      words[res.femalePlural] = words[res.femalePlural] || 'FemaleAdjective'
    }
    if (tag === 'Cardinal') {
      words[w] = ['TextValue', 'Cardinal']
    }
    if (tag === 'Noun' || tag === 'MaleNoun' || tag === 'FemaleNoun') {
      words[w] = [tag, 'Singular']
      const plur = transform.noun.toPlural(w)
      if (!words[plur] || conjugated[plur]) {
        words[plur] = ['Noun', 'PluralNoun']
        delete conjugated[plur]
      }
    }
    if (tag === 'Ordinal') {
      words[w] = ['TextValue', 'Ordinal']
      const norm = w.replace(/è/, 'e')
      words[norm] = words[norm] || ['TextValue', 'Ordinal']
    }
    if (tag === 'MaleNoun') {
      const p = transform.noun.toPlural(w)
      words[p] = words[p] || 'PluralNoun'
    }
    if (tag === 'Infinitive') {
      infinitives[w] = true
      // do future-tense
      let res = transform.verb.toFutureTense(w)
      Object.keys(res).forEach(k => {
        if (!words[res[k]]) {
          words[res[k]] = words[res[k]] || [tagMap[k], 'FutureTense']
        }
      })
      // do present-tense
      res = transform.verb.toPresentTense(w)
      Object.keys(res).forEach(k => {
        if (res[k]) {
          verbForms[res[k]] = verbForms[res[k]] || []
          verbForms[res[k]].push(tagMap[k])
        }
        if (!words[res[k]]) {
          words[res[k]] = words[res[k]] || [tagMap[k], 'PresentTense']
          conjugated[res[k]] = true
        }
      })
      // do conditional mood
      res = transform.verb.toConditional(w)
      Object.keys(res).forEach(k => {
        if (!words[res[k]]) {
          words[res[k]] = [tagMap[k], 'ConditionalVerb']
        }
      })
      // do imperfect mood
      res = transform.verb.toImperfect(w)
      Object.keys(res).forEach(k => {
        if (!words[res[k]]) {
          words[res[k]] = [tagMap[k], 'Imperfect']
        }
      })
      // past-participle
      const out = transform.verb.toPastParticiple(w)
      words[out] = words[out] || 'PastParticiple'
      if (out) {
        // 'pris' is its own plural, and 'prise' has no second 'e'
        const fem = out + 'e'
        ;[out, fem, /s$/.test(out) ? out : out + 's', fem + 's'].forEach(str => {
          participles[str] = true
        })
      }
    }
  })
})

const lexicon = Object.assign({}, words, misc)
// hand-set adjectives have forms, too
Object.keys(misc).forEach(w => {
  const tag = [misc[w]].flat().find(str => str === 'MaleAdjective' || str === 'FemaleAdjective')
  if (tag) {
    adjForms[w] = tag
  }
})
// console.log(Object.keys(lexicon).length.toLocaleString(), 'words')
// console.log(lexicon['ralentir'])
// names of people and places, shared by every language - our own words win
Object.keys(properNouns).forEach(tag => {
  Object.keys(unpack(properNouns[tag])).forEach(w => {
    lexicon[w] = lexicon[w] || tag
  })
})

export { verbForms, adjForms, adjSame, adjToo, infinitives, participles }
export default lexicon