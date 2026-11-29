import test from 'tape'
import nlp from '../../_lib.js'
const here = '[adjectives] '
nlp.verbose(false)

test('adjective conjugate forms:', function (t) {
  // [male, female, plural, femalePlural]
  const arr = [
    ['petit', 'petite', 'petits', 'petites'],
    ['grand', 'grande', 'grands', 'grandes'],
    ['heureux', 'heureuse', 'heureux', 'heureuses'],
    ['beau', 'belle', 'beaux', 'belles'],
    ['nouveau', 'nouvelle', 'nouveaux', 'nouvelles'],
    ['vieux', 'vieille', 'vieux', 'vieilles'],
    ['blanc', 'blanche', 'blancs', 'blanches'],
    ['actif', 'active', 'actifs', 'actives'],
    ['bon', 'bonne', 'bons', 'bonnes'],
    ['gentil', 'gentille', 'gentils', 'gentilles'],
    ['italien', 'italienne', 'italiens', 'italiennes'],
    ['long', 'longue', 'longs', 'longues'],
    ['premier', 'première', 'premiers', 'premières'],
    ['doux', 'douce', 'doux', 'douces'],
    ['public', 'publique', 'publics', 'publiques'],
    ['sec', 'sèche', 'secs', 'sèches'],
    ['frais', 'fraîche', 'frais', 'fraîches'],
    // the masculine already ends in -s or -x ('frais' is the odd one)
    ['français', 'française', 'français', 'françaises'],
    ['anglais', 'anglaise', 'anglais', 'anglaises'],
    ['mauvais', 'mauvaise', 'mauvais', 'mauvaises'],
    ['japonais', 'japonaise', 'japonais', 'japonaises'],
    ['épais', 'épaisse', 'épais', 'épaisses'],
    ['gros', 'grosse', 'gros', 'grosses'],
    ['bas', 'basse', 'bas', 'basses'],
    ['gris', 'grise', 'gris', 'grises'],
    ['chinois', 'chinoise', 'chinois', 'chinoises'],
    ['divers', 'diverse', 'divers', 'diverses'],
    ['roux', 'rousse', 'roux', 'rousses'],
    ['faux', 'fausse', 'faux', 'fausses'],
    ['sérieux', 'sérieuse', 'sérieux', 'sérieuses'],
    // -eur
    ['menteur', 'menteuse', 'menteurs', 'menteuses'],
    ['protecteur', 'protectrice', 'protecteurs', 'protectrices'],
    ['meilleur', 'meilleure', 'meilleurs', 'meilleures'],
    // irregular
    ['mou', 'molle', 'mous', 'molles'],
    ['fou', 'folle', 'fous', 'folles'],
    ['nul', 'nulle', 'nuls', 'nulles'],
    ['banal', 'banale', 'banals', 'banales'],
    // already ends in -e
    ['rouge', 'rouge', 'rouges', 'rouges'],
  ]
  arr.forEach(function (a) {
    const o = nlp(a[0]).adjectives().conjugate()[0] || {}
    t.deepEqual([o.male, o.female, o.plural, o.femalePlural], a, here + a[0])
  })
  t.end()
})

test('adjective conjugate from inflected form:', function (t) {
  const arr = [
    ['elles sont petites', 'petit'],
    ['elles sont belles', 'beau'],
    ['elles sont heureuses', 'heureux'],
    ['elle est blanche', 'blanc'],
    ['elle est gentille', 'gentil'],
    ['ils sont nouveaux', 'nouveau'],
    ['elle est française', 'français'],
    ['elles sont anglaises', 'anglais'],
    ['elle est mauvaise', 'mauvais'],
    ['la soupe est épaisse', 'épais'],
    ['ils sont gros', 'gros'],
    ['elle est molle', 'mou'],
    ['elle est fraîche', 'frais'],
    ['elle est sérieuse', 'sérieux'],
    ['elle est menteuse', 'menteur'],
    ['elle est grave', 'grave'],
  ]
  arr.forEach(function (a) {
    const [str, male] = a
    const res = nlp(str).adjectives().conjugate()
    t.equal(res.length, 1, here + 'one adjective: ' + str)
    t.equal((res[0] || {}).male, male, here + str)
  })
  t.end()
})

