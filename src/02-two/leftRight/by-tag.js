// rules for any word that has this tag, by the word or tag on either side of it.
// '_' is our word - 'a _ -> #PastTense' means 'after the word "a", tag this as PastTense'
// the syntax is in ./README.md
export default {
  '#PresentTense': [
    // a verb after 'avoir' is its participle - 'ils ont [fini]'
    '(ai|as|a|avons|avez|ont) _ -> #PastTense',
  ],
}
