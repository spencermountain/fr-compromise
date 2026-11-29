import pipeline from './matches.js'
import verbPhrase from './verb-phrase.js'
let steps = null

// turn each list of rules into a net, only once
const compile = function (world) {
  return pipeline.map(step => (typeof step === 'function' ? step : world.methods.one.buildNet(step, world)))
}

const postTagger = function (view) {
  const { world, docs } = view
  const { methods } = world
  steps = steps || compile(world)
  steps.forEach(step => {
    // our hand-written steps
    if (typeof step === 'function') {
      step(view)
      return
    }
    // find all the matches of this net
    let found = methods.one.bulkMatch(docs, step, methods)
    // a rule can look around its match, before it is tagged
    found = found.filter(todo => {
      const [n, start, end] = todo.pointer
      return !todo.filter || todo.filter(docs[n], start, end)
    })
    methods.one.bulkTagger(found, docs, world)
    // .. and tidy-up the terms that it tagged
    found.forEach(todo => {
      if (todo.after) {
        const [n, start, end] = todo.pointer
        todo.after(docs[n].slice(start, end), world)
      }
    })
  })
  // once every other tag is settled
  verbPhrase(view)
  view.uncache()
  return view
}
export default postTagger
