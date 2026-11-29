import test from 'tape'
import nlp from '../../_lib.js'
const here = '[tagger/prototype-words] '

// words that are also properties of every javascript object
test('prototype-words', function (t) {
  const words = ['constructor', 'Constructor', 'toString', 'valueOf', 'hasOwnProperty', '__proto__']
  const frames = ['X', 'X methods:', 'X!', 'le X', 'je X', 'les X', 'deux X', 'il est X']
  words.forEach(word => {
    frames.forEach(frame => {
      const str = frame.replace('X', word)
      t.doesNotThrow(() => nlp(str), here + str)
      t.equal(nlp(str).text(), str, here + str + ' text')
    })
  })
  t.end()
})
