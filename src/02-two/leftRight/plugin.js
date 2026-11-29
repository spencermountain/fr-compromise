import { compile, leftRight } from './_lib.js'
import byWord from './by-word.js'
import byTag from './by-tag.js'

// this is called by the postTagger, before its other rules
export default {
  model: {
    two: {
      leftRight: {
        byWord: compile(byWord),
        byTag: compile(byTag),
      },
    },
  },
  methods: {
    two: { leftRight },
  },
}
