// the lexicon keeps one tag for each word, but 'porte' is a door and 'il porte',
// 'ferme' is a farm, firm, and 'il ferme' - choose a reading from the word's neighbours.
// model.two.verbForms and model.two.adjForms hold the readings that lost in the lexicon.

import verbsDe from './_verbs-de.js'

const wordOf = term => term.machine || term.implicit || term.normal

// these are only ever a subject, so their verb must follow
const subjects = {
  je: 'FirstPerson',
  tu: 'SecondPerson',
  il: 'ThirdPerson',
  on: 'ThirdPerson',
  ils: 'ThirdPersonPlural',
}
// these may be an object, too - 'avec elle', 'pour elles', 'avec qui'
const looseSubjects = {
  elle: 'ThirdPerson',
  elles: 'ThirdPersonPlural',
  qui: 'ThirdPerson',
}
// 'nous' and 'vous' are subjects or objects - so their verb must look like one
const pluralSubjects = {
  nous: /ons$/,
  vous: /(ez|tes)$/,
}
// words that sit between a subject and its verb - 'il ne le lui donne pas'
const clitics = new Set(['me', 'te', 'se', 'le', 'la', 'les', 'lui', 'leur', 'y', 'en', 'nous', 'vous'])
const objects = new Set(['le', 'la', 'les'])
// a subject, after its verb - 'aimes-tu', 'pleut-il'
const inverted = new Set(['je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles'])
// verbs that take an infinitive - 'je peux le faire', but 'je prépare le dîner'
const modals = /^(peux|peut|pouv|peuvent|pourr|veux|veut|voul|veulent|voudr|dois|doit|dev(ons|ez|ais|ait|r)|doivent|vais|vas|va|allons|allez|vont|faut|faudra|sais|sait|sav(ons|ez|ent))/
// what an imperative is given - 'ferme la porte', 'donne-moi'
const afterImperative = new Set(['le', 'la', 'les', 'un', 'une', 'ce', 'cet', 'cette', 'ces', 'moi', 'toi', 'nous', 'lui', 'leur'])
// 'il se sert du couteau' - the pronouns of a reflexive verb
const reflexives = new Set(['me', 'te', 'se', 'nous', 'vous'])
// these start a new clause, with its own verb - 'il mange et le chien dort'
const clauseStarts = new Set(['et', 'ou', 'mais', 'car', 'donc', 'que', 'qui', 'dont', 'où', 'si', 'quand', 'lorsque', 'puisque', 'comme', 'parce', 'pendant', 'tandis'])
// a preposition that is a verb, too - 'il entre dans la maison'
const prepVerbs = { entre: 'ThirdPerson' }
// adverbs that the lexicon has as a noun - 'elle dort mal', 'il parle peu'
const nounAdverbs = new Set(['mal', 'peu'])
// 'ça fait mal', 'j'ai mal' - here it is the noun
const takesMal = /^(ai|as|a|avons|avez|ont|avais|avait|avaient|aurai?|fais|fait|faisons|faites|font|faisait|fera)$/
// adjectives that sit before their noun - 'un grand immeuble'
const beforeNoun = new Set(['grand', 'petit', 'beau', 'bel', 'bon', 'jeune', 'vieux', 'vieil', 'nouveau', 'nouvel', 'gros', 'joli', 'mauvais', 'long', 'haut', 'autre', 'premier', 'dernier', 'seul', 'vrai', 'même', 'grande', 'petite', 'belle', 'bonne', 'vieille', 'nouvelle', 'grosse', 'jolie', 'mauvaise', 'longue', 'haute', 'première', 'dernière', 'seule', 'vraie'])
// copula-like verbs - 'il reste calme', 'elle semble fière'
const linking = /^(rest|sembl|devien|deven|devin|para[iî]|demeur)/
// adverbs made from an adjective - 'il parle fort', 'ça coûte cher'
const flatAdverbs = new Set(['fort', 'cher', 'bas', 'dur', 'faux', 'net', 'droit'])

// verbs whose object may be a language - 'elle parle anglais', 'il apprend le chinois'
const languageVerbs = /^(parl|appren|appris|étudi|compren|compris|enseign|traduis|traduit|baragouin)/

// 'avoir', before its participle - 'elle l'a rangé', 'ils avaient gagné'
const avoirForms = /^(ai|as|a|avons|avez|ont|avais|avait|avions|aviez|avaient|aurai|auras|aura|aurons|aurez|auront|aurais|aurait|aurions|auriez|auraient|ayant|avoir)$/
// nouns in -ant, that are no gerund after 'en' - 'en restaurant'
const antNouns = new Set(['enfant', 'restaurant', 'instant', 'étudiant', 'habitant', 'croissant', 'diamant', 'éléphant', 'géant', 'plant', 'chant', 'volant', 'savant', 'commerçant', 'élégant'])
// nouns that describe the noun before them - 'le champ voisin', 'une robe rose'
const nounAdjectives = new Set(['voisin', 'voisine', 'voisins', 'voisines', 'rose', 'roses', 'orange', 'marron', 'adulte', 'adultes', 'géant', 'géante', 'géants', 'géantes', 'ennemi', 'ennemie', 'ennemis', 'ennemies', 'jumeau', 'jumelle', 'jumeaux', 'jumelles'])
// prepositions that a partitive follows - 'avec de l'eau', 'sans de la farine' - but not 'avant de la voir'
const beforePartitive = new Set(['avec', 'sans', 'pour', 'dans', 'sur', 'sous', 'par', 'comme', 'contre'])
// colours are nouns after 'en' - 'peint en jaune', 'habillé en noir'
const colours = new Set(['rouge', 'bleu', 'vert', 'jaune', 'noir', 'blanc', 'gris', 'brun', 'rose', 'orange', 'violet', 'marron', 'beige', 'mauve', 'turquoise', 'doré', 'argenté'])
// words that start a clause, after its subject and verb - 'le fauteuil grince quand on s'assoit'
const subordinators = new Set(['quand', 'lorsque', 'parce', 'si', 'car', 'puisque', 'pendant', 'tandis', 'comme', 'dès'])
// 'quelque chose de bon', 'rien de nouveau' - here the adjective stays one
const takesDeAdjective = new Set(['chose', 'rien', 'quoi', 'personne', 'un', 'une', 'ceci', 'cela', 'ça'])
// the endings of a language or a people - 'un cours de français'
const languageEnd = /(ais|ois|ien|and|ol|ec|on|be|se|que|an|in|ain)$/
// adverbs that sit before 'peu' - 'trop peu', 'si peu'
const beforePeu = new Set(['trop', 'très', 'si', 'assez', 'bien', 'fort', 'tellement', 'vraiment'])
// prepositions that a noun follows - 'carte d'embarquement', 'en laine'
const beforeNounPreps = /^(de|en|à|sans|avec|pour|par|sur|dans|après|avant|pendant|depuis|sous|contre)$/

