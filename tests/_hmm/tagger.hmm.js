import test from 'tape'
import nlp from '../_lib.js'
import { checkSpec } from 'compromise/shared'
nlp.plugin(checkSpec)
const here = '[hmm/tagger] '

// one sentence per line, with a tag (or 'A|B' for several) for each term
// - 'au' is two terms (à + le), and so are "j'ai", "c'est", 'partez-vous' and 'dix-huit'
const spec = `
`

test('tagger:', function (t) {
  nlp.assertSpec(t, spec, here)
  t.end()
})
