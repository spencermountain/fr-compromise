import test from 'tape'
import nlp from '../../_lib.js'
import { compile } from '../../../src/02-two/leftRight/_lib.js'
const here = '[left-right] '
nlp.verbose(false)

// rules for one word - ./src/02-two/leftRight/by-word.js
test('by-word:', function (t) {
  const arr = [
    ['le 5 sept', '5 #Month'],
    ['sept 2019', '#Month #Year'],
    ['sept chats', '#Value chats'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

test('by-word, more:', function (t) {
  const arr = [
    ['le son est fort', 'le #Noun est'],
    ['le pas est lent', 'le #Noun est'],
    ['il ne vient pas', 'vient #Adverb'],
    ['le car est parti', 'le #Noun est'],
    ['car il pleut', '^#Conjunction'],
    ['un vers de Hugo', 'un #Noun de'],
    ['vers la maison', '^#Preposition'],
    ['le bien et le mal', 'le #Noun et'],
    ['il va bien', 'va #Adverb'],
    ['je leur parle', 'je #Pronoun parle'],
    ['leur maison est belle', '^#Possessive'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

// each of these fails without its rule
test('proven rules:', function (t) {
  const arr = [
    ['tout à fait', '^#Adverb à'],
    ['tout de suite', '^#Adverb de'],
    ['il a tout mangé', 'a #Adverb'],
    ['à peine arrivé', 'à #Adverb'],
    ['tout droit', 'tout #Adverb'],
    ['tant pis pour lui', 'tant #Adverb'],
    ['nulle part', 'nulle #Noun'],
    ['la peine de mort', 'de #Noun'],
    ['le droit de vote', 'le #Noun'],
    ['il part demain', 'il #Verb'],
    ['il est mort hier', 'est #PastParticiple'],
    ['la peine de mort', 'la #Noun de'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

// rules for a tag - ./src/02-two/leftRight/by-tag.js
test('by-tag:', function (t) {
  const arr = [
    ['il a mange', 'a #PastTense'],
    ['il mange', 'il #PresentTense'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

test('a broken rule throws:', function (t) {
  const rule = compile({ 'foo|bar': ['^le _ (b|#Noun)$ -> #Adverb | !#Adjective'] }).bar[0]
  t.deepEqual(rule.actions, [{ tag: 'Adverb' }, { unTag: 'Adjective' }], here + 'actions')
  t.equal(rule.start, 1, here + 'start')
  t.equal(rule.end, 1, here + 'end')
  t.throws(() => compile({ foo: ['a _ #Adverb'] }), here + 'no arrow')
  t.throws(() => compile({ foo: ['a b _ -> #Adverb'] }), here + 'two words before')
  t.throws(() => compile({ foo: ['a -> #Adverb'] }), here + 'no target')
  t.throws(() => compile({ foo: ['a _ -> Adverb'] }), here + 'no hash')
  t.end()
})

test('quickSplit:', function (t) {
  const split = str => {
    const doc = nlp(str)
    return doc.methods.two.quickSplit(doc.docs)
  }
  t.equal(split('je viens, si je peux').length, 2, here + 'two clauses')
  // a list of adjectives is one clause
  t.equal(split('une grande, vieille maison').length, 1, here + 'adjectives')
  t.end()
})
