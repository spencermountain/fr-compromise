// the left-right tagger - rules that change one term, by looking at the word or tag on either side of it.
// this is the same rule-format, and the same runner, as compromise's own 'left-right' tagger
// - it is copied here because compromise does not export it yet.
// this file has no language in it. the rules are in ./by-word.js and ./by-tag.js

// a neighbour is a word or a #Tag
const isContext = /^(?:#[A-Za-z][A-Za-z0-9]*|[\p{L}\p{N}][\p{L}\p{N}'’-]*)$/u
// an action is a #Tag to add, or a !#Tag to remove
const isAction = /^!?#[a-z][a-z0-9]*$/i

// 'foo', '#Noun', or '(foo|#Noun)' - these all describe one neighbour
const parseContext = function (str, fail) {
  const isList = str.startsWith('(') && str.endsWith(')')
  const list = isList ? str.slice(1, -1).split('|') : [str]
  if ((isList && list.length < 2) || list.some(s => !isContext.test(s))) {
    fail()
  }
  const words = new Set()
  const tags = []
  list.forEach(s => {
    if (s.startsWith('#')) {
      tags.push(s.slice(1))
    } else {
      words.add(s)
    }
  })
  return { words, tags }
}

// turn '[left] _ [right] -> #Tag | !#Tag' into an object
const parse = function (key, str) {
  const fail = () => {
    throw new Error(`Invalid left-right rule for "${key}": ${str}. Expected "[left] _ [right] -> #Tag | !#Tag".`)
  }
  if (typeof str !== 'string') {
    fail()
  }
  const parts = str.split('->').map(s => s.trim())
  if (parts.length !== 2) {
    fail()
  }
  // every action is done, in this order
  const actions = parts[1].split('|').map(s => {
    s = s.trim()
    if (!isAction.test(s)) {
      fail()
    }
    return s.startsWith('!') ? { unTag: s.slice(2) } : { tag: s.slice(1) }
  })
  // '_' is our term, with one neighbour at most on each side
  const terms = parts[0].split(/\s+/)
  const index = terms.indexOf('_')
  if (index < 0 || index > 1 || terms.length - index > 2) {
    fail()
  }
  const rule = { actions, reason: str }
  if (index === 1) {
    let left = terms[0]
    if (left.startsWith('^')) {
      left = left.slice(1)
      // how far our term is from the start of its clause
      rule.start = left ? 1 : 0
    }
    if (left) {
      rule.pre = parseContext(left, fail)
    }
  }
  if (index < terms.length - 1) {
    let right = terms[index + 1]
    if (right.endsWith('$')) {
      right = right.slice(0, -1)
      // how far our term is from the end of its clause
      rule.end = right ? 1 : 0
    }
    if (right) {
      rule.post = parseContext(right, fail)
    }
  }
  return rule
}

// parse all the rules once, when the model loads.
// a key can be several words - 'foo|bar'
const compile = function (rules) {
  const out = {}
  Object.entries(rules).forEach(([key, list]) => {
    if (typeof list !== 'string' && !Array.isArray(list)) {
      throw new Error(`Left-right rules for "${key}" must be a string or an array.`)
    }
    const parsed = [list].flat().map(str => parse(key, str))
    key.split('|').forEach(k => {
      k = k.replace(/^#/, '')
      out[k] = out[k] || []
      out[k].push(...parsed)
    })
  })
  return out
}

// no context means anything can be on that side
const isMatch = function (term, context) {
  if (context === undefined) {
    return true
  }
  if (!term) {
    return false
  }
  // the 'à' of 'au'
  if (context.words.has(term.normal) || (term.machine && context.words.has(term.machine))) {
    return true
  }
  return context.tags.some(tag => term.tags.has(tag))
}

// find the rules in this list that fit the term at i
const collect = function (list, terms, i, todo) {
  for (let r = 0; r < list.length; r += 1) {
    const rule = list[r]
    if (rule.start !== undefined && i !== rule.start) {
      continue
    }
    if (rule.end !== undefined && i !== terms.length - 1 - rule.end) {
      continue
    }
    if (isMatch(terms[i - 1], rule.pre) && isMatch(terms[i + 1], rule.post)) {
      todo.push([terms[i], rule])
    }
  }
}

// go through the document once.
// every rule looks at the tags as they were, and then all the tagging is done at the end.
const leftRight = function (document, model, world) {
  const { byWord, byTag } = model
  const { setTag, unTag } = world.methods.one
  const todo = []
  document.forEach(terms => {
    for (let i = 0; i < terms.length; i += 1) {
      const term = terms[i]
      if (Object.hasOwn(byWord, term.normal)) {
        collect(byWord[term.normal], terms, i, todo)
      }
      // the 'le' of 'au'
      if (term.machine && term.machine !== term.normal && Object.hasOwn(byWord, term.machine)) {
        collect(byWord[term.machine], terms, i, todo)
      }
      term.tags.forEach(tag => {
        if (Object.hasOwn(byTag, tag)) {
          collect(byTag[tag], terms, i, todo)
        }
      })
    }
  })
  todo.forEach(([term, rule]) => {
    const reason = 'left-right: ' + rule.reason
    rule.actions.forEach(action => {
      if (action.unTag) {
        unTag([term], action.unTag, world.model.one.tagSet, reason)
      } else {
        setTag([term], action.tag, world, null, reason)
      }
    })
  })
}

export { compile, leftRight }