// words the model has never seen - the suffix decides
test('adjective conjugate unknown words:', function (t) {
  const { conjugate, fromFemale, fromPlural, fromFemalePlural } = nlp.methods().two.transform.adjective
  const arr = [
    ['milanais', 'milanaise', 'milanais', 'milanaises'],
    ['togolais', 'togolaise', 'togolais', 'togolaises'],
    ['bavarois', 'bavaroise', 'bavarois', 'bavaroises'],
    ['fiévreux', 'fiévreuse', 'fiévreux', 'fiévreuses'],
    ['pluvieux', 'pluvieuse', 'pluvieux', 'pluvieuses'],
    ['péruvien', 'péruvienne', 'péruviens', 'péruviennes'],
    ['pensif', 'pensive', 'pensifs', 'pensives'],
    ['hivernal', 'hivernale', 'hivernaux', 'hivernales'],
    ['printanier', 'printanière', 'printaniers', 'printanières'],
    ['bagarreur', 'bagarreuse', 'bagarreurs', 'bagarreuses'],
    ['accusateur', 'accusatrice', 'accusateurs', 'accusatrices'],
  ]
  arr.forEach(function (a) {
    const o = conjugate(a[0])
    t.deepEqual([o.male, o.female, o.plural, o.femalePlural], a, here + a[0])
    // and back again
    t.equal(fromFemale(a[1]), a[0], here + 'fromFemale ' + a[1])
    t.equal(fromPlural(a[2]), a[0], here + 'fromPlural ' + a[2])
    t.equal(fromFemalePlural(a[3]), a[0], here + 'fromFemalePlural ' + a[3])
  })
  t.end()
})

// 'gros' and 'français' are singular, until something says otherwise
test('adjectives in -s are not always plural:', function (t) {
  t.equal(nlp('un gros chien').has('#PluralAdjective'), false, here + 'un gros chien')
  t.equal(nlp('un film français').has('#PluralAdjective'), false, here + 'un film français')
  t.equal(nlp('il est heureux').has('#PluralAdjective'), false, here + 'il est heureux')
  t.equal(nlp('de gros chiens').has('#PluralAdjective'), true, here + 'de gros chiens')
  t.equal(nlp('des films français').has('#PluralAdjective'), true, here + 'des films français')
  t.equal(nlp('ils sont heureux').has('#PluralAdjective'), true, here + 'ils sont heureux')
  t.end()
})

test('adjectives nth + empty:', function (t) {
  const doc = nlp('la petite maison est grande')
  t.deepEqual(doc.adjectives().out('array'), ['petite', 'grande'], here + 'finds both')
  t.equal(doc.adjectives(0).text(), 'petite', here + 'nth 0')
  t.equal(doc.adjectives(1).text(), 'grande', here + 'nth 1')
  t.equal(doc.adjectives(9).found, false, here + 'missing nth')
  t.equal(doc.adjectives().conjugate().length, 2, here + 'conjugate all')
  t.equal(doc.adjectives().conjugate(1)[0].male, 'grand', here + 'conjugate(1)')
  t.deepEqual(doc.adjectives().conjugate(9), [], here + 'conjugate(9)')
  // conjugate() doesn't change the document
  t.equal(doc.text(), 'la petite maison est grande', here + 'no side-effects')

  t.equal(nlp('le chat dort').adjectives().found, false, here + 'no adjectives')
  t.deepEqual(nlp('le chat dort').adjectives().conjugate(), [], here + 'conjugate none')
  t.deepEqual(nlp('').adjectives().conjugate(), [], here + 'empty document')
  t.end()
})
