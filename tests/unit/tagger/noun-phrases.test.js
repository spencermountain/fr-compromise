import test from 'tape'
import nlp from '../../_lib.js'
const here = '[noun-phrases] '
nlp.verbose(false)

// longer noun-phrases and verb-phrases, where a word's neighbours decide its tag
test('noun-phrases:', function (t) {
  const arr = [
    // a noun that is also a verb-form
    ['Il vient deux fois par semaine.', '#Pronoun #Verb #Value #Noun #Preposition #Noun'],
    ['La dernière fois était meilleure.', '#Determiner #Adjective #Noun #Copula #Adjective'],
    ['Le bureau est au troisième étage.', '#Determiner #Noun #Copula #Preposition #Determiner #Value #Noun'],
    ['La voiture est en panne.', '#Determiner #Noun #Copula #Preposition #Noun'],
    ['Il porte un pull en laine.', '#Pronoun #Verb #Determiner #Noun #Preposition #Noun'],
    ['Elle a eu une excellente note.', '#Pronoun #Verb #Verb #Determiner #Adjective #Noun'],
    ['Il note la date sur son carnet.', '#Pronoun #Verb #Determiner #Noun #Preposition #Possessive #Noun'],
    ['Elle visite un musée.', '#Pronoun #Verb #Determiner #Noun'],
    ['Marie danse très bien.', '#Noun #Verb #Adverb #Adverb'],
    // a plural noun wins over 'tu portes'
    ['Les élèves écoutent.', '#Determiner #PluralNoun #Verb'],
    ['Les deux rives de la ville sont belles.', '#Determiner #Value #PluralNoun #Preposition #Determiner #Noun #Copula #Adjective'],
    ['Tu portes une valise.', '#Pronoun #Verb #Determiner #Noun'],
    // nouns in -ier and -oir
    ['Le pompier monte sur le toit.', '#Determiner #Noun #Verb #Preposition #Determiner #Noun'],
    ['Il range son mouchoir dans le tiroir.', '#Pronoun #Verb #Possessive #Noun #Preposition #Determiner #Noun'],
    ['Elle veut étudier.', '#Pronoun #Verb #Infinitive'],
    // an infinitive that has an article is a noun
    ['Tu dois rendre ce devoir.', '#Pronoun #Verb #Infinitive #Determiner #Noun'],
    ['Elle a un joli sourire.', '#Pronoun #Verb #Determiner #Adjective #Noun'],
    ['Le prix du dîner est élevé.', '#Determiner #Noun #Preposition #Noun #Copula #Adjective'],
    // .. and a noun after a modal verb is an infinitive
    ['Les employés peuvent déjeuner ici.', '#Determiner #Noun #Verb #Infinitive #Adverb'],
    ['Je veux dîner tôt.', '#Pronoun #Verb #Infinitive #Adverb'],
    ['Le dîner est prêt.', '#Determiner #Noun #Copula #Adjective'],
    // 'été' is the summer, unless it follows 'avoir'
    ['Nous partons chaque été.', '#Pronoun #Verb #Determiner #Noun'],
    [`Il fait chaud en été.`, '#Pronoun #Verb #Adjective #Preposition #Noun'],
    [`Elle porte une robe d'été.`, '#Pronoun #Verb #Determiner #Noun #Preposition #Noun'],
    ['Il a été malade cet été.', '#Pronoun #Verb #Copula #Adjective #Determiner #Noun'],
    [`Elle n'a jamais été à Paris.`, '#Pronoun #Negative #Verb #Adverb #Copula #Preposition #Noun'],
    ['Ont-ils été sages ?', '#Verb #Pronoun #Copula #Adjective'],
    // 'cet' and 'ce' are articles
    ['Cet exercice est difficile.', '#Determiner #Noun #Copula #Adjective'],
    ['Il a lu ce gros roman.', '#Pronoun #Verb #Verb #Determiner #Adjective #Noun'],
    ['Ce sont mes amis.', '#Pronoun #Copula #Possessive #Noun'],
    // an object before 'avoir'
    [`Elle l'a rangé dans l'armoire.`, '#Pronoun #Pronoun #Verb #PastParticiple #Preposition #Determiner #Noun'],
    ['Il les a vus hier.', '#Pronoun #Pronoun #Verb #PastParticiple #Date'],
    // a participle after 'avoir', that the lexicon has as a noun or an adjective
    ['Ma collègue a envoyé le rapport.', '#Possessive #Noun #Verb #PastParticiple #Determiner #Noun'],
    ['La vendeuse nous a conseillé un vin.', '#Determiner #Noun #Pronoun #Verb #PastParticiple #Determiner #Noun'],
    ['Les élèves qui avaient gagné sont partis.', '#Determiner #Noun #Pronoun #Verb #PastParticiple #Verb #Verb'],
    ['Nos amis nous ont invités.', '#Possessive #Noun #Pronoun #Verb #PastParticiple'],
    ['Il a changé les freins et vérifié les pneus.', '#Pronoun #Verb #PastParticiple #Determiner #Noun #Conjunction #PastParticiple #Determiner #Noun'],
    [`Il n'y a plus de lait.`, '#Pronoun #Negative #Pronoun #Verb #Adverb #Preposition #Noun'],
    ['Elle a faim et soif.', '#Pronoun #Verb #Noun #Conjunction #Noun'],
    ['Il a une invitée ce soir.', '#Pronoun #Verb #Determiner #Noun #Determiner #Noun'],
    // a participle with its noun is an adjective
    ['Le maire répare les trottoirs abîmés.', '#Determiner #Noun #Verb #Determiner #Noun #Adjective'],
    ['La lettre envoyée hier est arrivée.', '#Determiner #Noun #Adjective #Date #Verb #Verb'],
    // the gerund, after 'en'
    ['Il a cassé un verre en faisant la vaisselle.', '#Pronoun #Verb #Verb #Determiner #Noun #Preposition #Verb #Determiner #Noun'],
    ['Elle chante en préparant le repas.', '#Pronoun #Verb #Preposition #Verb #Determiner #Noun'],
    ['Il travaille en restaurant.', '#Pronoun #Verb #Preposition #Noun'],
    // a verb after a longer subject
    ['La machine à laver fait un bruit étrange.', '#Determiner #Noun #Preposition #Infinitive #Verb #Determiner #Noun #Adjective'],
    ['Mon oncle fait griller des saucisses.', '#Possessive #Noun #Verb #Infinitive #Determiner #Noun'],
    ['La bibliothèque municipale prête des livres.', '#Determiner #Noun #Adjective #Verb #Determiner #Noun'],
    [`Le vieux fauteuil du salon grince quand on s'assoit.`, '#Determiner #Adjective #Noun #Preposition #Noun #Verb #Conjunction #Pronoun #Pronoun #Verb'],
    ['Le fait est connu.', '#Determiner #Noun #Copula #Adjective'],
    // an imperative, and its adverb
    ['Ferme bien la porte du garage.', '#Verb #Adverb #Determiner #Noun #Preposition #Noun'],
    ['Mets ton bonnet.', '#Verb #Possessive #Noun'],
    // 'du' and 'des' after an adverb
    ['Elle ajoute toujours du poivre.', '#Pronoun #Verb #Adverb #Determiner #Noun'],
    ['Il raconte souvent des histoires.', '#Pronoun #Verb #Adverb #Determiner #Noun'],
    // an adjective with an article, and no noun after it
    ['Il prépare son exposé.', '#Pronoun #Verb #Possessive #Noun'],
    [`L'infirmière soigne le pied du patient ce matin.`, '#Determiner #Noun #Verb #Determiner #Noun #Preposition #Noun #Determiner #Noun'],
    ['Il est très patient avec les enfants.', '#Pronoun #Copula #Adverb #Adjective #Preposition #Determiner #Noun'],
    [`Les joueurs s'entraînent.`, '#Determiner #Noun #Pronoun #Verb'],
    ['Elle prend un comprimé chaque matin.', '#Pronoun #Verb #Determiner #Noun #Determiner #Noun'],
    ['Le marché propose beaucoup de produits locaux.', '#Determiner #Noun #Verb #Adverb #Preposition #Noun #Adjective'],
    ['Le petit joli chat dort.', '#Determiner #Adjective #Adjective #Noun #Verb'],
    ['Il pleut de nouveau.', '#Pronoun #Verb #Preposition #Adjective'],
    ['Il y a quelque chose de nouveau.', '#Pronoun #Pronoun #Verb . #Noun #Preposition #Adjective'],
    // a language is a noun
    ['Ils suivent un cours de français.', '#Pronoun #Verb #Determiner #Noun #Preposition #Noun'],
    [`Je cherche un livre d'espagnol.`, '#Pronoun #Verb #Determiner #Noun #Preposition #Noun'],
    // adjectives that the lexicon has as a noun
    ['Les abeilles butinent les fleurs du champ voisin.', '#Determiner #Noun #Verb #Determiner #Noun #Preposition #Noun #Adjective'],
    ['Mon voisin est gentil.', '#Possessive #Noun #Copula #Adjective'],
    ['Je cherche un dictionnaire bilingue.', '#Pronoun #Verb #Determiner #Noun #Adjective'],
    ['Ils jouent le tournoi régional.', '#Pronoun #Verb #Determiner #Noun #Adjective'],
    // a verb-form after an article and its adjective, or a count, is a noun
    ['Sa signature est un bon signe.', '#Possessive #Noun #Copula #Determiner #Adjective #Noun'],
    ['Elle achète une grande marque.', '#Pronoun #Verb #Determiner #Adjective #Noun'],
    ['Il monte les trois marches.', '#Pronoun #Verb #Determiner #Value #PluralNoun'],
    ['Le petit mange.', '#Determiner #Noun #Verb'],
    ['La jeune garde le sac.', '#Determiner #Noun #Verb #Determiner #Noun'],
    // an object before an infinitive
    ['Elle parle bas pour ne pas le réveiller.', '#Pronoun #Verb #Adverb #Preposition #Negative #Adverb #Pronoun #Infinitive'],
    ['Il part sans les attendre.', '#Pronoun #Verb #Preposition #Pronoun #Infinitive'],
    ['Il vient pour le dîner.', '#Pronoun #Verb #Preposition #Determiner #Noun'],
    // a first-name needs its capital letter
    ['Le pompier monte sur le toit.', '#Determiner #Noun #Verb #Preposition #Determiner #Noun'],
    // 'en' is a pronoun before a verb, and a preposition before a noun
    ['Mon frère en parle souvent.', '#Possessive #Noun . #Verb #Adverb'],
    ['La machine est toujours en marche.', '#Determiner #Noun #Copula #Adverb #Preposition #Noun'],
    ['Les oiseaux chantent fort le matin.', '#Determiner #Noun #Verb #Adverb #Determiner #Noun'],
    ['Elle a un fort accent.', '#Pronoun #Verb #Determiner #Adjective #Noun'],
    // small words
    ['Ils sont partis sans aucun problème.', '#Pronoun #Verb #Verb #Preposition #Determiner #Noun'],
    ['Je ne trouve ni mon sac ni mes clés.', '#Pronoun #Negative #Verb #Conjunction #Possessive #Noun #Conjunction #Possessive #Noun'],
    [`Le soleil se couche plus tôt en hiver qu'en été.`, '#Determiner #Noun #Pronoun #Verb #Adverb #Adverb #Preposition #Noun #Conjunction #Preposition #Noun'],
    ['Elle gagnait trop peu.', '#Pronoun #Verb #Adverb #Adverb'],
    [`Voici votre carte d'embarquement.`, '. #Possessive #Noun #Preposition #Noun'],
    ['Ils travaillent dur pour réussir.', '#Pronoun #Verb #Adverb #Preposition #Infinitive'],
    ['Ce téléphone coûte deux fois plus cher que le mien.', '#Determiner #Noun #Verb #Value #Noun #Adverb #Adverb #Conjunction . .'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    const tags = doc.json()[0].terms.map(term => term.tags[0])
    t.equal(doc.match(match).text(), doc.text(), here + `'${str}' - '${tags.join(', ')}'`)
  })
  t.end()
})

