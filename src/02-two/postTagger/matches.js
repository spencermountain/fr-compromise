import nounGender from '../preTagger/compute/3rd-pass/noun-gender.js'
import nounPlurals from '../preTagger/compute/3rd-pass/noun-plurals.js'
import adjGender from '../preTagger/compute/3rd-pass/adj-gender.js'
import adjPlurals from '../preTagger/compute/3rd-pass/adj-plurals.js'
import verbTense from '../preTagger/compute/3rd-pass/verb-tense.js'
import verbForm from '../preTagger/compute/3rd-pass/verb-form.js'
import questions from './questions.js'
import homographs from './homographs.js'

// these are run in order - each list is one sweep of the document, and a function is one step.
// all the rules in a list look at the same tags, so a rule that needs the result of another one goes in a later list.
// a rule may also have -
//   'filter' - look around the match, before it is tagged
//   'after'  - tidy-up the terms that it tagged

// ==after-tagging==
const tagNoun = function (terms, world) {
  terms.forEach((_t, i) => {
    nounGender(terms, i, world)
    nounPlurals(terms, i, world)
  })
}
const tagAdj = function (terms, world) {
  terms.forEach((_t, i) => {
    adjGender(terms, i, world)
    adjPlurals(terms, i, world)
  })
}
const tagVerb = function (terms, world) {
  terms.forEach((_t, i) => {
    verbTense(terms, i, world)
  })
}

// ==look-arounds==
const isWord = (term, str) => Boolean(term) && (term.normal === str || term.machine === str || term.text === str)
// 'est aimé par' is a passive
const notBeforePar = (terms, _start, end) => !isWord(terms[end], 'par')

// verbs that form the passé composé with être, in participle form
const etreParticiples = [
  'allé', 'arrivé', 'parti', 'venu', 'devenu', 'revenu', 'rentré', 'retourné',
  'resté', 'tombé', 'monté', 'descendu', 'né', 'mort', 'sorti', 'entré', 'passé',
  'reparti', 'ressorti', 'remonté', 'redescendu', 'retombé', 'repassé', 'décédé',
  'apparu', 'intervenu', 'parvenu', 'survenu', 'provenu', 'demeuré', 'accouru',
].map(w => [w, w + 'e', w + 's', w + 'es']).flat().join('|')

const etreForms = 'suis|es|est|sommes|êtes|etes|sont|étais|était|étions|étiez|étaient|serai|seras|sera|serons|serez|seront|serais|serait|serions|seriez|seraient'

// ==steps==
// 'non' as an answer - 'non, merci'
const nonAnswer = function (doc) {
  doc.match('^non').filter(m => /[,.!]/.test(m.docs[0][0].post)).tag('Expression', 'non-answer')
}
// 'je porte', 'ferme la porte' - a subject-pronoun finds its verb
const homographsFirst = doc => homographs(doc, 1)
// 'le chien court', 'il boit du thé', 'une vieille voiture' - now that the nouns are settled
const homographsSecond = doc => homographs(doc, 2)

// 'es-tu triste' - this pronoun is the subject of the verb before it
const notInverted = function (m) {
  const before = m.lookBehind('.$')
  return !(before.found && /-$/.test(before.docs[0][0].post))
}
// tu finis - an adjective can't directly follow a subject-pronoun
const pronounAdjective = function (doc) {
  const m = doc.match('(je|tu|il|elle|on|nous|vous|ils|elles) #Negative? #Adjective').filter(notInverted).match('#Adjective$')
  m.tag('Verb', 'pronoun-adj')
  m.docs.forEach(terms => tagVerb(terms, doc.world))
}
// cinquante pour cent - but 'dix pour cent mille'
const pourCent = function (doc) {
  const pc = doc.match('#Value [pour cent]', 0).filter(m => !m.lookAhead('^#Value').found)
  pc.unTag('Value').tag('Unit', 'pour-cent')
  // the number of a percentage - '50 %' is like '50%'
  pc.lookBehind('#Value+$').tag('Percent', 'value-pour-cent')
}
// re-derive tense + person for verbs the rules above created,
// with their real neighbours visible (the 'after' slices can't see them)
const verbForms = function (doc) {
  const world = doc.world
  doc.docs.forEach(terms => {
    terms.forEach((_t, i) => {
      verbTense(terms, i, world)
      verbForm(terms, i, world)
    })
  })
}