// infinitives that are often a noun - 'pour le dîner', 'avec le sourire'
const nounInfinitives = new Set(['devoir', 'pouvoir', 'savoir', 'sourire', 'rire', 'souvenir', 'être', 'avoir', 'dîner', 'déjeuner', 'goûter', 'souper', 'avenir', 'plaisir', 'loisir', 'repentir', 'toucher', 'coucher', 'lever', 'boire', 'manger'])
// what an object-pronoun and its infinitive follow - 'pour le faire', 'sans les voir', 'ne pas le réveiller'
const beforeObject = /^(pour|de|à|sans|pas|plus|jamais|rien|avant|après)$/

const closed = ['Determiner', 'Preposition', 'Conjunction', 'Pronoun', 'Possessive', 'QuestionWord', 'Negative', 'Value', 'Date', 'Expression', 'ProperNoun']
const isClosed = term => closed.some(tag => term.tags.has(tag))
// 'monte' and 'rose' are first-names, but only with a capital letter
const isLowerName = term => term.tags.has('ProperNoun') && !/^\p{Lu}/u.test(term.text)
const names = ['FirstName', 'FemaleName', 'MaleName', 'LastName', 'Person', 'ProperNoun']
const isNounLike = term => term.tags.has('Noun') && !term.tags.has('Pronoun') && !term.tags.has('Possessive')
const isFinite = term => term.tags.has('Verb') && !term.tags.has('Infinitive') && !term.tags.has('PastParticiple')
const isTitled = (term, i) => i > 0 && /^\p{Lu}/u.test(term.text)
const endsClause = term => /[,;:.!?]/.test(term.post)
const hasArticle = term => Boolean(term) && (term.tags.has('Determiner') || term.tags.has('Possessive') || /^(du|des|de|au|aux)$/.test(wordOf(term)))
// what an object starts with - 'prête des livres', 'ajoute du sel'
const startsObject = term => term.tags.has('Determiner') || term.tags.has('Possessive') || term.tags.has('Value') || /^(du|des)$/.test(wordOf(term))
const hyphenated = term => /^-$/.test(term.post)

// a word like 'constructor' is on every object - so these lookup-tables are made to have nothing but their own words
let hasStripped = false
const noPrototype = function (tables) {
  if (hasStripped === false) {
    tables.forEach(obj => Object.setPrototypeOf(obj, null))
    hasStripped = true
  }
}

