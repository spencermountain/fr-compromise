import test from 'tape'
import nlp from '../../_lib.js'
const here = '[homographs] '
nlp.verbose(false)

// words with two readings, that their neighbours decide
test('homographs:', function (t) {
  const arr = [
    // 'entre' is a preposition, and a verb
    ['Un vieil homme calme entre.', '#Determiner #Adjective #Noun #Adjective #Verb'],
    ['Le chat entre par la fenêtre.', '#Determiner #Noun #Verb #Preposition #Determiner #Noun'],
    ['Le train entre en gare.', '#Determiner #Noun #Verb #Preposition #Noun'],
    ['Il marche entre les arbres.', '#Pronoun #Verb #Preposition #Determiner #Noun'],
    ['Le calme entre les repas est agréable.', '#Determiner #Noun #Preposition #Determiner #Noun #Copula #Adjective'],
    // 'du' is 'some', or 'de + le'
    ['Il joue du piano.', '#Pronoun #Verb #Preposition #Noun'],
    ['Elle joue de la guitare.', '#Pronoun #Verb #Preposition #Determiner #Noun'],
    ['Elle sert du café.', '#Pronoun #Verb #Determiner #Noun'],
    ['Il se sert du couteau.', '#Pronoun #Pronoun #Verb #Preposition #Noun'],
    ['Il vient du Canada.', '#Pronoun #Verb #Preposition #Noun'],
    ['Il mange du pain.', '#Pronoun #Verb #Determiner #Noun'],
    ['Il change des euros.', '#Pronoun #Verb #Determiner #Noun'],
    // 'mal' and 'peu' are adverbs, without an article
    ['La porte ferme mal.', '#Determiner #Noun #Verb #Adverb'],
    ['Elle dort mal.', '#Pronoun #Verb #Adverb'],
    ['Il parle peu.', '#Pronoun #Verb #Adverb'],
    ['Le mal est fait.', '#Determiner #Noun #Copula .'],
    ['Il a mal à la tête.', '#Pronoun #Verb #Noun #Preposition #Determiner #Noun'],
    // each clause has its own verb
    ['Il mange du pain et le chien court dans le jardin.', '#Pronoun #Verb #Determiner #Noun #Conjunction #Determiner #Noun #Verb #Preposition #Determiner #Noun'],
    ['Je pense que le chien court vite.', '#Pronoun #Verb #Conjunction #Determiner #Noun #Verb #Adverb'],
    ['Elle porte une robe et le garçon porte un chapeau.', '#Pronoun #Verb #Determiner #Noun #Conjunction #Determiner #Noun #Verb #Determiner #Noun'],
    [`L'homme qui porte un chapeau est mon oncle.`, '#Determiner #Noun #Pronoun #Verb #Determiner #Noun #Copula #Possessive #Noun'],
    ['Avec qui porte-t-il ce sac ?', '#Preposition . #Verb . #Pronoun #Determiner #Noun'],
    // 'le' is an article, or an object
    ['Tu peux le faire maintenant.', '#Pronoun #Verb #Pronoun #Infinitive #Adverb'],
    ['Tu peux le faire.', '#Pronoun #Verb #Pronoun #Infinitive'],
    // a guessed adjective, that has an article
    ['Elle range la vaisselle propre.', '#Pronoun #Verb #Determiner #Noun #Adjective'],
    ['La poubelle verte est pleine.', '#Determiner #Noun #Adjective #Copula #Adjective'],
    ['Une décision officielle.', '#Determiner #Noun #Adjective'],
    ['Il voit la ferme et la grange rouge.', '#Pronoun #Verb #Determiner #Noun #Conjunction #Determiner #Noun #Adjective'],
    ['Sa prunelle est noire.', '#Possessive #Noun #Copula #Adjective'],
    // a noun in -ée looks like a participle
    [`C'est une belle journée.`, '#Pronoun #Copula #Determiner #Adjective #Noun'],
    ['Une petite poupée cassée.', '#Determiner #Adjective #Noun #Adjective'],
    ['Elle est arrivée hier.', '#Pronoun . #PastParticiple #Date'],
    // 'neuf' is a number, and an adjective
    ['Il achète des meubles neufs.', '#Pronoun #Verb #Determiner #PluralNoun #Adjective'],
    ['Les repas sont prêts.', '#Determiner #PluralNoun #Copula #Adjective'],
    // a conjugated verb can't follow a preposition
    ['Il est en avance.', '#Pronoun #Copula #Preposition #Noun'],
    ['Il est de garde ce soir.', '#Pronoun #Copula #Preposition #Noun #Determiner #Noun'],
    ['Il en mange souvent.', '#Pronoun . #Verb #Adverb'],
    ['Il vient de partir.', '#Pronoun #Verb #Preposition #Infinitive'],
    // a language is a noun
    ['Elle parle anglais et français.', '#Pronoun #Verb #Noun #Conjunction #Noun'],
    ['Tu écris en français.', '#Pronoun #Verb #Preposition #Noun'],
    ['Un film français.', '#Determiner #Noun #Adjective'],
    // 'y' is a pronoun
    [`Il n'y a plus de lait.`, '#Pronoun #Negative #Pronoun #Verb #Adverb #Preposition #Noun'],
    [`J'y vais demain.`, '#Pronoun #Pronoun #Verb #Date'],
    // nouns that are only plural
    ['Ils voyagent sans bagages.', '#Pronoun #Verb #Preposition #PluralNoun'],
    ['Elle part en vacances.', '#Pronoun #Verb #Preposition #PluralNoun'],
    // phrases that used to tag each of their words as an adjective
    ['quand même', '#Conjunction .'],
    ['à la mode', '#Preposition #Determiner #Noun'],
    ['Une bague en or.', '#Determiner #Noun #Preposition #Noun'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    const tags = doc.json()[0].terms.map(term => term.tags[0])
    t.equal(doc.match(match).text(), doc.text(), here + `'${str}' - '${tags.join(', ')}'`)
  })
  t.end()
})
