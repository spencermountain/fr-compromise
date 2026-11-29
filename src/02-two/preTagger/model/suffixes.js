const rb = 'Adverb'
const nn = 'Noun'
const vb = 'Verb'
const jj = 'Adjective'
const inf = 'Infinitive'
// const pres = 'PresentTense'


export default [
  null,
  null,
  {
    //2-letter
    ce: nn,//connaissance
    ge: nn,
    ie: nn,

    er: inf,
    ir: inf,
    ée: vb,
    és: vb,
    sé: vb,
    ré: vb,
    çu: vb,//conçu
    ra: vb,//faudra
    it: vb,//fournit
    ez: vb,//consultez

    if: jj,//descriptif
  },
  {
    //3-letter
    ité: nn, //qualité
    eur: nn,//directeur
    ces: nn,//connaissances
    // 'pompier', 'cahier', 'trottoir' - the verbs in -ier and -oir are in the lexicon
    ier: nn,
    oir: nn,

    ées: vb,//énoncées
    ait: vb,//devrait
    era: vb,//aidera
    ser: vb,//utiliser
    ter: vb,//adopter

    ive: jj, //
    ifs: jj, //relatifs
    ile: jj, //civile
    ale: jj, //nationale
    ble: jj, //capable
    aux: jj, //nationaux
    eux: jj, //précieux
    nte: jj, //différente
  },
  {
    //4-letter
    ment: rb,

    // 'vaisselle', 'poubelle', 'ficelle' - the adjectives in -elle are longer, below
    elle: nn,
    bles: jj,
    ales: jj,
    ique: jj,
    aire: jj,
    ives: jj,
    ntes: jj, //différentes

    sent: vb,//produisent

    sion: nn,//commission
    eurs: nn,//directeurs
    tion: nn,//amélioration
    ance: nn,//croissance
    euse: jj,//rigoureuse
    ouce: jj//douce
  },
  {
    //5-letter
    tions: nn,//améliorations
    ments: nn,//aliments
    sions: nn,//commissions

    aient: vb,//auraient
    arant: vb,//préparant
    irant: vb,//inspirant
    orant: vb,//élaborant
    urant: vb,//assurant
    trant: vb,//montrant
    llant: vb,//détaillant

    ouces: jj,//douces
    elles: nn,//poubelles
    uelle: jj,//actuelle
    ielle: jj,//officielle
    nelle: jj,//personnelle
    relle: jj,//naturelle
    iques: jj,
    aires: jj,
    euses: jj
  },
  {
    //6-letter
    uelles: jj,//actuelles
    ielles: jj,//officielles
    nelles: jj,//personnelles
    relles: jj,//naturelles
  },
  {
    //7-letter
  },
]