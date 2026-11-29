// rules for one word, by the word or tag on either side of it.
// '_' is our word - '_ #Year -> #Month' means 'before a Year, tag this as a Month'
// the syntax is in ./README.md
export default {
  // 'sept' is the number 7, unless it sits in a date - 'le 5 [sept]', '[sept] 2019'
  sept: ['#NumericValue _ -> #Month', '_ #Year -> #Month'],

  // ==a word that is a noun, after its article==
  // 'le [son] est fort' - but 'son livre'
  son: ['(le|un|ce|du) _ -> !#Possessive | #Noun'],
  // 'le [pas] est lent' - but 'ne .. pas'
  pas: ['(le|un|ce|chaque) _ -> #Noun'],
  // 'le [car] est parti' - but 'car il pleut'
  car: ['(le|un|ce|du) _ -> #Noun'],
  // 'un [vers] de Hugo' - but 'vers la maison'
  vers: ['(un|ce|le|les|des|quelques) _ -> #Noun'],
  // 'le [bien] et le mal', 'faire le [bien]' - but 'le bien connu'
  bien: ['(le|du) _ (et|de|du|des|#Verb) -> #Noun', '(le|du) _ $ -> #Noun'],

  // ==pronouns==
  // 'je [leur] parle' - but 'leur maison'
  leur: ['(je|tu|il|elle|on|nous|vous|ils|elles|ne) _ #Verb -> !#Possessive | #Pronoun'],

  // ==set phrases==
  // '[tout] à fait', '[tout] de suite' - and 'il a [tout] mangé'
  tout: ['^ _ (à|de) -> #Adverb', '(ai|as|a|avons|avez|ont) _ -> #Adverb'],
  // 'à [peine] arrivé' - but 'la peine'
  peine: ['à _ -> #Adverb'],
  // 'tout [droit]' - but 'le droit'
  droit: ['tout _ -> #Adverb'],
  // 'tant [pis]'
  pis: ['tant _ -> #Adverb'],
  // 'nulle [part]', 'quelque [part]' - but 'il part'
  part: ['(nulle|quelque|autre) _ -> #Noun'],
  // 'la peine de [mort]', 'danger de [mort]' - but 'il est mort'
  mort: ['de _ -> #Noun'],
}