// a partitive after a preposition, an adjective that a noun wins in the lexicon, and a colour after 'en'
test('partitives, second-adjectives and colours:', function (t) {
  const arr = [
    // 'de la' and 'de l'' are an article after 'avec', 'sans' ...
    [`Elle remplit la bouteille avec de l'eau fraîche.`, '#Pronoun #Verb #Determiner #Noun #Preposition #Determiner #Determiner #Noun #Adjective'],
    ['Il cuisine sans de la crème.', '#Pronoun #Verb #Preposition #Determiner #Determiner #Noun'],
    ['Il achète du beurre et de la farine.', '#Pronoun #Verb #Determiner #Noun #Conjunction #Determiner #Determiner #Noun'],
    // but not after a noun, or 'avant de'
    [`Le goût de l'eau est bon.`, '#Determiner #Noun #Preposition #Determiner #Noun #Copula #Adjective'],
    ['Le prix de la farine monte.', '#Determiner #Noun #Preposition #Determiner #Noun #Verb'],
    ['Avant de la voir, il a souri.', '#Preposition #Preposition #Pronoun #Verb #Pronoun #Verb #Verb'],
    // 'fin' is a noun, and an adjective
    ['Il coupe la viande en tranches fines.', '#Pronoun #Verb #Determiner #Noun #Preposition #Noun #Adjective'],
    ['Les fines herbes sont fraîches.', '#Determiner #Adjective #Noun #Copula #Adjective'],
    ['Un vin fin et léger.', '#Determiner #Noun #Adjective #Conjunction #Adjective'],
    ['La fin du film est triste.', '#Determiner #Noun #Preposition #Noun #Copula #Adjective'],
    ['Il parle de la fin.', '#Pronoun #Verb #Preposition #Determiner #Noun'],
    ['Il a un écran plat.', '#Pronoun #Verb #Determiner #Noun #Adjective'],
    ['Le plat du jour est bon.', '#Determiner #Noun #Preposition #Noun #Copula #Adjective'],
    ['Une brève visite suffit.', '#Determiner #Adjective #Noun #Verb'],
    [`C'est une réponse juste.`, '#Pronoun #Copula #Determiner #Noun #Adjective'],
    ['Il arrive juste à temps.', '#Pronoun #Verb #Adverb #Preposition #Noun'],
    ['Nous partons le mois suivant.', '#Pronoun #Verb #Determiner #Noun #Adjective'],
    ['Le mois suivant la fête.', '#Determiner #Noun #Preposition #Determiner #Noun'],
    ['La vie politique est dure.', '#Determiner #Noun #Adjective #Copula #Adjective'],
    ['Elle étudie la politique.', '#Pronoun #Verb #Determiner #Noun'],
    ['Une étude scientifique récente.', '#Determiner #Noun #Adjective #Adjective'],
    ['Les scientifiques travaillent.', '#Determiner #Noun #Verb'],
    ['Une idée vague.', '#Determiner #Noun #Adjective'],
    ['La vague arrive.', '#Determiner #Noun #Verb'],
    ['Le courant passe.', '#Determiner #Noun #Verb'],
    // a colour is a noun after 'en'
    ['Ils ont repeint les murs en jaune.', '#Pronoun #Verb #Verb #Determiner #Noun #Preposition #Noun'],
    ['Il est habillé en rouge et noir.', '#Pronoun #Verb . #Preposition #Noun #Conjunction #Noun'],
    ['Le jaune est joli.', '#Determiner #Noun #Copula #Adjective'],
    ['Elle porte une robe jaune.', '#Pronoun #Verb #Determiner #Noun #Adjective'],
    ['Le mur est jaune.', '#Determiner #Noun #Copula #Adjective'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    const tags = doc.json()[0].terms.map(term => term.tags[0])
    t.equal(doc.match(match).text(), doc.text(), here + `'${str}' - '${tags.join(', ')}'`)
  })
  // the feminine and plural of a short adjective are adjectives
  const forms = 'grosse basse grasse sèche vive douce fausse rousse fraîche longue nette molle folle vieille creuse précise acide double'
  forms.split(' ').forEach(str => {
    t.ok(nlp(str).has('#Adjective'), here + str)
  })
  t.end()
})