// 'peut-être' is one adverb, written as two words - but 'il peut être malade'
const peutEtre = function (doc) {
  const world = doc.world
  doc.docs.forEach(terms => {
    terms.forEach((term, i) => {
      const next = terms[i + 1]
      if (term.normal === 'peut' && next && next.normal === 'être' && /^-$/.test(term.post)) {
        term.tags.clear()
        next.tags.clear()
        world.methods.one.setTag([term, next], 'Adverb', world, false, 'peut-être')
      }
    })
  })
}

// the 'être' of 'peut-être' is no infinitive
const notPeutEtre = (terms, _start, end) => !terms[end - 1].tags.has('Adverb')

// rules for one word, by the word or tag on either side of it - these are in ../leftRight
const leftRight = function (doc) {
  const { methods, model } = doc.world
  // each clause, between the commas
  const clauses = methods.two.quickSplit(doc.docs)
  methods.two.leftRight(clauses, model.two.leftRight, doc.world)
}

export default [
  // 'peut-être demain'
  peutEtre,
  // ==Questions==
  // qui, que, où, quand - a question-word, a relative pronoun or a conjunction
  questions,
  [
    // ==Expressions==
    // le salut, un grand merci
    { match: '(#Determiner|#Possessive) #Adjective? [#Expression]', group: 0, tag: ['MaleNoun', 'Singular'], reason: 'le-expression', after: tagNoun },
    // 'non' as an answer - 'non, merci'
    { match: '^non$', tag: 'Expression', reason: 'non-answer' },
  ],
  [
    // au revoir
    { match: 'à le revoir', tag: 'Expression', reason: 'au-revoir' },
  ],
  nonAnswer,
  [
    { match: '[non] #Expression', group: 0, tag: 'Expression', reason: 'non-merci' },
  ],
  // ==Homographs==
  homographsFirst,
  [
    // ==Nouns==
    // l'inconnu - but in 'je la vois', this 'la' is an object-pronoun, and not an article
    { match: '(le|un) [#Verb]', group: 0, notIf: '^#Pronoun', tag: ['MaleNoun', 'Singular'], reason: 'le-verb' },
    { match: '(la|une) [#Verb]', group: 0, notIf: '^#Pronoun', tag: ['FemaleNoun', 'Singular'], reason: 'la-verb' },
    // cette montre, chaque soir, ma cousine, votre aide
    { match: '(cet|cette|chaque|mon|ton|son|ma|ta|sa|notre|votre) [(#Verb && !#Auxiliary && !#Copula)]', group: 0, tag: ['Noun', 'Singular'], reason: 'cette-verb', after: tagNoun },
    // des chevaux, les gâteaux - plural-determiner before a mistagged '-aux' adjective
    { match: '(les|des|ces|mes|tes|ses|nos|vos|leurs) [#Adjective]$', group: 0, tag: 'PluralNoun', reason: 'les-adj-end', after: tagNoun },
    { match: '(les|des|ces|mes|tes|ses|nos|vos|leurs) [#Adjective] (#Preposition|#Verb)', group: 0, tag: 'PluralNoun', reason: 'les-adj-prep', after: tagNoun },
    { match: '(quelques|quelque) [#Verb]', group: 0, tag: 'Noun', reason: 'quelque-verb', after: tagNoun },
    { match: '(des|les|mes|ces|tes|ses|nos|vos|leurs) [#Verb]', group: 0, notIf: '^#Pronoun', tag: 'PluralNoun', reason: 'des-verb', after: tagNoun },
    // ==Determiners==
    // ce soir, ce film
    { match: '[ce] (#Noun && !#Pronoun)', group: 0, tag: 'Determiner', reason: 'ce-noun' },
  ],
  [
    // ton devoir, son dîner - substantivized infinitive after a possessive
    { match: '(mon|ton|son|ma|ta|sa|notre|votre|leur) [#Infinitive]', group: 0, tag: ['Noun', 'Singular'], reason: 'possessive-infinitive' },
    // substantivized adjectives - 'l'inconnu', 'le rouge'
    { match: '(le|la|les|un|une) [#Adjective]$', group: 0, tag: 'Noun', reason: 'le-adj-end', after: tagNoun },
    { match: '(le|la|les|un|une) [#Adjective] (#Preposition|#Verb)', group: 0, tag: 'Noun', reason: 'le-adj-prep', after: tagNoun },
  ],
  // ==Homographs==
  homographsSecond,
  [
    // ==Verbs==
    // il fait beau
    { match: '(je|tu|il|elle|on|qui|cela|ça|ne) [fait]', group: 0, tag: ['PresentTense', 'ThirdPerson'], reason: 'il-fait' },
    // a fait, ont dit - common participles that the lexicon tags as nouns/adjectives
    { match: '(ai|as|a|avons|avez|ont) #Adverb?+ [(fait|dit|mis|pris|vu|eu|été|cru|su|dû|pu|lu)]', group: 0, tag: ['PastTense', 'PastParticiple'], reason: 'have-participle' },
    // est-ce que
    { match: 'est ce (que|qui)', tag: 'QuestionWord', reason: 'est-ce-que' },
    // ne foo pas
    { match: 'ne [.] pas', group: 0, tag: 'Verb', reason: 'ne-verb-pas', after: tagVerb },
    // il active le
    { match: 'il [.] (le|la|les)', group: 0, tag: 'Verb', reason: 'il-verb-le', after: tagVerb },
    // reflexive
    { match: '(se|me|te) [.]', group: 0, tag: 'Verb', reason: 'se-noun', after: tagVerb },
  ],
  // tu finis
  pronounAdjective,
  [
    // Elle interdit les transactions
    { match: '(je|tu|il|elle|nous|vous|ils) [#Adjective] (la|le|les)', group: 0, tag: 'Verb', reason: 'ils-x-les', after: tagVerb },
    // sont interdites par l'interdiction
    { match: '(est|été|sont|était|serait) [#Adjective] par', group: 0, tag: 'Verb', reason: 'song-x-par', after: tagVerb },
    // a dissimulées
    { match: '(ai|as|a|avons|avez|ont) [#Adjective]', group: 0, tag: 'PastTense', reason: 'have-adj', after: tagVerb },
    // passive voice - est-aimée
    { match: '#Copula #Adverb?+ [#PastParticiple]', group: 0, tag: 'Passive', reason: 'passive-voice' },
    // modal + infinitive - 'je peux le faire'
    { match: '(peux|peut|pouvez|pouvons|peuvent|veux|veut|voulez|voulons|veulent|dois|doit|devons|devez|doivent|vais|vas|va|allons|allez|vont|faut|sais|sait|savons|savez|savent) (le|la|les|me|te|se|nous|vous|lui|leur|y|en)? [(faire|être|avoir|savoir|pouvoir|devoir|dire|voir|boire|vivre|rire|partir|venir|aller)]', group: 0, filter: notPeutEtre, tag: 'Infinitive', reason: 'modal-infinitive' },
    // ==Numbers==
    // 50 euros, 50 €
    { match: '[#Value] #Currency', group: 0, tag: 'Money', reason: 'value-currency' },
    { match: '(un|une) [(demi|tiers|quart)] (de|du|des)', group: 0, tag: ['TextValue', 'Fraction'], reason: 'un-quart' },
  ],
  [
    // a participle after être is an adjective - 'nous sommes fatigués', but not 'est aimé par'
    { match: `(${etreForms}) #Adverb?+ [#PastParticiple]`, group: 0, notIf: `(${etreParticiples})$`, filter: notBeforePar, tag: 'Adjective', reason: 'etre-participle-adj', after: tagAdj },
    // and a present-tense verb can't follow it - 'les fleurs sont belles', 'il est fier'
    { match: `(${etreForms}) #Adverb?+ [#PresentTense]`, group: 0, notIf: '(#Infinitive|#Copula|#Auxiliary)$', tag: 'Adjective', reason: 'etre-verb-adj', after: tagAdj },
    // vingt et une pommes
    { match: '#Cardinal et (un|une|#Value)', tag: 'TextValue', reason: 'et-un' },
  ],
  [
    // passé composé with être - 'ils sont arrivés' (after the passive rule, so these don't tag as Passive)
    { match: `(${etreForms}) #Adverb?+ [(${etreParticiples})]`, group: 0, tag: ['PastTense', 'PastParticiple'], reason: 'etre-participle' },
    { match: '#Value un', tag: 'TextValue', reason: 'quatre-vingt-un' },
    { match: 'moins #Value', tag: 'TextValue', reason: 'moins-value' },
  ],
  [
    // reflexive passé composé - 'ils se sont levés'
    // ('nous sommes fatigués' has a subject, not a reflexive - so 'nous' and 'vous' must be doubled)
    { match: `(me|te|se|nous nous|vous vous) (${etreForms}) #Adverb?+ [/(ée?|ie?|ue?)s?$/]`, group: 0, tag: ['PastTense', 'PastParticiple'], reason: 'reflexive-past' },
    // le premier jour, premier ministre - but a lone 'premier' stays an adjective
    { match: '(#Determiner|#Possessive|#Preposition|#Value) [/^premi(er|[eè]re)s?$/]', group: 0, tag: ['TextValue', 'Ordinal'], reason: 'le-premier' },
    { match: '[/^premi(er|[eè]re)s?$/] (#Noun|#Value)', group: 0, tag: ['TextValue', 'Ordinal'], reason: 'premier-noun' },
  ],
  [
    // ==Adjectives==
    // est bien calculée
    { match: '#Copula (bien|très|pas|plus|tant|presque|seulement)+ [#Verb]', group: 0, tag: 'Adjective', reason: 'est-bein-calculee', after: tagAdj },
    // a lone 'un chat' is a count - anywhere else, 'un' is an article
    { match: '^[(un|une)] #Noun$', group: 0, tag: ['TextValue', 'Cardinal'], reason: 'un-noun' },
    // un pour cent - 'un' is a count here
    { match: '[(un|une)] pour cent', group: 0, tag: ['TextValue', 'Cardinal'], reason: 'un-pour-cent' },
  ],
  [
    // trois quarts, deux tiers
    { match: '#Cardinal [(demi|demis|tiers|quart|quarts)]', group: 0, tag: ['TextValue', 'Fraction'], reason: 'trois-quarts' },
    { match: '(un|une) [(demi|quart)]$', group: 0, tag: ['TextValue', 'Fraction'], reason: 'un-quart' },
  ],
  [
    // un quart de, un tiers des - and 'un quart', but 'un tiers' is often a person
    { match: '[(un|une)] (demi|tiers|quart) (de|du|des)', group: 0, tag: ['TextValue', 'Cardinal'], reason: 'un-quart' },
    { match: '[(un|une)] (demi|quart)$', group: 0, tag: ['TextValue', 'Cardinal'], reason: 'un-quart' },
  ],
  // cinquante pour cent
  pourCent,
  [
    { match: '[#Value+] /^(%|pourcents?|percent)$/', group: 0, tag: 'Percent', reason: 'value-percent' },
    { match: 'le #Value [sept]$', group: 0, tag: 'Month', reason: 'val-sept' },
  ],
  // ==Dates==
  // 'le 5 sept', 'ils ont fini'
  leftRight,
  [
    { match: '[sept] (et|ou) #Month', group: 0, tag: 'Month', reason: 'sept-et-month' },
    { match: '[#Value] #Month #Year', group: 0, tag: 'Date', reason: 'dmy' },
  ],
  [
    { match: '#Month (et|ou) [sept]', group: 0, tag: 'Month', reason: 'month-et-sept' },
  ],
  [
    { match: '[#Value] #Month', group: 0, tag: 'Date', reason: 'val-month' },
    { match: '#Month [#Value] #Year', group: 0, tag: 'Date', reason: 'mdy' },
  ],
  // ==Verb-forms==
  verbForms,
]