const homographs = function (doc, pass) {
  const world = doc.world
  const { setTag, unTag } = world.methods.one
  const { verbForms, adjForms, adjToo, infinitives, participles } = world.model.two
  noPrototype([verbForms, adjForms, adjToo, infinitives, participles])
  const lexicon = world.model.one.lexicon
  // only our own words - 'constructor' is on every object
  const known = str => (Object.prototype.hasOwnProperty.call(lexicon, str) ? lexicon[str] : undefined)
  const tagSet = world.model.one.tagSet
  const deVerbs = verbsDe(world.methods.two.transform.verb)
  // 'il vient du Canada', 'elle se souvient des vacances'
  const takesDe = function (terms, i) {
    const str = wordOf(terms[i])
    if (deVerbs.always.hasOwnProperty(str)) {
      return true
    }
    if (deVerbs.reflexive.hasOwnProperty(str)) {
      // 'il se sert', 'il s'est servi'
      const back = [terms[i - 1], terms[i - 2]].filter(t => t)
      return back.some(t => reflexives.has(wordOf(t)) && t.tags.has('Pronoun'))
    }
    return false
  }

  const tag = function (term, tags, reason) {
    setTag([term], tags, world, false, reason)
  }
  const toVerb = function (term, person, reason) {
    const str = wordOf(term)
    // an adverb or an expression does not conflict with a verb, in our tagset
    ;['Adverb', 'Expression', 'Uncountable'].forEach(old => unTag([term], old, tagSet))
    if (isLowerName(term)) {
      names.forEach(old => unTag([term], old, tagSet))
    }
    const forms = verbForms[str] || []
    const tags = ['Verb']
    if (forms.length > 0) {
      tags.push('PresentTense')
      // 'je porte' or 'il porte'
      tags.push(forms.includes(person) ? person : forms[0])
    }
    tag(term, tags, reason)
  }
  const toAdjective = function (term, reason) {
    const str = wordOf(term)
    ;['Adverb', 'FirstName', 'FemaleName', 'MaleName', 'Person', 'ProperNoun'].forEach(old => unTag([term], old, tagSet))
    const tags = ['Adjective']
    if (adjForms[str]) {
      tags.push(adjForms[str])
    }
    tag(term, tags, reason)
  }
  const toNoun = function (term, reason, plural) {
    ;['Verb', 'Adjective', 'Adverb'].forEach(old => unTag([term], old, tagSet))
    tag(term, ['Noun', plural ? 'PluralNoun' : 'Singular'], reason)
  }
  const toParticiple = function (term, reason) {
    ;['Noun', 'Adjective'].forEach(old => unTag([term], old, tagSet))
    tag(term, ['Verb', 'PastTense', 'PastParticiple'], reason)
  }
  const isKnownNoun = function (term) {
    const found = [known(wordOf(term)) || []].flat()
    return found.some(str => /Noun$/.test(str) || str === 'Singular' || str === 'Uncountable')
  }

  doc.docs.forEach(terms => {
    const asks = /\?/.test(terms[terms.length - 1].post)
    // the finite verbs in this word's clause - 'il mange, et le chien court'
    const finiteCount = function (i) {
      let start = i
      while (start > 0 && !endsClause(terms[start - 1]) && !clauseStarts.has(wordOf(terms[start]))) {
        start -= 1
      }
      let end = i + 1
      while (end < terms.length && !endsClause(terms[end - 1]) && !clauseStarts.has(wordOf(terms[end]))) {
        end += 1
      }
      return terms.slice(start, end).filter(isFinite).length
    }

    // ==== first pass - before the noun rules ====
    if (pass === 1) {
      terms.forEach((term, i) => {
        const str = wordOf(term)
        const before = terms[i - 1]

        // --- a subject-pronoun, and then its verb - 'je porte', 'il ne la ferme pas'
        let person = subjects[str]
        if (!person && looseSubjects[str] && !(before && before.tags.has('Preposition'))) {
          person = looseSubjects[str]
        }
        const isPlural = pluralSubjects.hasOwnProperty(str) && !(before && before.tags.has('Preposition'))
        if ((person || isPlural) && !hyphenated(before || {}) && !endsClause(term)) {
          // walk over 'ne' and the object-pronouns
          let at = i + 1
          const skipped = []
          while (terms[at] && (terms[at].tags.has('Negative') || clitics.has(wordOf(terms[at]))) && terms[at + 1] && !endsClause(terms[at])) {
            // 'nous vous' is fine, but 'il nous' needs something after it
            skipped.push(terms[at])
            at += 1
          }
          const verb = terms[at]
          if (verb) {
            const word = wordOf(verb)
            let found = verb.tags.has('Verb')
            if (isPlural) {
              // 'nous marchons', 'vous portez'
              if (!found && pluralSubjects[str].test(word) && verbForms[word]) {
                toVerb(verb, verbForms[word][0], 'nous-verb')
                found = true
              }
            } else if (!found && !isTitled(verb, at)) {
              const forms = verbForms[word]
              // a known verb-form - 'il ferme', 'tu bois'
              if (forms && !verb.tags.has('Pronoun') && !verb.tags.has('Determiner') && !verb.tags.has('Negative')) {
                toVerb(verb, person, 'subject-verb')
                found = true
              } else if (!isClosed(verb) && !verb.tags.has('Adverb') && (verb.tags.has('Noun') || verb.tags.has('Adjective'))) {
                // an unknown one - 'je paie'
                toVerb(verb, person, 'subject-unknown-verb')
                found = true
              }
            }
            // 'je les vois' - an object, not an article
            if (found) {
              skipped.forEach(t => {
                if (objects.has(wordOf(t)) && t.tags.has('Determiner')) {
                  tag(t, 'Pronoun', 'object-pronoun')
                }
              })
            }
          }
        }

        const after = terms[i + 1]
        // --- 'tu peux le faire', 'je vais les voir' - an object, not an article
        if (objects.has(str) && term.tags.has('Determiner') && before && after && modals.test(wordOf(before)) && after.tags.has('Infinitive') && !endsClause(term)) {
          tag(term, 'Pronoun', 'verb-le-infinitive')
        }

        // --- a verb, and then its subject - 'aimes-tu', 'portez-vous'
        // (and over the 't' of 'porte-t-il')
        let subject = after
        if (after && wordOf(after) === 't' && hyphenated(after) && terms[i + 2]) {
          subject = terms[i + 2]
        }
        if (subject && hyphenated(term) && inverted.has(wordOf(subject)) && !term.tags.has('Verb') && !isClosed(term)) {
          if (verbForms[str] || term.tags.has('Noun') || term.tags.has('Adjective')) {
            toVerb(term, subjects[wordOf(subject)] || looseSubjects[wordOf(subject)], 'verb-subject')
          }
        }
      })

      // --- 'une belle journée', 'la grande allée' - a participle can't follow an article and its adjective
      terms.forEach((term, i) => {
        const before = terms[i - 1]
        const det = terms[i - 2]
        if (!before || !det || endsClause(before) || endsClause(det) || !/ée?s?$/.test(wordOf(term)) || !term.tags.has('Verb')) {
          return
        }
        if ((det.tags.has('Determiner') || det.tags.has('Possessive')) && before.tags.has('Adjective') && adjForms[wordOf(before)] && !before.tags.has('PastParticiple')) {
          ;['Verb', 'PastTense', 'PastParticiple'].forEach(old => unTag([term], old, tagSet))
          tag(term, ['Noun', /s$/.test(wordOf(term)) ? 'PluralNoun' : 'Singular'], 'det-adj-participle')
        }
      })

      // --- words that 'avoir', an article or 'en' decide
      let hasParticiple = false
      terms.forEach((term, i) => {
        const str = wordOf(term)
        const before = terms[i - 1]
        const after = terms[i + 1]
        // 'elle l'a rangé', 'il les a vus' - an object before 'avoir', not an article
        if (objects.has(str) && term.tags.has('Determiner') && after && !endsClause(term) && avoirForms.test(wordOf(after)) && after.tags.has('Verb') && (term.implicit || str === 'les')) {
          tag(term, 'Pronoun', 'object-avoir')
        }
        // 'pour le faire', 'ne pas le réveiller' - an object before an infinitive, not an article
        if (objects.has(str) && term.tags.has('Determiner') && before && after && !endsClause(term) && !endsClause(before) && after.tags.has('Infinitive') && !nounInfinitives.has(wordOf(after)) && beforeObject.test(wordOf(before))) {
          tag(term, 'Pronoun', 'object-infinitive')
        }
        // over the adverbs, and an inverted subject - 'a toujours été', 'ont-ils été'
        let at = i - 1
        while (at > 0 && !endsClause(terms[at]) && (terms[at].tags.has('Adverb') || terms[at].tags.has('Negative') || (hyphenated(terms[at - 1]) && (inverted.has(wordOf(terms[at])) || wordOf(terms[at]) === 't')))) {
          at -= 1
        }
        const aux = terms[at]
        const afterAvoir = i > 0 && aux && !endsClause(aux) && avoirForms.test(wordOf(aux)) && aux.tags.has('Verb')
        // 'chaque été', 'en été' - the summer, unless it follows 'avoir'
        // (a lone 'été' stays the participle)
        if (str === 'été' && term.tags.has('Copula') && i > 0 && !afterAvoir) {
          unTag([term], 'Verb', tagSet)
          tag(term, ['MaleNoun', 'Singular'], 'ete-summer')
        }
        // 'elle a envoyé', 'ils avaient gagné', 'il nous a conseillé' - a participle that the lexicon has as a noun or an adjective
        const looksDone = participles[str] || (!known(str) && /ée?s?$/.test(str))
        // ('il n'y a plus' - 'plus' is also the plural of 'plu')
        if (looksDone && !isClosed(term) && !term.tags.has('Adverb') && !isTitled(term, i) && (!term.tags.has('Verb') || term.tags.has('Adjective'))) {
          if (afterAvoir) {
            toParticiple(term, 'avoir-participle')
          } else if (hasParticiple && before && after && !endsClause(term) && /^(et|ou|puis)$/.test(wordOf(before)) && startsObject(after)) {
            // 'il a changé les freins et vérifié les pneus'
            toParticiple(term, 'et-participle')
          }
        }
        if (afterAvoir && term.tags.has('PastParticiple')) {
          hasParticiple = true
        }
        if (!before || endsClause(before) || isTitled(term, i)) {
          return
        }
        const beforeWord = wordOf(before)
        // 'ce devoir', 'du dîner', 'un bon dîner' - an infinitive can't follow an article
        if (term.tags.has('Infinitive')) {
          const det = terms[i - 2]
          const afterAdjective = before.tags.has('Adjective') && adjForms[beforeWord] && det && !endsClause(det) && (det.tags.has('Determiner') || det.tags.has('Possessive'))
          if (beforeWord === 'ce' || beforeWord === 'du' || afterAdjective) {
            toNoun(term, 'article-infinitive')
            if (beforeWord === 'ce') {
              tag(before, 'Determiner', 'ce-infinitive')
            }
          }
        }
        // 'en faisant la vaisselle', 'en jouant' - the gerund
        if (beforeWord === 'en' && /ant$/.test(str) && str.length > 4 && !isClosed(term) && !term.tags.has('Adverb') && !antNouns.has(str)) {
          ;['Noun', 'Adjective'].forEach(old => unTag([term], old, tagSet))
          tag(term, ['Verb', 'PresentParticiple'], 'en-gerund')
        }
        // 'ils peuvent déjeuner', 'tu dois vite dîner' - an infinitive that the lexicon has as a noun
        // (a noun wins 'déjeuner' and 'dîner' in the lexicon, so go by their ending too)
        const isBare = term.tags.has('Noun') && !term.tags.has('Pronoun') && !term.tags.has('ProperNoun') && !term.tags.has('PluralNoun') && /(er|ir|oir)$/.test(str)
        if ((infinitives[str] || isBare) && !term.tags.has('Verb') && aux && !endsClause(aux) && aux.tags.has('Verb') && modals.test(wordOf(aux))) {
          unTag([term], 'Noun', tagSet)
          tag(term, ['Verb', 'Infinitive'], 'modal-noun-infinitive')
        }
      })

      // --- an imperative starts the sentence - 'ferme la porte', 'ne touchez pas'
      let start = 0
      if (terms[0].tags.has('Negative') && terms[1]) {
        start = 1
      }
      const first = terms[start]
      // 'ferme bien la porte'
      let nextAt = start + 1
      while (terms[nextAt] && terms[nextAt + 1] && !endsClause(terms[nextAt]) && terms[nextAt].tags.has('Adverb') && wordOf(terms[nextAt]) !== 'pas') {
        nextAt += 1
      }
      const next = terms[nextAt]
      const word = wordOf(first)
      const forms = verbForms[word]
      if (forms && next && !asks && !forms.includes('ThirdPersonPlural')) {
        const nextWord = wordOf(next)
        const given = afterImperative.has(nextWord) || next.tags.has('Possessive') || (start === 1 && nextWord === 'pas')
        // 'tu' is dropped, but its verb-form stays (and '-er' verbs lose their 's')
        const looksRight = forms.some(f => f === 'FirstPerson' || f === 'SecondPerson' || f === 'FirstPersonPlural' || f === 'SecondPersonPlural')
        const isSubject = hyphenated(first) && inverted.has(nextWord) && nextWord !== 'nous' && nextWord !== 'vous'
        const others = terms.filter((t, n) => n !== start && isFinite(t)).length
        if (given && looksRight && !isSubject && others === 0 && !isClosed(first)) {
          if (!first.tags.has('Verb')) {
            let person = 'SecondPerson'
            if (forms.includes('SecondPersonPlural') || forms.includes('FirstPersonPlural')) {
              person = forms.includes('SecondPersonPlural') ? 'SecondPersonPlural' : 'FirstPersonPlural'
            }
            toVerb(first, person, 'imperative-start')
          }
          tag(first, ['Imperative'], 'imperative-start')
        }
      }
      return
    }

    // ==== second pass - once the nouns are settled ====
    // --- 'elle dort mal', 'la porte ferme mal' - an adverb, without its article
    terms.forEach((term, i) => {
      const before = terms[i - 1]
      const after = terms[i + 1]
      if (nounAdverbs.has(wordOf(term)) && term.tags.has('Noun') && before && !hasArticle(before) && !endsClause(before)) {
        const afterVerb = (before.tags.has('Verb') && !takesMal.test(wordOf(before))) || before.tags.has('Negative')
        // 'la porte ferme mal' - this verb is still a noun
        const afterHomograph = !before.tags.has('Verb') && verbForms[wordOf(before)] && !takesMal.test(wordOf(before)) && terms[i - 2] && isNounLike(terms[i - 2])
        // 'mal fait', 'peu connu'
        const beforeAdj = after && !endsClause(term) && (after.tags.has('Adjective') || after.tags.has('PastParticiple'))
        // 'trop peu', 'si peu'
        const afterAdverb = wordOf(term) === 'peu' && before.tags.has('Adverb') && beforePeu.has(wordOf(before))
        if (afterVerb || afterHomograph || beforeAdj || afterAdverb) {
          ;['Noun', 'Singular', 'MaleNoun', 'Uncountable'].forEach(old => unTag([term], old, tagSet))
          tag(term, 'Adverb', 'verb-mal')
        }
      }
    })
    // --- 'en gare', 'de garde', 'sans doute' - a conjugated verb can't follow a preposition
    terms.forEach((term, i) => {
      const before = terms[i - 1]
      if (!before || !before.tags.has('Preposition') || endsClause(before) || !term.tags.has('PresentTense')) {
        return
      }
      if (term.tags.has('Infinitive') || term.tags.has('Copula') || term.tags.has('Auxiliary') || term.tags.has('PastParticiple') || term.tags.has('PresentParticiple') || isTitled(term, i)) {
        return
      }
      const prep = wordOf(before)
      // 'il en mange' - this 'en' is a pronoun, unless it follows a verb or a noun: 'le train entre en gare'
      const back = terms[i - 2]
      // ('toujours en marche' - and 'ils en mangent' can't be a noun)
      const isPronoun = prep === 'en' && (/(ent|ons|ez)$/.test(wordOf(term)) || !(back && !endsClause(back) && (back.tags.has('Verb') || back.tags.has('Preposition') || back.tags.has('Adverb') || prepVerbs[wordOf(back)])))
      if (/^(en|à|de|dans|sur|sous|avec|sans|par|pour|chez|vers|contre|depuis|pendant|après|avant|malgré|selon|entre)$/.test(prep) && !isPronoun) {
        ;['Verb', 'PresentTense', 'FirstPerson', 'SecondPerson', 'ThirdPerson', 'ThirdPersonPlural'].forEach(old => unTag([term], old, tagSet))
        tag(term, ['Noun', /s$/.test(wordOf(term)) ? 'PluralNoun' : 'Singular'], 'preposition-verb')
      }
    })
    // --- 'un bon signe', 'une grande marque', 'trois demandes' - a conjugated verb can't follow an article and its adjective, or a count
    terms.forEach((term, i) => {
      const before = terms[i - 1]
      const after = terms[i + 1]
      if (!before || endsClause(before) || !term.tags.has('PresentTense') || isTitled(term, i)) {
        return
      }
      if (term.tags.has('Infinitive') || term.tags.has('Copula') || term.tags.has('Auxiliary') || term.tags.has('PastParticiple') || term.tags.has('PresentParticiple')) {
        return
      }
      const str = wordOf(term)
      const det = terms[i - 2]
      // 'la jeune garde le sac' has its object
      const noObject = !after || endsClause(term) || !(startsObject(after) || after.tags.has('Infinitive') || after.tags.has('Pronoun'))
      // 'le petit mange' is a subject and its verb - so this clause needs another verb, or to be an object
      const lead = terms[i - 3]
      const isObject = finiteCount(i) > 1 || (lead && !endsClause(lead) && (lead.tags.has('Verb') || lead.tags.has('Preposition')))
      // (the adjective may be a noun by now - 'un [bon] signe')
      const wasAdjective = adjForms[wordOf(before)] && (before.tags.has('Adjective') || isNounLike(before)) && !isKnownNoun(before)
      const afterAdjective = wasAdjective && det && !endsClause(det) && (det.tags.has('Determiner') || det.tags.has('Possessive')) && noObject && isObject
      // 'deux marches', 'la troisième marche' - but 'les deux mangent'
      const isCount = before.tags.has('Value') && !before.tags.has('Date') && !/(ent|ons|ez)$/.test(str)
      const afterCount = isCount && (before.tags.has('Ordinal') ? det && !endsClause(det) && det.tags.has('Determiner') : /s$/.test(str))
      if (afterAdjective || afterCount) {
        unTag([term], 'Verb', tagSet)
        tag(term, ['Noun', /s$/.test(str) ? 'PluralNoun' : 'Singular'], 'adjective-verb')
        if (afterAdjective && !before.tags.has('Adjective')) {
          unTag([before], 'Noun', tagSet)
          toAdjective(before, 'adjective-before-noun')
        }
      }
    })
    // --- 'un vieil homme entre', 'le train entre en gare' - a preposition has a noun after it
    terms.forEach((term, i) => {
      const str = wordOf(term)
      const before = terms[i - 1]
      const after = terms[i + 1]
      if (!prepVerbs[str] || !term.tags.has('Preposition') || !before || endsClause(before) || isTitled(term, i)) {
        return
      }
      // its subject - 'le chien entre', 'un homme calme entre', 'elle entre'
      const subject = isNounLike(before) || subjects[wordOf(before)] || looseSubjects[wordOf(before)] || (before.tags.has('Adjective') && terms[i - 2] && isNounLike(terms[i - 2]))
      // 'il entre ici', but 'entre ici et là'
      const between = after && terms[i + 2] && !endsClause(after) && /^(et|ou)$/.test(wordOf(terms[i + 2]))
      const closes = !after || endsClause(term) || ((after.tags.has('Preposition') || after.tags.has('Adverb') || after.tags.has('Conjunction')) && !between)
      // 'le calme entre les repas' has no verb, either - but there, 'entre' has a noun after it
      const others = terms.filter((t, n) => n !== i && isFinite(t)).length
      if (subject && closes && others === 0) {
        unTag([term], 'Preposition', tagSet)
        tag(term, ['Verb', 'PresentTense', before.tags.has('PluralNoun') ? 'ThirdPersonPlural' : prepVerbs[str]], 'noun-entre')
      }
    })
    terms.forEach((term, i) => {
      const str = wordOf(term)
      const before = terms[i - 1]
      const after = terms[i + 1]

      // --- a noun, and then its verb - 'le chien court dans le parc', 'la banque ferme à midi'
      if (before && !term.tags.has('Verb') && (!isClosed(term) || isLowerName(term)) && !isTitled(term, i) && !endsClause(before) && finiteCount(i) === 0) {
        const forms = verbForms[str] || []
        const third = forms.includes('ThirdPerson') || forms.includes('ThirdPersonPlural')
        const isAdj = term.tags.has('Adjective')
        // what a verb is followed by
        // 'il fait griller des saucisses' - a noun is not followed by an infinitive
        const goesOn = after && !endsClause(term) && (startsObject(after) || after.tags.has('Preposition') || after.tags.has('Adverb') || after.tags.has('Date') || (after.tags.has('Infinitive') && !isAdj))
        const hasObject = after && !endsClause(term) && startsObject(after)
        const person = before.tags.has('PluralNoun') ? 'ThirdPersonPlural' : 'ThirdPerson'
        // 'la machine à laver fait du bruit'
        const afterToVerb = before.tags.has('Infinitive') && i > 2 && wordOf(terms[i - 2]) === 'à' && isNounLike(terms[i - 3])
        // 'le fauteuil du salon grince quand on s'assoit'
        const closes = after && !endsClause(term) && (subordinators.has(wordOf(after)) || (after.tags.has('Adverb') && wordOf(after) !== 'pas'))
        if ((isNounLike(before) && !before.tags.has('Value')) || afterToVerb) {
          if (third && (goesOn || (!after && !isAdj) || (endsClause(term) && !isAdj))) {
            // 'le vieil homme marche lentement'
            toVerb(term, person, 'noun-verb')
          } else if (!third && (hasObject || closes) && !isAdj && !term.tags.has('Adverb') && !isKnownNoun(term) && !known(str) && /([edt]|es|ent|it)$/.test(str)) {
            // an unknown word, between two nouns - 'le libraire conseille un roman'
            toVerb(term, person, 'noun-unknown-verb')
          }
        } else if (third && hasObject && before.tags.has('Adjective') && !before.tags.has('PastParticiple') && terms[i - 2] && isNounLike(terms[i - 2]) && !endsClause(terms[i - 2])) {
          // 'la bibliothèque municipale prête des livres' - a noun, its adjective, and then the verb
          toVerb(term, terms[i - 2].tags.has('PluralNoun') ? 'ThirdPersonPlural' : 'ThirdPerson', 'noun-adjective-verb')
        } else if (before.tags.has('Adjective') && terms[i - 2] && (terms[i - 2].tags.has('Determiner') || terms[i - 2].tags.has('Possessive')) && goesOn && !isKnownNoun(term)) {
          // 'la maîtresse écrit au tableau' - the adjective was the noun
          if (third || (hasObject && !isAdj && /(e|es|ent|it)$/.test(str))) {
            tag(before, 'Noun', 'det-adj-verb')
            toVerb(term, person, 'adj-noun-verb')
          }
        }
      }

      // --- 'du' and 'des' are articles, or 'de + le' - 'il boit du thé', 'le prix du pain'
      if ((str === 'du' || str === 'des') && term.tags.has('Preposition') && after) {
        let isArticle = false
        if (!before || endsClause(before)) {
          isArticle = true // 'des enfants jouent'
        } else if (before.tags.has('Verb')) {
          isArticle = !takesDe(terms, i - 1) // 'il vient du Canada'
        } else if (before.tags.has('Preposition') || before.tags.has('Conjunction') || before.tags.has('Negative')) {
          isArticle = wordOf(before) !== 'de' // 'avec des amis', 'et des fruits'
        } else if (before.tags.has('Pronoun') && wordOf(before) === 'y') {
          isArticle = true
        } else if (before.tags.has('Adverb')) {
          // 'elle ajoute toujours du poivre' - over the adverbs, to their verb
          let at = i - 1
          while (at > 0 && !endsClause(terms[at - 1]) && terms[at].tags.has('Adverb')) {
            at -= 1
          }
          isArticle = terms[at].tags.has('Verb') && !terms[at].tags.has('Copula') && !takesDe(terms, at)
        }
        if (isArticle) {
          tag(term, 'Determiner', 'partitive-' + str)
        }
      }
      // 'il mange de la viande', 'elle boit de l'eau'
      if (str === 'de' && term.tags.has('Preposition') && before && after && !endsClause(before)) {
        const afterWord = wordOf(after)
        const isArticle = (afterWord === 'la' || (afterWord === 'le' && after.implicit)) && after.tags.has('Determiner')
        if (isArticle && i > 1 && before.tags.has('Verb') && !before.tags.has('Copula') && !before.tags.has('PastParticiple') && !takesDe(terms, i - 1)) {
          tag(term, 'Determiner', 'partitive-de-la')
        }
        // 'avec de l'eau fraîche', 'sans de la farine' - and 'du beurre et de la farine'
        const afterPartitive = /^(et|ou|ni)$/.test(wordOf(before)) && terms.slice(0, i).some(t => t.tags.has('Determiner') && /^(du|des|de)$/.test(wordOf(t)))
        if (isArticle && before.tags.has('Preposition') && beforePartitive.has(wordOf(before))) {
          tag(term, 'Determiner', 'preposition-de-la')
        } else if (isArticle && afterPartitive) {
          tag(term, 'Determiner', 'partitive-et-de-la')
        }
      }

      // --- 'tout le monde', 'tous les matins', 'toute la journée'
      if (/^(tout|toute|tous|toutes)$/.test(str) && after && !endsClause(term)) {
        if (after.tags.has('Determiner') || after.tags.has('Possessive')) {
          tag(term, 'Determiner', 'tout-le')
        }
      }

      // --- an adjective, after 'être' - 'les montagnes sont hautes', 'il reste calme'
      if (adjForms[str] && !term.tags.has('Adjective') && before && !isTitled(term, i)) {
        // walk back over the adverbs, and an inverted subject - 'es-tu très triste'
        let at = i - 1
        while (terms[at] && at > 0 && (terms[at].tags.has('Adverb') || terms[at].tags.has('Negative') || (hyphenated(terms[at - 1]) && inverted.has(wordOf(terms[at]))))) {
          at -= 1
        }
        const verb = terms[at]
        const isLinked = verb && verb.tags.has('Verb') && (verb.tags.has('Copula') || linking.test(wordOf(verb)))
        // 'est claire.', 'est fermée en août', 'est grand et mince'
        const closes = !after || endsClause(term) || after.tags.has('Preposition') || after.tags.has('Conjunction') || after.tags.has('Date') || after.tags.has('Adverb')
        if (isLinked && closes) {
          toAdjective(term, 'copula-adjective')
        }
        // 'grand et mince'
        if (!term.tags.has('Adjective') && /^(et|ou|mais)$/.test(wordOf(before)) && terms[i - 2] && terms[i - 2].tags.has('Adjective') && (!after || endsClause(term))) {
          toAdjective(term, 'adjective-et-adjective')
        }
        // 'une vieille voiture', 'un nouvel emploi'
        const det = terms[i - 1]
        if (!term.tags.has('Adjective') && after && !endsClause(term) && (det.tags.has('Determiner') || det.tags.has('Possessive')) && isNounLike(after) && !term.tags.has('Verb')) {
          const afterForms = verbForms[wordOf(after)]
          // but 'la porte ferme' is a noun and its verb
          if (!(isKnownNoun(term) && afterForms)) {
            toAdjective(term, 'det-adjective-noun')
          }
        }
      }
      // 'le canapé est neuf'
      if (str === 'neuf' && term.tags.has('Value') && before && before.tags.has('Copula') && (!after || endsClause(term)) && terms[i - 2] && isNounLike(terms[i - 2]) && !terms[i - 2].tags.has('PluralNoun')) {
        unTag([term], 'Value', tagSet)
        tag(term, ['Adjective', 'MaleAdjective'], 'est-neuf')
      }

      // --- an adjective that is the noun - 'un grand immeuble', 'un appartement'
      if (before && (term.tags.has('Adjective') || term.tags.has('Adverb')) && !isClosed(term)) {
        const closes = !after || endsClause(term) || after.tags.has('Preposition') || after.tags.has('Verb') || after.tags.has('Conjunction')
        const beforeWord = wordOf(before)
        const hasDet = terms[i - 2] && (terms[i - 2].tags.has('Determiner') || terms[i - 2].tags.has('Possessive') || terms[i - 2].tags.has('Value'))
        if (term.tags.has('Adjective') && beforeNoun.has(beforeWord) && before.tags.has('Adjective') && hasDet && closes) {
          // 'un grand immeuble'
          unTag([term], 'Adjective', tagSet)
          tag(term, 'Noun', 'det-adj-noun')
        } else if (term.tags.has('Adverb') && /ments?$/.test(str) && !known(str) && (before.tags.has('Determiner') || before.tags.has('Possessive') || (before.tags.has('Adjective') && hasDet) || (before.tags.has('Preposition') && beforeNounPreps.test(beforeWord) && !endsClause(before)))) {
          // 'un bâtiment' - a '-ment' word is an adverb, unless it has an article
          unTag([term], 'Adverb', tagSet)
          tag(term, 'Noun', 'det-ment-noun')
        }
      }

      // --- 'la ferme et la grange', 'le rouge et le noir' - an adjective with an article, and nothing to describe
      if (term.tags.has('Adjective') && before && after && !endsClause(before) && (before.tags.has('Determiner') || before.tags.has('Possessive'))) {
        let next = after
        if (!endsClause(term) && /^(et|ou|mais|ni)$/.test(wordOf(after))) {
          next = terms[i + 2]
        } else if (!/,/.test(term.post)) {
          next = null
        }
        if (next && (next.tags.has('Determiner') || next.tags.has('Possessive'))) {
          unTag([term], 'Adjective', tagSet)
          tag(term, 'Noun', 'det-adjective-et-det')
        }
      }

      // --- 'la vaisselle propre' - a guessed adjective, with an article and its own adjective
      if (term.tags.has('Adjective') && !adjForms[str] && !known(str) && before && after && !endsClause(term) && !endsClause(before)) {
        const hasDet = before.tags.has('Determiner') || before.tags.has('Possessive')
        const closes = !terms[i + 2] || endsClause(after) || !isNounLike(terms[i + 2])
        if (hasDet && after.tags.has('Adjective') && closes) {
          unTag([term], 'Adjective', tagSet)
          tag(term, 'Noun', 'det-noun-adjective')
        } else if (hasDet && after.tags.has('Verb') && !after.tags.has('Infinitive') && !after.tags.has('PastParticiple')) {
          // 'sa prunelle est noire'
          unTag([term], 'Adjective', tagSet)
          tag(term, 'Noun', 'det-noun-verb')
        }
      }

      // --- 'il parle fort', 'elles coûtent trop cher'
      // (and before what ends a verb-phrase - 'ils travaillent dur pour réussir', 'ça coûte plus cher que l'autre')
      const endsPhrase = !after || endsClause(term) || after.tags.has('Preposition') || after.tags.has('Conjunction') || after.tags.has('Date') || after.tags.has('Determiner')
      if (flatAdverbs.has(str) && term.tags.has('Adjective') && before && endsPhrase) {
        let at = i - 1
        // over the adverbs, and 'deux fois'
        while (at > 0 && (terms[at].tags.has('Adverb') || (wordOf(terms[at]) === 'fois' && terms[at - 1].tags.has('Value')) || (terms[at].tags.has('Value') && wordOf(terms[at + 1]) === 'fois'))) {
          at -= 1
        }
        const verb = terms[at]
        if (verb.tags.has('Verb') && !verb.tags.has('Copula') && !linking.test(wordOf(verb)) && !verb.tags.has('Auxiliary')) {
          unTag([term], 'Adjective', tagSet)
          tag(term, 'Adverb', 'verb-flat-adverb')
        }
      }

      // --- a language - 'tu parles très bien français', 'en anglais'
      if (term.tags.has('MaleAdjective') && !term.tags.has('PluralAdjective') && before && (!after || endsClause(term) || !isNounLike(after))) {
        let at = i - 1
        // 'elle parle anglais et français'
        while (at > 1 && /^(et|ou)$/.test(wordOf(terms[at])) && terms[at - 1].tags.has('MaleNoun') && !terms[at - 1].tags.has('PluralNoun')) {
          at -= 2
        }
        // over the adverbs, and an inverted subject - 'parlez-vous bien anglais'
        while (at > 0 && !endsClause(terms[at]) && (terms[at].tags.has('Adverb') || (hyphenated(terms[at - 1]) && (inverted.has(wordOf(terms[at])) || wordOf(terms[at]) === 't')))) {
          at -= 1
        }
        const verb = terms[at]
        const isSpoken = verb.tags.has('Verb') && languageVerbs.test(wordOf(verb))
        const inLanguage = wordOf(before) === 'en' && before.tags.has('Preposition')
        if ((isSpoken || inLanguage) && /(ais|ois|ien|and|ol|ec|on|be|se|que|an|in|ain)$/.test(str)) {
          unTag([term], 'Adjective', tagSet)
          tag(term, ['Noun', 'MaleNoun', 'Singular'], 'spoken-language')
        }
      }

      // --- an adjective with an article, and no noun after it - 'son exposé', 'du patient', 'les joueurs s'entraînent'
      if (term.tags.has('Adjective') && before && !endsClause(before) && !isTitled(term, i)) {
        const beforeWord = wordOf(before)
        const isCount = before.tags.has('Value') && !before.tags.has('Ordinal') && !before.tags.has('Date')
        let headed = before.tags.has('Determiner') || before.tags.has('Possessive') || isCount || beforeWord === 'du' || beforeWord === 'des'
        // the adjectives after it - and is there a noun, at the end of them?
        let at = i + 1
        while (terms[at] && !endsClause(terms[at - 1]) && terms[at].tags.has('Adjective')) {
          at += 1
        }
        const hasNoun = terms[at] && !endsClause(terms[at - 1]) && isNounLike(terms[at])
        const hasAdjective = at > i + 1
        if (beforeWord === 'de' && before.tags.has('Preposition') && !takesDeAdjective.has(wordOf(terms[i - 2] || {}))) {
          // 'beaucoup de produits locaux', 'un cours de français' - but 'de nouveau', 'de bon matin'
          headed = hasAdjective || (languageEnd.test(str) && term.tags.has('MaleAdjective') && !beforeNoun.has(str) && terms[i - 2] && isNounLike(terms[i - 2]))
        }
        // 'un grand immeuble' is for the rule above, and 'le plus grand' has no article before it
        const isFirst = beforeNoun.has(str) && hasAdjective
        // 'un excellent vestiaire' - a known adjective, and then a guess from a word's ending
        const last = terms[at - 1]
        const lastWord = wordOf(last)
        const isGuess = at === i + 2 && adjForms[str] && !known(lastWord) && !adjForms[lastWord]
        if (headed && !hasNoun && !isFirst && isGuess && beforeWord !== 'de') {
          unTag([last], 'Adjective', tagSet)
          tag(last, 'Noun', 'article-adjective-guess')
        } else if (headed && !hasNoun && !isFirst) {
          const plural = /[sx]$/.test(str) && (isCount || /^(les|des|ces|mes|tes|ses|nos|vos|leurs|plusieurs|quelques|de)$/.test(beforeWord))
          unTag([term], 'Adjective', tagSet)
          tag(term, ['Noun', plural ? 'PluralNoun' : 'Singular'], 'article-adjective')
        }
      }

      // --- a noun that describes the one before it - 'le champ voisin', 'une robe rose'
      if (nounAdjectives.has(str) && term.tags.has('Noun') && !term.tags.has('Adjective') && before && !endsClause(before) && isNounLike(before) && !before.tags.has('ProperNoun')) {
        const closes = !after || endsClause(term) || after.tags.has('Preposition') || after.tags.has('Conjunction') || after.tags.has('Verb') || after.tags.has('Adverb')
        if (closes) {
          unTag([term], 'Noun', tagSet)
          tag(term, 'Adjective', 'noun-noun-adjective')
        }
      }
      // 'des tranches fines', 'un écran plat' - an adjective that a noun wins in the lexicon, after its noun
      // 'le courant passe', 'le suivant' - with an article, a preposition is the noun
      if (adjToo[str] && term.tags.has('Preposition') && before && !endsClause(before) && before.tags.has('Determiner') && (!after || endsClause(term) || after.tags.has('Verb') || after.tags.has('Preposition'))) {
        unTag([term], 'Preposition', tagSet)
        tag(term, ['Noun', 'Singular'], 'det-adjective-too')
      }
      // 'une idée vague.' - a verb-form too, when it ends the clause
      const isLast = !after || endsClause(term)
      const titledName = before && before.tags.has('ProperNoun') && isTitled(before, i - 1)
      if (adjToo[str] && !term.tags.has('Adjective') && (!term.tags.has('Verb') || isLast) && before && !endsClause(before) && isNounLike(before) && !titledName && !isTitled(term, i)) {
        const agrees = before.tags.has('PluralNoun') === /[sx]$/.test(str) || /[sx]$/.test(wordOf(before))
        if (term.tags.has('Verb') && agrees) {
          unTag([term], 'Verb', tagSet)
          toAdjective(term, 'noun-adjective-too')
        } else if (term.tags.has('Noun')) {
          const closes = !after || endsClause(term) || after.tags.has('Preposition') || after.tags.has('Conjunction') || after.tags.has('Verb') || after.tags.has('Adverb') || after.tags.has('Adjective')
          if (closes && agrees) {
            unTag([term], 'Noun', tagSet)
            toAdjective(term, 'noun-adjective-too')
          }
        } else if (agrees && (!after || endsClause(term) || after.tags.has('Conjunction') || after.tags.has('Verb'))) {
          // 'une réponse juste.', 'le mois suivant.' - an adverb or preposition with nothing after it
          ;['Preposition', 'Conjunction'].forEach(old => unTag([term], old, tagSet))
          toAdjective(term, 'noun-adjective-too')
        }
      }
      // 'les fines herbes', 'une brève visite' - and before its noun
      if (adjToo[str] && !term.tags.has('Adjective') && !term.tags.has('Verb') && before && after && !endsClause(term) && !endsClause(before) && (before.tags.has('Determiner') || before.tags.has('Possessive')) && isNounLike(after) && isKnownNoun(after) && /e?s$|e$/.test(str) && adjForms[str] === 'FemaleAdjective') {
        ;['Noun', 'Preposition', 'Conjunction'].forEach(old => unTag([term], old, tagSet))
        toAdjective(term, 'det-adjective-too-noun')
      }
      // --- a colour is a noun after 'en' - 'peint en jaune', 'en rouge et noir' - but 'une robe jaune'
      if (colours.has(str) && term.tags.has('Adjective') && before && !endsClause(before)) {
        const afterEn = wordOf(before) === 'en' && before.tags.has('Preposition')
        const afterColour = /^(et|ou)$/.test(wordOf(before)) && terms[i - 2] && colours.has(wordOf(terms[i - 2])) && terms[i - 2].tags.has('Noun') && terms[i - 3] && wordOf(terms[i - 3]) === 'en'
        // 'en rouge', but not 'en rouge vif' is fine, and not 'en bleu marine' - only a noun follows a real adjective
        const noNoun = !after || endsClause(term) || !isNounLike(after)
        if ((afterEn || afterColour) && noNoun) {
          unTag([term], 'Adjective', tagSet)
          tag(term, ['Noun', 'Singular'], 'en-colour')
        }
      }
      // 'les trottoirs abîmés', 'la lettre envoyée hier' - a participle, with its noun and no 'avoir'
      if (term.tags.has('PastParticiple') && !term.tags.has('Adjective') && !term.tags.has('Copula') && before && !endsClause(before) && isNounLike(before) && !isTitled(term, i)) {
        const agrees = before.tags.has('PluralNoun') === /s$/.test(str)
        if (agrees && /([éiu]|is|it|ert)e?s?$/.test(str)) {
          unTag([term], 'Verb', tagSet)
          toAdjective(term, 'noun-participle')
        }
      }

      // --- 'ce gros roman' - an article, and not 'ce qui', 'ce sont'
      if (str === 'ce' && term.tags.has('Pronoun') && after && !endsClause(term) && after.tags.has('Adjective') && terms[i + 2] && !endsClause(after) && isNounLike(terms[i + 2])) {
        tag(term, 'Determiner', 'ce-adjective-noun')
      }
      // 'sans aucun problème', 'aucune idée'
      if ((str === 'aucun' || str === 'aucune') && after && !endsClause(term) && (isNounLike(after) || after.tags.has('Adjective'))) {
        tag(term, 'Determiner', 'aucun-noun')
      }
      // 'plus tôt en hiver qu'en été' - a relative pronoun has its subject after it, not a preposition
      if ((str === 'que' || str === 'qu') && term.tags.has('Pronoun') && after && !endsClause(term) && after.tags.has('Preposition')) {
        unTag([term], 'Pronoun', tagSet)
        tag(term, 'Conjunction', 'que-preposition')
      }

      // --- 'personne ne répond'
      if (str === 'personne' && after && after.tags.has('Negative') && !(before && (before.tags.has('Determiner') || before.tags.has('Possessive')))) {
        tag(term, 'Pronoun', 'personne-ne')
      }
      // 'si grand', 'si bien' - but 'si tu veux'
      if (str === 'si' && after && !endsClause(term) && (after.tags.has('Adjective') || after.tags.has('Adverb'))) {
        unTag([term], 'Conjunction', tagSet)
        tag(term, 'Adverb', 'si-adjective')
      }
    })
  })
}
export default homographs
