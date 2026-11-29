import test from 'tape'
import nlp from '../../_lib.js'
const here = '[peut-être] '
nlp.verbose(false)

// 'peut-être' is one adverb, written as two words
test('peut-être:', function (t) {
  t.equal(nlp('peut-être demain').has('^#Adverb #Adverb demain'), true, here + 'both are adverbs')
  t.equal(nlp('peut-être demain').has('#Verb'), false, here + 'no verb')
  t.equal(nlp('il viendra peut-être').has('viendra #Adverb #Adverb$'), true, here + 'at the end')
  // with no hyphen, it is two verbs
  t.equal(nlp('il peut être malade').has('il #Verb #Infinitive'), true, here + 'il peut être')
  t.equal(nlp('il peut faire froid').has('peut #Infinitive'), true, here + 'il peut faire')
  t.end()
})