test('avoir and être, as helpers or as the verb:', function (t) {
  const arr = [
    // 'être' before a participle is a helper
    ['Elle est née en mars.', 'est', '#Auxiliary'],
    ['Ils sont arrivés hier soir.', 'sont', '#Auxiliary'],
    ["Elle s'est levée tôt.", 'est', '#Auxiliary'],
    ["Elle n'est pas partie.", 'est', '#Auxiliary'],
    ['Ils sont sortis hier.', 'sont', '#Auxiliary'],
    // ... and the verb, before an adjective or a noun
    ["C'est une partie du jeu.", 'est', '#Copula'],
    ['La sortie est fermée.', 'est', '#Copula'],
    ['Il est fatigué.', 'est', '#Copula'],
    ['Elle est médecin.', 'est', '#Copula'],
    // the passive
    ['Cette maison a été construite rapidement.', 'été', '#Auxiliary'],
    ['Cette maison a été construite rapidement.', 'construite', '#PastParticiple'],
    // 'avoir' before a participle is a helper
    ['Elle a acheté un livre.', 'a', '#Auxiliary'],
    ["Je n'ai jamais vu la mer.", 'ai', '#Auxiliary'],
    // ... and the verb, when it has something
    ['Il a vingt ans.', 'a', '#PresentTense'],
    ['Je pense que tu as raison.', 'as', '#PresentTense'],
    ["Il n'y a plus de lait.", 'a', '#PresentTense'],
    // an imperative is conjugated, not an infinitive
    ['Ferme la porte.', 'ferme', '#Imperative'],
    ['Donnez-moi votre adresse.', 'donnez', '#Imperative'],
    ['Ne touchez pas ce tableau.', 'touchez', '#Imperative'],
    ['Il ferme la porte.', 'ferme', '#PresentTense'],
  ]
  arr.forEach(function (a) {
    const [str, word, tag] = a
    // look at the term itself - "s'est" and "n'ai" are each two terms
    const term = nlp(str).docs.flat().find(o => (o.implicit || o.normal) === word)
    t.ok(term && term.tags.has(tag.replace('#', '')), `[verb-phrase] '${word}' is ${tag} in '${str}'`)
  })
  // none of these is an imperative, or an infinitive
  t.equal(nlp('Il ferme la porte.').has('#Imperative'), false, '[verb-phrase] il ferme is not imperative')
  t.equal(nlp('Ferme la porte.').has('#Infinitive'), false, '[verb-phrase] an imperative is not an infinitive')
  t.end()
})
