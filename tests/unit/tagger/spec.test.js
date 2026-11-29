// lines that have been fixed, moved here from tests/_hmm/tagger.hmm.js by `pnpm spec:promote`
import test from 'tape'
import nlp from '../../_lib.js'
import { checkSpec } from 'compromise/shared'
nlp.plugin(checkSpec)
const here = '[tagger/spec] '

// one sentence per line, with a tag (or 'A|B' for several) for each term
// - 'au' is two terms (à + le), and so are "j'ai", "c'est", 'partez-vous' and 'dix-huit'
const spec = `
# simple present-tense
Le chat dort sur le canapé. {Det,Noun,Pres,Prep,Det,Noun} # The cat sleeps on the couch.
La petite fille mange une pomme rouge. {Det,Adj,Noun,Pres,Det,Noun,Adj} # The little girl eats a red apple.
Nous habitons dans une grande maison. {Pronoun,Pres,Prep,Det,Adj,Noun} # We live in a big house.
Il pleut souvent en automne. {Pronoun,Pres,Adv,Prep,Noun} # It often rains in autumn.
Mon frère travaille à Paris. {Poss,Noun,Pres,Prep,City} # My brother works in Paris.
Les enfants jouent dans le jardin. {Det,Plural,Pres,Prep,Det,Noun} # The children play in the garden.
Tu parles très bien français. {Pronoun,Pres,Adv,Adv,Noun} # You speak French very well.
Le train arrive à midi. {Det,Noun,Pres,Prep,Noun} # The train arrives at noon.
Ma mère prépare le dîner. {Poss,Noun,Pres,Det,Noun} # My mother prepares dinner.
Le soleil brille aujourd'hui. {Det,Noun,Pres,Date} # The sun is shining today.
Les oiseaux chantent le matin. {Det,Plural,Pres,Det,Noun} # The birds sing in the morning.
Elle lit un roman intéressant. {Pronoun,Pres,Det,Noun,Adj} # She reads an interesting novel.
Le professeur explique la leçon. {Det,Noun,Pres,Det,Noun} # The teacher explains the lesson.
Les étudiants écoutent attentivement. {Det,Plural,Pres,Adv} # The students listen carefully.
Mon père conduit lentement. {Poss,Noun,Pres,Adv} # My father drives slowly.
Le chien court dans le parc. {Det,Noun,Pres,Prep,Det,Noun} # The dog runs in the park.
Elle porte une robe bleue. {Pronoun,Pres,Det,Noun,Adj} # She wears a blue dress.
Ils habitent près de la gare. {Pronoun,Pres,Adv,Prep,Det,Noun} # They live near the train station.
Le vent souffle fort. {Det,Noun,Pres,Adv} # The wind blows hard.
La neige tombe doucement. {Det,Noun,Pres,Adv} # The snow falls gently.
Mon ami habite à Montréal. {Poss,Noun,Pres,Prep,City} # My friend lives in Montreal.
Leur chien aboie toujours. {Poss,Noun,Pres,Adv} # Their dog always barks.
Le vieux pont traverse la rivière. {Det,Adj,Noun,Pres,Det,Noun} # The old bridge crosses the river.
Une jeune femme attend le bus. {Det,Adj,Noun,Pres,Det,Noun} # A young woman waits for the bus.
Les grands arbres cachent la maison. {Det,Adj,Plural,Pres,Det,Noun} # The tall trees hide the house.
Elle écrit une longue lettre. {Pronoun,Pres,Det,Adj,Noun} # She writes a long letter.
Je cherche mes lunettes. {Pronoun,Pres,Poss,Plural} # I am looking for my glasses.
Le marché ouvre tôt le samedi. {Det,Noun,Pres,Adv,Det,WeekDay} # The market opens early on Saturdays.
Elle parle avec son voisin. {Pronoun,Pres,Prep,Poss,Noun} # She talks with her neighbour.
Le garçon court vers l'école. {Det,Noun,Pres,Prep,Det,Noun} # The boy runs toward the school.
Ils voyagent sans bagages. {Pronoun,Pres,Prep,Plural} # They travel without luggage.
Ces chaussures coûtent trop cher. {Det,Plural,Pres,Adv,Adv} # These shoes cost too much.
Tout le monde aime la musique. {Det,Det,Noun,Pres,Det,Noun} # Everybody loves music.

# copula + adjective
Cette voiture est très rapide. {Det,Noun,Copula,Adv,Adj} # This car is very fast.
Je suis très fatigué ce soir. {Pronoun,Copula,Adv,Adj,Det,Noun} # I am very tired tonight.
Marie et Paul sont mariés. {Person,Conj,Person,Copula,Adj} # Marie and Paul are married.
Le Canada est un grand pays. {Det,Country,Copula,Det,Adj,Noun} # Canada is a big country.
Les voisins sont vraiment gentils. {Det,Plural,Copula,Adv,Adj} # The neighbours are really kind.
Ce gâteau est délicieux. {Det,Noun,Copula,Adj} # This cake is delicious.
Les fleurs sont belles au printemps. {Det,Plural,Copula,Adj,Prep,Det,Noun} # The flowers are beautiful in spring.
C'est le meilleur restaurant de la ville. {Pronoun,Copula,Det,Adj,Noun,Prep,Det,Noun} # It is the best restaurant in town.
Il fait froid en hiver. {Pronoun,Pres,Adj,Prep,Noun} # It is cold in winter.

# comparisons
Elle chante mieux que sa sœur. {Pronoun,Pres,Adv,Conj,Poss,Noun} # She sings better than her sister.
Elle est plus grande que moi. {Pronoun,Copula,Adv,Adj,Conj,Pronoun} # She is taller than me.

# passé composé
Elle a acheté un nouveau livre. {Pronoun,Aux,PastParticiple,Det,Adj,Noun} # She bought a new book.
Ils ont fini leurs devoirs. {Pronoun,Aux,PastParticiple,Poss,Plural} # They finished their homework.
Il a oublié ses clés. {Pronoun,Aux,PastParticiple,Poss,Plural} # He forgot his keys.
Nous avons regardé un bon film. {Pronoun,Aux,PastParticiple,Det,Adj,Noun} # We watched a good movie.
Nous avons acheté cinq pommes. {Pronoun,Aux,PastParticiple,Card,Plural} # We bought five apples.
Notre équipe a gagné le match. {Poss,Noun,Aux,PastParticiple,Det,Noun} # Our team won the game.

# imperfect, future and conditional
Nous étions heureux ensemble. {Pronoun,Copula|Imperfect,Adj,Adv} # We were happy together.
Le premier jour était difficile. {Det,Ord,Noun,Copula|Imperfect,Adj} # The first day was difficult.
Le médecin viendra demain matin. {Det,Noun,Fut,Date,Noun} # The doctor will come tomorrow morning.
Je te verrai lundi. {Pronoun,Pronoun,Fut,WeekDay} # I will see you on Monday.
Nous partirons après le déjeuner. {Pronoun,Fut,Prep,Det,Noun} # We will leave after lunch.
Je voudrais un café noir. {Pronoun,ConditionalVerb,Det,Noun,Adj} # I would like a black coffee.

# verb + infinitive
Vous pouvez ouvrir la fenêtre. {Pronoun,Pres,Inf,Det,Noun} # You can open the window.
Nous allons visiter le musée demain. {Pronoun,Pres,Inf,Det,Noun,Date} # We are going to visit the museum tomorrow.
Tu dois finir ton travail. {Pronoun,Pres,Inf,Poss,Noun} # You must finish your work.
Il faut manger des légumes. {Pronoun,Pres,Inf,Det,Plural} # One must eat vegetables.
Je vais chercher du pain. {Pronoun,Pres,Inf,Det,Noun} # I am going to get some bread.
Elle veut apprendre le piano. {Pronoun,Pres,Inf,Det,Noun} # She wants to learn the piano.
Nous aimons beaucoup voyager. {Pronoun,Pres,Adv,Inf} # We really like to travel.
Tu peux le faire maintenant. {Pronoun,Pres,Pronoun,Inf,Adv} # You can do it now.

# partitive articles
Il boit du thé chaud. {Pronoun,Pres,Det,Noun,Adj} # He drinks hot tea.

# object and reflexive pronouns
Les enfants se lavent les mains. {Det,Plural,Pronoun,Pres,Det,Plural} # The children wash their hands.
Je me souviens de ce jour. {Pronoun,Pronoun,Pres,Prep,Det,Noun} # I remember that day.
Nous nous promenons souvent ici. {Pronoun,Pronoun,Pres,Adv,Adv} # We often walk here.
Il lui a donné un cadeau. {Pronoun,Pronoun,Aux,PastParticiple,Det,Noun} # He gave him a gift.
Je les ai vus hier. {Pronoun,Pronoun,Aux,PastParticiple,Date} # I saw them yesterday.
Elle nous a invités. {Pronoun,Pronoun,Aux,PastParticiple} # She invited us.

# negation
Je ne comprends pas cette question. {Pronoun,Neg,Pres,Adv,Det,Noun} # I do not understand this question.
Je n'ai jamais vu la mer. {Pronoun,Neg,Aux,Adv,PastParticiple,Det,Noun} # I have never seen the sea.
Personne ne répond au téléphone. {Pronoun,Neg,Pres,Prep,Det,Noun} # Nobody answers the phone.
Le bébé dort déjà. {Det,Noun,Pres,Adv} # The baby is already sleeping.

# questions
Où est la bibliothèque ? {QuestionWord,Copula,Det,Noun} # Where is the library?
Quand partez-vous en vacances ? {QuestionWord,Pres,Pronoun,Prep,Plural} # When are you leaving on holiday?
Pourquoi pleures-tu ? {QuestionWord,Pres,Pronoun} # Why are you crying?
Comment allez-vous ? {QuestionWord,Pres,Pronoun} # How are you?
Qui a mangé le gâteau ? {QuestionWord,Aux,PastParticiple,Det,Noun} # Who ate the cake?
Bonjour, comment vas-tu ? {Expression,QuestionWord,Pres,Pronoun} # Hello, how are you?

# imperatives
Merci beaucoup pour votre aide. {Expression,Adv,Prep,Poss,Noun} # Thank you very much for your help.

# numbers and times
Le film commence à vingt heures. {Det,Noun,Pres,Prep,Card,Plural} # The movie starts at eight p.m.
La boulangerie ferme à dix-huit heures. {Det,Noun,Pres,Prep,Card,Card,Plural} # The bakery closes at six p.m.

# subordinate and relative clauses
Si tu veux, nous pouvons partir. {Conj,Pronoun,Pres,Pronoun,Pres,Inf} # If you want, we can leave.
Il travaille parce qu'il aime son métier. {Pronoun,Pres,Conj,Conj,Pronoun,Pres,Poss,Noun} # He works because he loves his job.
Le livre que tu lis est ancien. {Det,Noun,Pronoun,Pronoun,Pres,Copula,Adj} # The book that you are reading is old.
La femme dont je parle est avocate. {Det,Noun,Pronoun,Pronoun,Pres,Copula,Noun} # The woman I am talking about is a lawyer.

# ===== base tags only, from here down =====

# at home
Je me réveille à sept heures. {Noun,Noun,Vb,Prep,Val,Noun} # I wake up at seven o'clock.
Elle prend une douche chaude. {Noun,Vb,Det,Noun,Adj} # She takes a hot shower.
Nous prenons le petit déjeuner ensemble. {Noun,Vb,Det,Adj,Noun,Adv} # We have breakfast together.
Il range sa chambre. {Noun,Vb,Poss,Noun} # He tidies his bedroom.
La cuisine est propre. {Det,Noun,Vb,Adj} # The kitchen is clean.
Le salon est très grand. {Det,Noun,Vb,Adv,Adj} # The living room is very big.
Tu fermes les volets. {Noun,Vb,Det,Noun} # You close the shutters.
Mon lit est confortable. {Poss,Noun,Vb,Adj} # My bed is comfortable.
Elle nettoie la salle de bain. {Noun,Vb,Det,Noun,Prep,Noun} # She cleans the bathroom.
Nous regardons la télévision le soir. {Noun,Vb,Det,Noun,Det,Noun} # We watch television in the evening.
Je fais la vaisselle. {Noun,Vb,Det,Noun} # I do the dishes.
Il allume la lampe. {Noun,Vb,Det,Noun} # He turns on the lamp.
Les clés sont sur la table. {Det,Noun,Vb,Prep,Det,Noun} # The keys are on the table.
Elle arrose les plantes. {Noun,Vb,Det,Noun} # She waters the plants.
Le réveil sonne trop tôt. {Det,Noun,Vb,Adv,Adv} # The alarm clock rings too early.
Nous dormons bien ici. {Noun,Vb,Adv,Adv} # We sleep well here.
Tu ranges tes vêtements dans le placard. {Noun,Vb,Poss,Noun,Prep,Det,Noun} # You put your clothes in the closet.
La porte est ouverte. {Det,Noun,Vb,Adj} # The door is open.
Le jardin est petit mais joli. {Det,Noun,Vb,Adj,Conj,Adj} # The garden is small but pretty.
Je lave mes cheveux. {Noun,Vb,Poss,Noun} # I wash my hair.
Il se brosse les dents. {Noun,Noun,Vb,Det,Noun} # He brushes his teeth.
Elle s'habille rapidement. {Noun,Noun,Vb,Adv} # She gets dressed quickly.
Nous mangeons dans la cuisine. {Noun,Vb,Prep,Det,Noun} # We eat in the kitchen.
Le frigo est vide. {Det,Noun,Vb,Adj} # The fridge is empty.
Les murs sont blancs. {Det,Noun,Vb,Adj} # The walls are white.
Ils repeignent le plafond. {Noun,Vb,Det,Noun} # They are repainting the ceiling.
Le canapé est neuf. {Det,Noun,Vb,Adj} # The couch is new.
Je passe l'aspirateur. {Noun,Vb,Det,Noun} # I vacuum.
Elle fait son lit chaque matin. {Noun,Vb,Poss,Noun,Det,Noun} # She makes her bed every morning.
Le chauffage fonctionne bien. {Det,Noun,Vb,Adv} # The heating works well.
Tu éteins la lumière. {Noun,Vb,Det,Noun} # You turn off the light.
Nous louons un appartement. {Noun,Vb,Det,Noun} # We rent an apartment.
L'escalier est étroit. {Det,Noun,Vb,Adj} # The staircase is narrow.
Le voisin frappe à la porte. {Det,Noun,Vb,Prep,Det,Noun} # The neighbour knocks on the door.
Il répare le robinet. {Noun,Vb,Det,Noun} # He fixes the tap.

# food and cooking
Je coupe les oignons. {Noun,Vb,Det,Noun} # I chop the onions.
Elle prépare une soupe. {Noun,Vb,Det,Noun} # She makes a soup.
Le pain est frais. {Det,Noun,Vb,Adj} # The bread is fresh.
Nous buvons un jus d'orange. {Noun,Vb,Det,Noun,Prep,Noun} # We drink an orange juice.
Il ajoute du sel. {Noun,Vb,Det,Noun} # He adds some salt.
La soupe est trop chaude. {Det,Noun,Vb,Adv,Adj} # The soup is too hot.
Tu aimes le chocolat. {Noun,Vb,Det,Noun} # You like chocolate.
Les tomates sont mûres. {Det,Noun,Vb,Adj} # The tomatoes are ripe.
Elle mange une salade verte. {Noun,Vb,Det,Noun,Adj} # She eats a green salad.
Ce fromage est excellent. {Det,Noun,Vb,Adj} # This cheese is excellent.
Nous commandons une pizza. {Noun,Vb,Det,Noun} # We order a pizza.
Le serveur apporte la carte. {Det,Noun,Vb,Det,Noun} # The waiter brings the menu.
Je mélange la farine et le sucre. {Noun,Vb,Det,Noun,Conj,Det,Noun} # I mix the flour and the sugar.
Le four est chaud. {Det,Noun,Vb,Adj} # The oven is hot.
Ils goûtent le vin rouge. {Noun,Vb,Det,Noun,Adj} # They taste the red wine.
La viande cuit lentement. {Det,Noun,Vb,Adv} # The meat cooks slowly.
Tu bois ton café sans sucre. {Noun,Vb,Poss,Noun,Prep,Noun} # You drink your coffee without sugar.
Elle achète des fruits au marché. {Noun,Vb,Det,Noun,Prep,Det,Noun} # She buys fruit at the market.
Le repas était délicieux. {Det,Noun,Vb,Adj} # The meal was delicious.
Il épluche les pommes de terre. {Noun,Vb,Det,Noun,Prep,Noun} # He peels the potatoes.
Le beurre fond dans la poêle. {Det,Noun,Vb,Prep,Det,Noun} # The butter melts in the pan.
Je préfère le poisson. {Noun,Vb,Det,Noun} # I prefer fish.
La boulangère vend des croissants. {Det,Noun,Vb,Det,Noun} # The baker sells croissants.
Les enfants adorent les glaces. {Det,Noun,Vb,Det,Noun} # The children love ice cream.
Elle verse le lait dans un bol. {Noun,Vb,Det,Noun,Prep,Det,Noun} # She pours the milk into a bowl.
Le riz est prêt. {Det,Noun,Vb,Adj} # The rice is ready.
Nous dînons à huit heures. {Noun,Vb,Prep,Val,Noun} # We have dinner at eight o'clock.
Tu mets la table. {Noun,Vb,Det,Noun} # You set the table.
Le cuisinier sort le gâteau. {Det,Noun,Vb,Det,Noun} # The cook takes out the cake.
Il mange trop vite. {Noun,Vb,Adv,Adv} # He eats too fast.
Je bois un verre de lait. {Noun,Vb,Det,Noun,Prep,Noun} # I drink a glass of milk.
Le restaurant est complet. {Det,Noun,Vb,Adj} # The restaurant is full.
Nous partageons un dessert. {Noun,Vb,Det,Noun} # We share a dessert.
Le thé est encore chaud. {Det,Noun,Vb,Adv,Adj} # The tea is still hot.
La sauce est trop salée. {Det,Noun,Vb,Adv,Adj} # The sauce is too salty.

# work
Je travaille dans un bureau. {Noun,Vb,Prep,Det,Noun} # I work in an office.
Elle envoie un courriel. {Noun,Vb,Det,Noun} # She sends an email.
Le directeur signe le contrat. {Det,Noun,Vb,Det,Noun} # The director signs the contract.
Nous avons une réunion importante. {Noun,Vb,Det,Noun,Adj} # We have an important meeting.
La secrétaire imprime le document. {Det,Noun,Vb,Det,Noun} # The secretary prints the document.
Tu écris un rapport. {Noun,Vb,Det,Noun} # You write a report.
Les employés arrivent tôt. {Det,Noun,Vb,Adv} # The employees arrive early.
Mon collègue est malade. {Poss,Noun,Vb,Adj} # My colleague is sick.
Elle cherche un nouvel emploi. {Noun,Vb,Det,Adj,Noun} # She is looking for a new job.
L'entreprise embauche dix personnes. {Det,Noun,Vb,Val,Noun} # The company is hiring ten people.
Je termine ce projet demain. {Noun,Vb,Det,Noun,Date} # I finish this project tomorrow.
Le client attend une réponse. {Det,Noun,Vb,Det,Noun} # The customer is waiting for an answer.
Nous signons les papiers. {Noun,Vb,Det,Noun} # We sign the papers.
Il gagne un bon salaire. {Noun,Vb,Det,Adj,Noun} # He earns a good salary.
Elle dirige une petite équipe. {Noun,Vb,Det,Adj,Noun} # She leads a small team.
Tu prends une pause. {Noun,Vb,Det,Noun} # You take a break.
Le patron parle aux ouvriers. {Det,Noun,Vb,Prep,Det,Noun} # The boss talks to the workers.
Je range mes dossiers. {Noun,Vb,Poss,Noun} # I put away my files.
L'usine fabrique des voitures. {Det,Noun,Vb,Det,Noun} # The factory makes cars.
Elle a un entretien lundi. {Noun,Vb,Det,Noun,Date} # She has an interview on Monday.
Nous travaillons beaucoup cette semaine. {Noun,Vb,Adv,Det,Noun} # We are working a lot this week.
Le facteur distribue le courrier. {Det,Noun,Vb,Det,Noun} # The mail carrier delivers the mail.
L'infirmière soigne les malades. {Det,Noun,Vb,Det,Noun} # The nurse cares for the sick.
Le boulanger se lève très tôt. {Det,Noun,Noun,Vb,Adv,Adv} # The baker gets up very early.
Ils construisent un immeuble. {Noun,Vb,Det,Noun} # They are building an apartment block.
La journaliste pose une question. {Det,Noun,Vb,Det,Noun} # The journalist asks a question.
Le mécanicien répare le moteur. {Det,Noun,Vb,Det,Noun} # The mechanic fixes the engine.
Je partage mon bureau avec Julie. {Noun,Vb,Poss,Noun,Prep,Noun} # I share my office with Julie.
L'avocat défend son client. {Det,Noun,Vb,Poss,Noun} # The lawyer defends his client.
Le pompier éteint le feu. {Det,Noun,Vb,Det,Noun} # The firefighter puts out the fire.

# school
L'élève ouvre son cahier. {Det,Noun,Vb,Poss,Noun} # The pupil opens his notebook.
La maîtresse écrit au tableau. {Det,Noun,Vb,Prep,Det,Noun} # The teacher writes on the board.
Nous apprenons une chanson. {Noun,Vb,Det,Noun} # We are learning a song.
Tu fais tes exercices. {Noun,Vb,Poss,Noun} # You do your exercises.
Le cours commence bientôt. {Det,Noun,Vb,Adv} # The class starts soon.
Les élèves lèvent la main. {Det,Noun,Vb,Det,Noun} # The pupils raise their hands.
Elle étudie la médecine. {Noun,Vb,Det,Noun} # She studies medicine.
Je lis un chapitre chaque soir. {Noun,Vb,Det,Noun,Det,Noun} # I read a chapter every evening.
L'examen est facile. {Det,Noun,Vb,Adj} # The exam is easy.
Il oublie toujours son stylo. {Noun,Vb,Adv,Poss,Noun} # He always forgets his pen.
La bibliothèque est silencieuse. {Det,Noun,Vb,Adj} # The library is quiet.
Nous révisons nos leçons. {Noun,Vb,Poss,Noun} # We review our lessons.
Le professeur corrige les copies. {Det,Noun,Vb,Det,Noun} # The teacher marks the papers.
Tu comprends la règle. {Noun,Vb,Det,Noun} # You understand the rule.
Les enfants dessinent un arbre. {Det,Noun,Vb,Det,Noun} # The children draw a tree.
Elle récite un poème. {Noun,Vb,Det,Noun} # She recites a poem.
Mon fils apprend à lire. {Poss,Noun,Vb,Prep,Vb} # My son is learning to read.
La cloche sonne à midi. {Det,Noun,Vb,Prep,Noun} # The bell rings at noon.
Ils jouent dans la cour. {Noun,Vb,Prep,Det,Noun} # They play in the schoolyard.
Je cherche un mot dans le dictionnaire. {Noun,Vb,Det,Noun,Prep,Det,Noun} # I look up a word in the dictionary.
L'école est fermée en août. {Det,Noun,Vb,Adj,Prep,Date} # The school is closed in August.
Ma fille aime les mathématiques. {Poss,Noun,Vb,Det,Noun} # My daughter likes mathematics.
Le directeur accueille les parents. {Det,Noun,Vb,Det,Noun} # The principal welcomes the parents.
Nous écoutons une histoire. {Noun,Vb,Det,Noun} # We listen to a story.
Tu poses une bonne question. {Noun,Vb,Det,Adj,Noun} # You ask a good question.
L'étudiante prend des notes. {Det,Noun,Vb,Det,Noun} # The student takes notes.
Il réussit son examen. {Noun,Vb,Poss,Noun} # He passes his exam.
La leçon est longue et difficile. {Det,Noun,Vb,Adj,Conj,Adj} # The lesson is long and difficult.
Les crayons sont dans la trousse. {Det,Noun,Vb,Prep,Det,Noun} # The pencils are in the pencil case.
Elle parle trois langues. {Noun,Vb,Val,Noun} # She speaks three languages.

# travel and transport
Nous prenons le train pour Lyon. {Noun,Vb,Det,Noun,Prep,Noun} # We take the train to Lyon.
L'avion décolle à midi. {Det,Noun,Vb,Prep,Noun} # The plane takes off at noon.
Elle achète un billet. {Noun,Vb,Det,Noun} # She buys a ticket.
Le bus est en retard. {Det,Noun,Vb,Prep,Noun} # The bus is late.
Je réserve une chambre. {Noun,Vb,Det,Noun} # I book a room.
Il conduit une vieille voiture. {Noun,Vb,Det,Adj,Noun} # He drives an old car.
Les touristes visitent la cathédrale. {Det,Noun,Vb,Det,Noun} # The tourists visit the cathedral.
Tu portes une valise lourde. {Noun,Vb,Det,Noun,Adj} # You carry a heavy suitcase.
Le bateau quitte le port. {Det,Noun,Vb,Det,Noun} # The boat leaves the harbour.
Nous traversons la frontière. {Noun,Vb,Det,Noun} # We cross the border.
La route est longue. {Det,Noun,Vb,Adj} # The road is long.
Ils louent des vélos. {Noun,Vb,Det,Noun} # They rent bikes.
Je cherche la gare. {Noun,Vb,Det,Noun} # I am looking for the train station.
L'hôtel est près de la plage. {Det,Noun,Vb,Adv,Prep,Det,Noun} # The hotel is near the beach.
Le chauffeur attend devant la porte. {Det,Noun,Vb,Prep,Det,Noun} # The driver waits in front of the door.
Nous marchons vers le village. {Noun,Vb,Prep,Det,Noun} # We walk toward the village.
Tu montres ton passeport. {Noun,Vb,Poss,Noun} # You show your passport.
Le vol dure deux heures. {Det,Noun,Vb,Val,Noun} # The flight lasts two hours.
Elle prend un taxi. {Noun,Vb,Det,Noun} # She takes a taxi.
Les voyageurs attendent sur le quai. {Det,Noun,Vb,Prep,Det,Noun} # The travellers wait on the platform.
Il gare sa voiture. {Noun,Vb,Poss,Noun} # He parks his car.
La carte est dans mon sac. {Det,Noun,Vb,Prep,Poss,Noun} # The map is in my bag.
Le guide parle anglais. {Det,Noun,Vb,Noun} # The guide speaks English.
Je visite Rome en juin. {Noun,Vb,Noun,Prep,Date} # I am visiting Rome in June.
Le camion bloque la rue. {Det,Noun,Vb,Det,Noun} # The truck is blocking the street.
Ils arrivent à Marseille ce soir. {Noun,Vb,Prep,Noun,Det,Noun} # They arrive in Marseille tonight.
Elle descend à la prochaine station. {Noun,Vb,Prep,Det,Adj,Noun} # She gets off at the next station.
Le pilote salue les passagers. {Det,Noun,Vb,Det,Noun} # The pilot greets the passengers.
Le voyage est fatigant. {Det,Noun,Vb,Adj} # The trip is tiring.
Nous dormons sous une tente. {Noun,Vb,Prep,Det,Noun} # We sleep under a tent.

# weather and nature
Il neige depuis ce matin. {Noun,Vb,Prep,Det,Noun} # It has been snowing since this morning.
Le ciel est bleu. {Det,Noun,Vb,Adj} # The sky is blue.
Les nuages sont gris. {Det,Noun,Vb,Adj} # The clouds are grey.
Le vent est froid. {Det,Noun,Vb,Adj} # The wind is cold.
La pluie tombe sur le toit. {Det,Noun,Vb,Prep,Det,Noun} # The rain falls on the roof.
Il fait beau aujourd'hui. {Noun,Vb,Adj,Date} # The weather is nice today.
L'orage approche. {Det,Noun,Vb} # The storm is coming.
La lune brille dans le ciel. {Det,Noun,Vb,Prep,Det,Noun} # The moon shines in the sky.
Les feuilles tombent en automne. {Det,Noun,Vb,Prep,Noun} # The leaves fall in autumn.
Le soleil se lève tôt. {Det,Noun,Noun,Vb,Adv} # The sun rises early.
La rivière coule vers la mer. {Det,Noun,Vb,Prep,Det,Noun} # The river flows toward the sea.
Les montagnes sont hautes. {Det,Noun,Vb,Adj} # The mountains are high.
Un oiseau vole dans le ciel. {Det,Noun,Vb,Prep,Det,Noun} # A bird flies in the sky.
La forêt est sombre. {Det,Noun,Vb,Adj} # The forest is dark.
Les étoiles brillent la nuit. {Det,Noun,Vb,Det,Noun} # The stars shine at night.
Il fait très chaud en juillet. {Noun,Vb,Adv,Adj,Prep,Date} # It is very hot in July.
Les abeilles aiment les fleurs. {Det,Noun,Vb,Det,Noun} # Bees like flowers.
Le jardinier plante des roses. {Det,Noun,Vb,Det,Noun} # The gardener plants roses.
L'herbe est mouillée. {Det,Noun,Vb,Adj} # The grass is wet.
La mer est calme ce matin. {Det,Noun,Vb,Adj,Det,Noun} # The sea is calm this morning.
Les vaches dorment dans le pré. {Det,Noun,Vb,Prep,Det,Noun} # The cows sleep in the meadow.
Un écureuil grimpe sur la branche. {Det,Noun,Vb,Prep,Det,Noun} # A squirrel climbs onto the branch.
Le brouillard cache la route. {Det,Noun,Vb,Det,Noun} # The fog hides the road.
La tempête arrive demain. {Det,Noun,Vb,Date} # The storm arrives tomorrow.
Les poissons nagent dans la rivière. {Det,Noun,Vb,Prep,Det,Noun} # The fish swim in the river.
La neige recouvre les champs. {Det,Noun,Vb,Det,Noun} # The snow covers the fields.
Les arbres perdent leurs feuilles. {Det,Noun,Vb,Poss,Noun} # The trees lose their leaves.
Le renard traverse le chemin. {Det,Noun,Vb,Det,Noun} # The fox crosses the path.
L'hiver est long ici. {Det,Noun,Vb,Adj,Adv} # Winter is long here.
Le fermier nourrit les poules. {Det,Noun,Vb,Det,Noun} # The farmer feeds the hens.

# health and the body
J'ai une forte fièvre. {Noun,Vb,Det,Adj,Noun} # I have a high fever.
Le médecin examine le patient. {Det,Noun,Vb,Det,Noun} # The doctor examines the patient.
Elle prend ses médicaments. {Noun,Vb,Poss,Noun} # She takes her medication.
Il tousse beaucoup. {Noun,Vb,Adv} # He coughs a lot.
Mon genou est enflé. {Poss,Noun,Vb,Adj} # My knee is swollen.
Tu dois dormir davantage. {Noun,Vb,Vb,Adv} # You must sleep more.
Le dentiste soigne une dent. {Det,Noun,Vb,Det,Noun} # The dentist treats a tooth.
Nous marchons chaque jour. {Noun,Vb,Det,Noun} # We walk every day.
La pharmacie est ouverte. {Det,Noun,Vb,Adj} # The pharmacy is open.
Elle se sent mieux. {Noun,Noun,Vb,Adv} # She feels better.
Il a le bras cassé. {Noun,Vb,Det,Noun,Adj} # He has a broken arm.
Les enfants sont malades. {Det,Noun,Vb,Adj} # The children are sick.
Je bois beaucoup d'eau. {Noun,Vb,Adv,Prep,Noun} # I drink a lot of water.
Le malade reste au lit. {Det,Noun,Vb,Prep,Det,Noun} # The patient stays in bed.
Elle court tous les matins. {Noun,Vb,Det,Det,Noun} # She runs every morning.
Mes yeux sont fatigués. {Poss,Noun,Vb,Adj} # My eyes are tired.
Le chirurgien opère demain. {Det,Noun,Vb,Date} # The surgeon operates tomorrow.
Tu respires lentement. {Noun,Vb,Adv} # You breathe slowly.
Il porte des lunettes rondes. {Noun,Vb,Det,Noun,Adj} # He wears round glasses.
Mon dos est douloureux. {Poss,Noun,Vb,Adj} # My back is sore.
Nous appelons une ambulance. {Noun,Vb,Det,Noun} # We call an ambulance.
L'hôpital est moderne. {Det,Noun,Vb,Adj} # The hospital is modern.
Elle a les cheveux longs. {Noun,Vb,Det,Noun,Adj} # She has long hair.
Je me lave les mains. {Noun,Noun,Vb,Det,Noun} # I wash my hands.
Le bébé pleure la nuit. {Det,Noun,Vb,Det,Noun} # The baby cries at night.

# shopping and money
Elle essaie une veste noire. {Noun,Vb,Det,Noun,Adj} # She tries on a black jacket.
Le magasin ouvre à neuf heures. {Det,Noun,Vb,Prep,Val,Noun} # The store opens at nine o'clock.
Je paie par carte. {Noun,Vb,Prep,Noun} # I pay by card.
Ce pantalon est trop petit. {Det,Noun,Vb,Adv,Adj} # These pants are too small.
Nous achetons un cadeau pour Luc. {Noun,Vb,Det,Noun,Prep,Noun} # We are buying a gift for Luc.
Le vendeur est aimable. {Det,Noun,Vb,Adj} # The salesman is friendly.
Les prix augmentent chaque année. {Det,Noun,Vb,Det,Noun} # Prices go up every year.
Tu cherches une chemise blanche. {Noun,Vb,Det,Noun,Adj} # You are looking for a white shirt.
Il compte son argent. {Noun,Vb,Poss,Noun} # He counts his money.
La caissière rend la monnaie. {Det,Noun,Vb,Det,Noun} # The cashier gives back the change.
Cette montre coûte cent euros. {Det,Noun,Vb,Val,Noun} # This watch costs a hundred euros.
Je veux ce manteau gris. {Noun,Vb,Det,Noun,Adj} # I want this grey coat.
Le marché est plein de monde. {Det,Noun,Vb,Adj,Prep,Noun} # The market is full of people.
Elle dépense trop. {Noun,Vb,Adv} # She spends too much.
Nous comparons les prix. {Noun,Vb,Det,Noun} # We compare the prices.
Le sac est très lourd. {Det,Noun,Vb,Adv,Adj} # The bag is very heavy.
Ils vendent leur maison. {Noun,Vb,Poss,Noun} # They are selling their house.
La banque ferme à midi. {Det,Noun,Vb,Prep,Noun} # The bank closes at noon.
Tu économises pour un voyage. {Noun,Vb,Prep,Det,Noun} # You are saving for a trip.
Le client demande une réduction. {Det,Noun,Vb,Det,Noun} # The customer asks for a discount.
Ces bottes sont chères. {Det,Noun,Vb,Adj} # These boots are expensive.
Je porte un pull chaud. {Noun,Vb,Det,Noun,Adj} # I am wearing a warm sweater.
La boutique vend des bijoux. {Det,Noun,Vb,Det,Noun} # The shop sells jewellery.
Il achète deux billets. {Noun,Vb,Val,Noun} # He buys two tickets.
Les soldes commencent demain. {Det,Noun,Vb,Date} # The sales start tomorrow.
Elle choisit une robe longue. {Noun,Vb,Det,Noun,Adj} # She picks a long dress.
Le libraire conseille un roman. {Det,Noun,Vb,Det,Noun} # The bookseller recommends a novel.
Nous payons le loyer. {Noun,Vb,Det,Noun} # We pay the rent.
Ce livre coûte dix euros. {Det,Noun,Vb,Val,Noun} # This book costs ten euros.
La facture est élevée. {Det,Noun,Vb,Adj} # The bill is high.

# family and people
Ma sœur a deux enfants. {Poss,Noun,Vb,Val,Noun} # My sister has two children.
Mon oncle habite à la campagne. {Poss,Noun,Vb,Prep,Det,Noun} # My uncle lives in the countryside.
Mes cousins arrivent samedi. {Poss,Noun,Vb,Date} # My cousins arrive on Saturday.
Sa tante est très drôle. {Poss,Noun,Vb,Adv,Adj} # His aunt is very funny.
Le bébé sourit à sa mère. {Det,Noun,Vb,Prep,Poss,Noun} # The baby smiles at his mother.
Nos parents sont fiers. {Poss,Noun,Vb,Adj} # Our parents are proud.
Ton frère est plus jeune. {Poss,Noun,Vb,Adv,Adj} # Your brother is younger.
Elle ressemble à son père. {Noun,Vb,Prep,Poss,Noun} # She looks like her father.
Ils se marient en mai. {Noun,Noun,Vb,Prep,Date} # They are getting married in May.
Mon mari cuisine bien. {Poss,Noun,Vb,Adv} # My husband cooks well.
Sa femme est médecin. {Poss,Noun,Vb,Noun} # His wife is a doctor.
Les jumeaux ont huit ans. {Det,Noun,Vb,Val,Noun} # The twins are eight years old.
Ma nièce chante dans une chorale. {Poss,Noun,Vb,Prep,Det,Noun} # My niece sings in a choir.
Nous invitons nos amis. {Noun,Vb,Poss,Noun} # We invite our friends.
Le garçon aide son père. {Det,Noun,Vb,Poss,Noun} # The boy helps his father.
Votre fille est très polie. {Poss,Noun,Vb,Adv,Adj} # Your daughter is very polite.
Je téléphone à ma mère. {Noun,Vb,Prep,Poss,Noun} # I phone my mother.
Leur fils étudie à Londres. {Poss,Noun,Vb,Prep,Noun} # Their son studies in London.
Sophie embrasse son mari. {Noun,Vb,Poss,Noun} # Sophie kisses her husband.
Les voisins organisent une fête. {Det,Noun,Vb,Det,Noun} # The neighbours are throwing a party.
Mon neveu est timide. {Poss,Noun,Vb,Adj} # My nephew is shy.
Elle garde les enfants ce soir. {Noun,Vb,Det,Noun,Det,Noun} # She is babysitting tonight.
Pierre est un vieil ami. {Noun,Vb,Det,Adj,Noun} # Pierre is an old friend.
Tu connais ma cousine. {Noun,Vb,Poss,Noun} # You know my cousin.
Le vieil homme marche lentement. {Det,Adj,Noun,Vb,Adv} # The old man walks slowly.
La jeune fille rit beaucoup. {Det,Adj,Noun,Vb,Adv} # The young girl laughs a lot.
Nous sommes une grande famille. {Noun,Vb,Det,Adj,Noun} # We are a big family.
Thomas appelle sa sœur chaque dimanche. {Noun,Vb,Poss,Noun,Det,Date} # Thomas calls his sister every Sunday.
Mon grand frère est ingénieur. {Poss,Adj,Noun,Vb,Noun} # My big brother is an engineer.
Camille et Hugo sont amis. {Noun,Conj,Noun,Vb,Noun} # Camille and Hugo are friends.

# around town
La mairie est fermée aujourd'hui. {Det,Noun,Vb,Adj,Date} # The town hall is closed today.
Le pont est très ancien. {Det,Noun,Vb,Adv,Adj} # The bridge is very old.
Nous habitons au centre. {Noun,Vb,Prep,Det,Noun} # We live downtown.
La rue est calme la nuit. {Det,Noun,Vb,Adj,Det,Noun} # The street is quiet at night.
Il traverse la place. {Noun,Vb,Det,Noun} # He crosses the square.
Le cinéma montre un film italien. {Det,Noun,Vb,Det,Noun,Adj} # The cinema is showing an Italian film.
Les magasins sont fermés le dimanche. {Det,Noun,Vb,Adj,Det,Date} # The stores are closed on Sundays.
Elle attend devant la poste. {Noun,Vb,Prep,Det,Noun} # She waits in front of the post office.
Le parc est plein de fleurs. {Det,Noun,Vb,Adj,Prep,Noun} # The park is full of flowers.
Je marche dans la vieille ville. {Noun,Vb,Prep,Det,Adj,Noun} # I walk in the old town.
La police arrête un voleur. {Det,Noun,Vb,Det,Noun} # The police arrest a thief.
Un musée ouvre dans notre quartier. {Det,Noun,Vb,Prep,Poss,Noun} # A museum is opening in our neighbourhood.
Les rues sont étroites. {Det,Noun,Vb,Adj} # The streets are narrow.
Le village est tranquille. {Det,Noun,Vb,Adj} # The village is peaceful.
Tu habites dans un grand immeuble. {Noun,Vb,Prep,Det,Adj,Noun} # You live in a big building.
Les cloches sonnent à midi. {Det,Noun,Vb,Prep,Noun} # The bells ring at noon.
Le château domine la vallée. {Det,Noun,Vb,Det,Noun} # The castle overlooks the valley.
Nous visitons Paris en avril. {Noun,Vb,Noun,Prep,Date} # We are visiting Paris in April.
La fontaine décore la place. {Det,Noun,Vb,Det,Noun} # The fountain decorates the square.
Ils construisent une nouvelle école. {Noun,Vb,Det,Adj,Noun} # They are building a new school.
Le maire inaugure le stade. {Det,Noun,Vb,Det,Noun} # The mayor opens the stadium.
La ville est bruyante. {Det,Noun,Vb,Adj} # The city is noisy.
Elle travaille à Genève. {Noun,Vb,Prep,Noun} # She works in Geneva.
Le marché se trouve près de la rivière. {Det,Noun,Noun,Vb,Adv,Prep,Det,Noun} # The market is located near the river.
Les trottoirs sont larges. {Det,Noun,Vb,Adj} # The sidewalks are wide.
Je connais bien ce quartier. {Noun,Vb,Adv,Det,Noun} # I know this neighbourhood well.
Un café ouvre au coin de la rue. {Det,Noun,Vb,Prep,Det,Noun,Prep,Det,Noun} # A café is opening on the street corner.
Le Québec est une belle province. {Det,Noun,Vb,Det,Adj,Noun} # Quebec is a beautiful province.
La France produit beaucoup de fromage. {Det,Noun,Vb,Adv,Prep,Noun} # France produces a lot of cheese.
Bruxelles est la capitale de la Belgique. {Noun,Vb,Det,Noun,Prep,Det,Noun} # Brussels is the capital of Belgium.

# leisure, sport and culture
Nous jouons au football. {Noun,Vb,Prep,Det,Noun} # We play soccer.
Elle nage très vite. {Noun,Vb,Adv,Adv} # She swims very fast.
Il regarde un match à la télévision. {Noun,Vb,Det,Noun,Prep,Det,Noun} # He watches a game on television.
Je lis le journal. {Noun,Vb,Det,Noun} # I read the newspaper.
Tu écoutes la radio. {Noun,Vb,Det,Noun} # You listen to the radio.
Les enfants construisent un château de sable. {Det,Noun,Vb,Det,Noun,Prep,Noun} # The children build a sandcastle.
Elle peint un paysage. {Noun,Vb,Det,Noun} # She paints a landscape.
Le chanteur a une belle voix. {Det,Noun,Vb,Det,Adj,Noun} # The singer has a beautiful voice.
Il joue aux cartes avec ses amis. {Noun,Vb,Prep,Det,Noun,Prep,Poss,Noun} # He plays cards with his friends.
Le film est ennuyeux. {Det,Noun,Vb,Adj} # The movie is boring.
Je prends des photos. {Noun,Vb,Det,Noun} # I take photos.
L'équipe gagne souvent. {Det,Noun,Vb,Adv} # The team often wins.
Elle court un marathon. {Noun,Vb,Det,Noun} # She runs a marathon.
Le concert finit tard. {Det,Noun,Vb,Adv} # The concert ends late.
Tu chantes une vieille chanson. {Noun,Vb,Det,Adj,Noun} # You sing an old song.
Ils pêchent dans le lac. {Noun,Vb,Prep,Det,Noun} # They fish in the lake.
Nous faisons une promenade. {Noun,Vb,Det,Noun} # We go for a walk.
Le joueur marque un but. {Det,Noun,Vb,Det,Noun} # The player scores a goal.
Elle tricote une écharpe. {Noun,Vb,Det,Noun} # She knits a scarf.
Je collectionne les timbres. {Noun,Vb,Det,Noun} # I collect stamps.
Le musicien accorde sa guitare. {Det,Noun,Vb,Poss,Noun} # The musician tunes his guitar.
Les spectateurs applaudissent. {Det,Noun,Vb} # The audience applauds.
Il écrit des poèmes. {Noun,Vb,Det,Noun} # He writes poems.
Nous visitons une exposition. {Noun,Vb,Det,Noun} # We visit an exhibition.
Le théâtre est plein ce soir. {Det,Noun,Vb,Adj,Det,Noun} # The theatre is full tonight.
Tu lances le ballon. {Noun,Vb,Det,Noun} # You throw the ball.
Le cheval saute la barrière. {Det,Noun,Vb,Det,Noun} # The horse jumps the fence.
La pièce dure trois heures. {Det,Noun,Vb,Val,Noun} # The play lasts three hours.
Le peintre expose ses tableaux. {Det,Noun,Vb,Poss,Noun} # The painter exhibits his paintings.
Nous skions en février. {Noun,Vb,Prep,Date} # We ski in February.

# feelings and descriptions
Je suis content. {Noun,Vb,Adj} # I am happy.
Elle est triste aujourd'hui. {Noun,Vb,Adj,Date} # She is sad today.
Il est très gentil. {Noun,Vb,Adv,Adj} # He is very kind.
Nous sommes fatigués. {Noun,Vb,Adj} # We are tired.
Tu es courageux. {Noun,Vb,Adj} # You are brave.
Les enfants sont joyeux. {Det,Noun,Vb,Adj} # The children are cheerful.
Cette histoire est vraie. {Det,Noun,Vb,Adj} # This story is true.
Le problème est simple. {Det,Noun,Vb,Adj} # The problem is simple.
Sa réponse est claire. {Poss,Noun,Vb,Adj} # Her answer is clear.
Mon chien est fidèle. {Poss,Noun,Vb,Adj} # My dog is loyal.
La chambre est sombre. {Det,Noun,Vb,Adj} # The bedroom is dark.
Ce film est drôle. {Det,Noun,Vb,Adj} # This movie is funny.
Elle semble inquiète. {Noun,Vb,Adj} # She seems worried.
Il reste calme. {Noun,Vb,Adj} # He stays calm.
Ton idée est excellente. {Poss,Noun,Vb,Adj} # Your idea is excellent.
Le thé est amer. {Det,Noun,Vb,Adj} # The tea is bitter.
La valise est légère. {Det,Noun,Vb,Adj} # The suitcase is light.
Ils sont très riches. {Noun,Vb,Adv,Adj} # They are very rich.
Cette chaise est solide. {Det,Noun,Vb,Adj} # This chair is sturdy.
Le chemin est dangereux. {Det,Noun,Vb,Adj} # The path is dangerous.
Je suis sûr de ma réponse. {Noun,Vb,Adj,Prep,Poss,Noun} # I am sure of my answer.
Elle est fière de son fils. {Noun,Vb,Adj,Prep,Poss,Noun} # She is proud of her son.
Le couteau est pointu. {Det,Noun,Vb,Adj} # The knife is sharp.
L'eau est froide. {Det,Noun,Vb,Adj} # The water is cold.
Le garçon est grand et mince. {Det,Noun,Vb,Adj,Conj,Adj} # The boy is tall and thin.

# past
J'ai perdu mon portefeuille. {Noun,Vb,Vb,Poss,Noun} # I lost my wallet.
Elle a vendu sa voiture. {Noun,Vb,Vb,Poss,Noun} # She sold her car.
Nous avons visité Rome. {Noun,Vb,Vb,Noun} # We visited Rome.
Il a plu toute la journée. {Noun,Vb,Vb,Det,Det,Noun} # It rained all day.
Tu as bien dormi. {Noun,Vb,Adv,Vb} # You slept well.
Ils ont mangé au restaurant. {Noun,Vb,Vb,Prep,Det,Noun} # They ate at the restaurant.
Elle est partie ce matin. {Noun,Vb,Vb,Det,Noun} # She left this morning.
Nous sommes allés à la plage. {Noun,Vb,Vb,Prep,Det,Noun} # We went to the beach.
Le train est arrivé en retard. {Det,Noun,Vb,Vb,Prep,Noun} # The train arrived late.
J'ai reçu une lettre. {Noun,Vb,Vb,Det,Noun} # I received a letter.
Il a écrit un livre. {Noun,Vb,Vb,Det,Noun} # He wrote a book.
Vous avez choisi un bon vin. {Noun,Vb,Vb,Det,Adj,Noun} # You chose a good wine.
Elle habitait à Nice. {Noun,Vb,Prep,Noun} # She used to live in Nice.
Nous jouions dans la rue. {Noun,Vb,Prep,Det,Noun} # We used to play in the street.
Il faisait froid hier. {Noun,Vb,Adj,Date} # It was cold yesterday.

# future
Je viendrai demain. {Noun,Vb,Date} # I will come tomorrow.
Elle appellera ce soir. {Noun,Vb,Det,Noun} # She will call tonight.
Nous achèterons une maison. {Noun,Vb,Det,Noun} # We will buy a house.
Il fera beau dimanche. {Noun,Vb,Adj,Date} # The weather will be nice on Sunday.
Tu verras tes amis samedi. {Noun,Vb,Poss,Noun,Date} # You will see your friends on Saturday.
Ils partiront en janvier. {Noun,Vb,Prep,Date} # They will leave in January.
Je vais acheter du lait. {Noun,Vb,Vb,Det,Noun} # I am going to buy some milk.
Elle va chanter ce soir. {Noun,Vb,Vb,Det,Noun} # She is going to sing tonight.
Nous allons manger dehors. {Noun,Vb,Vb,Adv} # We are going to eat outside.

# negation
Il ne mange pas de viande. {Noun,Negative,Vb,Adv,Prep,Noun} # He does not eat meat.
Je ne connais pas cette ville. {Noun,Negative,Vb,Adv,Det,Noun} # I do not know this city.
Elle ne travaille pas le lundi. {Noun,Negative,Vb,Adv,Det,Date} # She does not work on Mondays.
Nous ne sortons pas ce soir. {Noun,Negative,Vb,Adv,Det,Noun} # We are not going out tonight.
Tu ne dors pas assez. {Noun,Negative,Vb,Adv,Adv} # You do not sleep enough.
Ils ne regardent jamais la télévision. {Noun,Negative,Vb,Adv,Det,Noun} # They never watch television.
Le magasin n'est pas ouvert. {Det,Noun,Negative,Vb,Adv,Adj} # The store is not open.
Je n'aime pas le café. {Noun,Negative,Vb,Adv,Det,Noun} # I do not like coffee.

# questions
Où habites-tu ? {QuestionWord,Vb,Noun} # Where do you live?
Quand arrive le train ? {QuestionWord,Vb,Det,Noun} # When does the train arrive?
Pourquoi es-tu triste ? {QuestionWord,Vb,Noun,Adj} # Why are you sad?
Comment va ta mère ? {QuestionWord,Vb,Poss,Noun} # How is your mother?
Qui garde les enfants ? {QuestionWord,Vb,Det,Noun} # Who is watching the children?
Combien coûte ce pain ? {QuestionWord,Vb,Det,Noun} # How much is this bread?
Où sont mes chaussures ? {QuestionWord,Vb,Poss,Noun} # Where are my shoes?
Aimes-tu la musique ? {Vb,Noun,Det,Noun} # Do you like music?

# ===== level 2: slightly longer sentences =====

# at home
Le vieux fauteuil du salon grince quand on s'assoit. {Det,Adj,Noun,Prep,Noun,Vb,Conj,Noun,Noun,Vb} # The old armchair in the living room creaks when you sit down.
Ma sœur a rangé ses vieux jouets dans une grande boîte. {Poss,Noun,Vb,Vb,Poss,Adj,Noun,Prep,Det,Adj,Noun} # My sister put her old toys away in a big box.
Nous avons repeint les murs de la cuisine pendant les vacances. {Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Prep,Det,Noun} # We repainted the kitchen walls during the holidays.
Le petit chat gris dort toujours sur le rebord de la fenêtre. {Det,Adj,Noun,Adj,Vb,Adv,Prep,Det,Noun,Prep,Det,Noun} # The little grey cat always sleeps on the windowsill.
Il faut changer l'ampoule du couloir avant ce soir. {Noun,Vb,Vb,Det,Noun,Prep,Noun,Prep,Det,Noun} # We need to change the hallway light bulb before tonight.
Elle a accroché un grand miroir rond dans l'entrée. {Noun,Vb,Vb,Det,Adj,Noun,Adj,Prep,Det,Noun} # She hung a big round mirror in the entryway.
Les enfants ont laissé leurs chaussures sales devant la porte. {Det,Noun,Vb,Vb,Poss,Noun,Adj,Prep,Det,Noun} # The children left their dirty shoes in front of the door.
Je dois nettoyer le four parce qu'il est très sale. {Noun,Vb,Vb,Det,Noun,Conj,Conj,Noun,Vb,Adv,Adj} # I have to clean the oven because it is very dirty.
Notre voisin tond sa pelouse chaque samedi matin. {Poss,Noun,Vb,Poss,Noun,Det,Date,Noun} # Our neighbour mows his lawn every Saturday morning.
La machine à laver fait un bruit étrange depuis hier. {Det,Noun,Prep,Vb,Vb,Det,Noun,Adj,Prep,Date} # The washing machine has been making a strange noise since yesterday.
Tu peux poser ton manteau mouillé sur cette chaise. {Noun,Vb,Vb,Poss,Noun,Adj,Prep,Det,Noun} # You can put your wet coat on this chair.
Nous avons acheté une table en bois pour la terrasse. {Noun,Vb,Vb,Det,Noun,Prep,Noun,Prep,Det,Noun} # We bought a wooden table for the terrace.
Le robinet de la salle de bain fuit encore. {Det,Noun,Prep,Det,Noun,Prep,Noun,Vb,Adv} # The bathroom tap is leaking again.
Elle arrose les tomates et les herbes du balcon chaque soir. {Noun,Vb,Det,Noun,Conj,Det,Noun,Prep,Noun,Det,Noun} # She waters the tomatoes and the herbs on the balcony every evening.
Mon père a réparé la vieille horloge qui ne marchait plus. {Poss,Noun,Vb,Vb,Det,Adj,Noun,Noun,Negative,Vb,Adv} # My father fixed the old clock that no longer worked.
Les rideaux bleus de la chambre sont trop courts. {Det,Noun,Adj,Prep,Det,Noun,Vb,Adv,Adj} # The blue bedroom curtains are too short.
Je range toujours les assiettes propres dans ce placard blanc. {Noun,Vb,Adv,Det,Noun,Adj,Prep,Det,Noun,Adj} # I always put the clean plates in this white cupboard.
Il a oublié d'éteindre la lumière de la cave. {Noun,Vb,Vb,Prep,Vb,Det,Noun,Prep,Det,Noun} # He forgot to turn off the cellar light.
Quand il pleut, nous jouons aux cartes dans le salon. {Conj,Noun,Vb,Noun,Vb,Prep,Det,Noun,Prep,Det,Noun} # When it rains, we play cards in the living room.
La nouvelle étagère est assez solide pour tous mes livres. {Det,Adj,Noun,Vb,Adv,Adj,Prep,Det,Poss,Noun} # The new shelf is sturdy enough for all my books.
Elle a plié le linge propre et l'a rangé dans l'armoire. {Noun,Vb,Vb,Det,Noun,Adj,Conj,Noun,Vb,Vb,Prep,Det,Noun} # She folded the clean laundry and put it away in the wardrobe.
Le chauffage ne fonctionne pas bien dans la petite chambre. {Det,Noun,Negative,Vb,Adv,Adv,Prep,Det,Adj,Noun} # The heating does not work well in the small bedroom.
Nous dînons souvent dans le jardin quand il fait chaud. {Noun,Vb,Adv,Prep,Det,Noun,Conj,Noun,Vb,Adj} # We often have dinner in the garden when it is warm.
Mon frère a cassé un verre en faisant la vaisselle. {Poss,Noun,Vb,Vb,Det,Noun,Prep,Vb,Det,Noun} # My brother broke a glass while doing the dishes.
Le tapis rouge du bureau est couvert de poussière. {Det,Noun,Adj,Prep,Noun,Vb,Adj,Prep,Noun} # The red rug in the study is covered in dust.

# food and cooking
Ma tante prépare une délicieuse tarte aux poires pour le dessert. {Poss,Noun,Vb,Det,Adj,Noun,Prep,Det,Noun,Prep,Det,Noun} # My aunt is making a delicious pear tart for dessert.
Le serveur a apporté une carafe d'eau fraîche à notre table. {Det,Noun,Vb,Vb,Det,Noun,Prep,Noun,Adj,Prep,Poss,Noun} # The waiter brought a jug of cool water to our table.
Nous avons mangé des crêpes au sucre près du port. {Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Adv,Prep,Noun} # We ate sugar crêpes near the harbour.
Il faut laisser reposer la pâte pendant deux heures. {Noun,Vb,Vb,Vb,Det,Noun,Prep,Val,Noun} # You have to let the dough rest for two hours.
Elle ajoute toujours du poivre noir dans sa soupe. {Noun,Vb,Adv,Det,Noun,Adj,Prep,Poss,Noun} # She always adds black pepper to her soup.
Le boulanger du quartier vend un excellent pain complet. {Det,Noun,Prep,Noun,Vb,Det,Adj,Noun,Adj} # The neighbourhood baker sells an excellent wholemeal bread.
Je n'aime pas les légumes trop cuits. {Noun,Negative,Vb,Adv,Det,Noun,Adv,Adj} # I do not like overcooked vegetables.
Les enfants ont fini leur assiette parce qu'ils avaient très faim. {Det,Noun,Vb,Vb,Poss,Noun,Conj,Conj,Noun,Vb,Adv,Noun} # The children finished their plates because they were very hungry.
Nous avons commandé deux pizzas et une grande salade verte. {Noun,Vb,Vb,Val,Noun,Conj,Det,Adj,Noun,Adj} # We ordered two pizzas and a large green salad.
Ce restaurant sert un poisson grillé avec des légumes frais. {Det,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun,Adj} # This restaurant serves grilled fish with fresh vegetables.
Mon oncle fait griller des saucisses dans le jardin chaque été. {Poss,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Det,Noun} # My uncle grills sausages in the garden every summer.
Tu devrais goûter ce fromage de chèvre avec du miel. {Noun,Vb,Vb,Det,Noun,Prep,Noun,Prep,Det,Noun} # You should try this goat cheese with honey.
La soupe à l'oignon était meilleure que la dernière fois. {Det,Noun,Prep,Det,Noun,Vb,Adj,Conj,Det,Adj,Noun} # The onion soup was better than last time.
Elle coupe les carottes en petits morceaux avec un couteau pointu. {Noun,Vb,Det,Noun,Prep,Adj,Noun,Prep,Det,Noun,Adj} # She cuts the carrots into small pieces with a sharp knife.
Le café de cette machine est toujours trop amer. {Det,Noun,Prep,Det,Noun,Vb,Adv,Adv,Adj} # The coffee from this machine is always too bitter.
Nous buvons souvent un thé à la menthe après le repas. {Noun,Vb,Adv,Det,Noun,Prep,Det,Noun,Prep,Det,Noun} # We often drink mint tea after the meal.
J'ai oublié d'acheter des œufs et du beurre. {Noun,Vb,Vb,Prep,Vb,Det,Noun,Conj,Det,Noun} # I forgot to buy eggs and butter.
Le cuisinier a préparé un repas simple mais très savoureux. {Det,Noun,Vb,Vb,Det,Noun,Adj,Conj,Adv,Adj} # The cook made a simple but very tasty meal.
Ces fraises sont plus sucrées que les framboises du marché. {Det,Noun,Vb,Adv,Adj,Conj,Det,Noun,Prep,Noun} # These strawberries are sweeter than the raspberries from the market.
Il a renversé son verre de jus sur la nappe blanche. {Noun,Vb,Vb,Poss,Noun,Prep,Noun,Prep,Det,Noun,Adj} # He spilled his glass of juice on the white tablecloth.
Ma mère fait cuire le poulet au four avec des pommes de terre. {Poss,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Prep,Det,Noun,Prep,Noun} # My mother roasts the chicken in the oven with potatoes.
Si tu as soif, il y a du jus dans le frigo. {Conj,Noun,Vb,Noun,Noun,Noun,Vb,Det,Noun,Prep,Det,Noun} # If you are thirsty, there is juice in the fridge.
Le gâteau au chocolat a brûlé parce que le four était trop chaud. {Det,Noun,Prep,Det,Noun,Vb,Vb,Conj,Conj,Det,Noun,Vb,Adv,Adj} # The chocolate cake burned because the oven was too hot.
Nous prenons un petit déjeuner léger avant de partir. {Noun,Vb,Det,Adj,Noun,Adj,Prep,Prep,Vb} # We have a light breakfast before leaving.
La vendeuse nous a conseillé un vin blanc sec. {Det,Noun,Noun,Vb,Vb,Det,Noun,Adj,Adj} # The saleswoman recommended a dry white wine to us.

# work
Ma collègue a envoyé le rapport au directeur hier soir. {Poss,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Date,Noun} # My colleague sent the report to the director last night.
Nous devons terminer ce dossier important avant vendredi. {Noun,Vb,Vb,Det,Noun,Adj,Prep,Date} # We have to finish this important file before Friday.
Le nouveau stagiaire apprend vite et pose beaucoup de questions. {Det,Adj,Noun,Vb,Adv,Conj,Vb,Adv,Prep,Noun} # The new intern learns fast and asks a lot of questions.
Elle travaille dans une petite entreprise de transport depuis trois ans. {Noun,Vb,Prep,Det,Adj,Noun,Prep,Noun,Prep,Val,Noun} # She has worked in a small transport company for three years.
La réunion de lundi a duré presque trois heures. {Det,Noun,Prep,Date,Vb,Vb,Adv,Val,Noun} # Monday's meeting lasted almost three hours.
Mon chef m'a demandé de préparer une courte présentation. {Poss,Noun,Noun,Vb,Vb,Prep,Vb,Det,Adj,Noun} # My boss asked me to prepare a short presentation.
L'imprimante du troisième étage est encore en panne. {Det,Noun,Prep,Val,Noun,Vb,Adv,Prep,Noun} # The third-floor printer is out of order again.
Il répond toujours poliment aux clients mécontents. {Noun,Vb,Adv,Adv,Prep,Det,Noun,Adj} # He always answers unhappy customers politely.
Les ouvriers ont installé une nouvelle porte dans l'atelier. {Det,Noun,Vb,Vb,Det,Adj,Noun,Prep,Det,Noun} # The workers installed a new door in the workshop.
Je prends le bus de sept heures pour arriver à l'heure. {Noun,Vb,Det,Noun,Prep,Val,Noun,Prep,Vb,Prep,Det,Noun} # I take the seven o'clock bus to arrive on time.
Notre équipe a gagné un gros contrat avec une société allemande. {Poss,Noun,Vb,Vb,Det,Adj,Noun,Prep,Det,Noun,Adj} # Our team won a big contract with a German company.
La comptable vérifie chaque facture avec beaucoup de soin. {Det,Noun,Vb,Det,Noun,Prep,Adv,Prep,Noun} # The accountant checks each invoice very carefully.
Il cherche un poste plus stable dans une grande ville. {Noun,Vb,Det,Noun,Adv,Adj,Prep,Det,Adj,Noun} # He is looking for a more stable position in a big city.
Nous avons embauché deux jeunes ingénieurs le mois dernier. {Noun,Vb,Vb,Val,Adj,Noun,Det,Noun,Adj} # We hired two young engineers last month.
Le plombier viendra réparer la fuite demain matin. {Det,Noun,Vb,Vb,Det,Noun,Date,Noun} # The plumber will come to fix the leak tomorrow morning.
Elle a quitté son ancien travail parce qu'elle gagnait trop peu. {Noun,Vb,Vb,Poss,Adj,Noun,Conj,Conj,Noun,Vb,Adv,Adv} # She left her old job because she earned too little.
Le facteur dépose les colis lourds chez la gardienne. {Det,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun} # The mail carrier leaves heavy parcels with the caretaker.
Mon bureau se trouve au bout d'un long couloir sombre. {Poss,Noun,Noun,Vb,Prep,Det,Noun,Prep,Det,Adj,Noun,Adj} # My office is at the end of a long dark corridor.
Les employés peuvent déjeuner à la cantine ou dans le parc. {Det,Noun,Vb,Vb,Prep,Det,Noun,Conj,Prep,Det,Noun} # Employees can have lunch in the canteen or in the park.
J'ai un entretien important avec la directrice jeudi. {Noun,Vb,Det,Noun,Adj,Prep,Det,Noun,Date} # I have an important interview with the director on Thursday.
Le mécanicien a changé les freins et vérifié les pneus. {Det,Noun,Vb,Vb,Det,Noun,Conj,Vb,Det,Noun} # The mechanic changed the brakes and checked the tyres.
Elle explique calmement les règles aux nouveaux vendeurs. {Noun,Vb,Adv,Det,Noun,Prep,Det,Adj,Noun} # She calmly explains the rules to the new salespeople.
Quand le téléphone sonne, la secrétaire répond rapidement. {Conj,Det,Noun,Vb,Det,Noun,Vb,Adv} # When the phone rings, the secretary answers quickly.
Notre magasin restera fermé pendant les travaux. {Poss,Noun,Vb,Adj,Prep,Det,Noun} # Our store will stay closed during the renovations.
Le directeur pense que les ventes vont augmenter cet hiver. {Det,Noun,Vb,Conj,Det,Noun,Vb,Vb,Det,Noun} # The director thinks that sales will go up this winter.

# school
La maîtresse a écrit la date au tableau avec une craie blanche. {Det,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Prep,Det,Noun,Adj} # The teacher wrote the date on the board with white chalk.
Les élèves de cette classe lisent un court roman chaque mois. {Det,Noun,Prep,Det,Noun,Vb,Det,Adj,Noun,Det,Noun} # The pupils in this class read a short novel every month.
Mon fils a obtenu une excellente note en histoire. {Poss,Noun,Vb,Vb,Det,Adj,Noun,Prep,Noun} # My son got an excellent mark in history.
Elle révise ses leçons de géographie avec une amie. {Noun,Vb,Poss,Noun,Prep,Noun,Prep,Det,Noun} # She reviews her geography lessons with a friend.
Le professeur de musique nous a appris une chanson anglaise. {Det,Noun,Prep,Noun,Noun,Vb,Vb,Det,Noun,Adj} # The music teacher taught us an English song.
Tu dois rendre ce devoir de mathématiques avant mercredi. {Noun,Vb,Vb,Det,Noun,Prep,Noun,Prep,Date} # You have to hand in this maths assignment before Wednesday.
Les étudiants étrangers suivent un cours de français le soir. {Det,Noun,Adj,Vb,Det,Noun,Prep,Noun,Det,Noun} # The foreign students take a French class in the evening.
Il a oublié son cahier rouge dans la salle de sport. {Noun,Vb,Vb,Poss,Noun,Adj,Prep,Det,Noun,Prep,Noun} # He forgot his red notebook in the gym.
La bibliothèque de l'université ferme à vingt heures. {Det,Noun,Prep,Det,Noun,Vb,Prep,Val,Noun} # The university library closes at eight p.m.
Nous avons visité un musée des sciences avec toute la classe. {Noun,Vb,Vb,Det,Noun,Prep,Noun,Prep,Det,Det,Noun} # We visited a science museum with the whole class.
Ma fille apprend à jouer du violon depuis septembre. {Poss,Noun,Vb,Prep,Vb,Prep,Noun,Prep,Date} # My daughter has been learning to play the violin since September.
Cet exercice est plus difficile que la leçon d'hier. {Det,Noun,Vb,Adv,Adj,Conj,Det,Noun,Prep,Date} # This exercise is harder than yesterday's lesson.
Les enfants jouent au ballon dans la cour pendant la pause. {Det,Noun,Vb,Prep,Det,Noun,Prep,Det,Noun,Prep,Det,Noun} # The children play ball in the yard during the break.
Elle a expliqué la règle deux fois parce que personne ne comprenait. {Noun,Vb,Vb,Det,Noun,Val,Noun,Conj,Conj,Noun,Negative,Vb} # She explained the rule twice because nobody understood.
Le directeur a félicité les élèves qui avaient gagné le concours. {Det,Noun,Vb,Vb,Det,Noun,Noun,Vb,Vb,Det,Noun} # The principal congratulated the pupils who had won the contest.
Je cherche un dictionnaire bilingue pour mon cours d'espagnol. {Noun,Vb,Det,Noun,Adj,Prep,Poss,Noun,Prep,Noun} # I am looking for a bilingual dictionary for my Spanish class.
Les examens de fin d'année commencent la semaine prochaine. {Det,Noun,Prep,Noun,Prep,Noun,Vb,Det,Noun,Adj} # The end-of-year exams start next week.
Il écoute attentivement mais il parle rarement en classe. {Noun,Vb,Adv,Conj,Noun,Vb,Adv,Prep,Noun} # He listens carefully but he rarely speaks in class.
Notre professeur corrige les copies avec un stylo vert. {Poss,Noun,Vb,Det,Noun,Prep,Det,Noun,Adj} # Our teacher marks the papers with a green pen.
Si tu travailles régulièrement, tu réussiras ton examen. {Conj,Noun,Vb,Adv,Noun,Vb,Poss,Noun} # If you work regularly, you will pass your exam.
La jeune étudiante prend des notes sur un petit ordinateur. {Det,Adj,Noun,Vb,Det,Noun,Prep,Det,Adj,Noun} # The young student takes notes on a small computer.
Les parents ont rencontré la nouvelle directrice jeudi soir. {Det,Noun,Vb,Vb,Det,Adj,Noun,Date,Noun} # The parents met the new principal on Thursday evening.
Il dessine une carte de l'Europe pour son exposé. {Noun,Vb,Det,Noun,Prep,Det,Noun,Prep,Poss,Noun} # He is drawing a map of Europe for his presentation.
Elle a choisi un sujet intéressant pour son mémoire. {Noun,Vb,Vb,Det,Noun,Adj,Prep,Poss,Noun} # She chose an interesting topic for her thesis.
Les jeunes enfants apprennent à compter avec des cubes colorés. {Det,Adj,Noun,Vb,Prep,Vb,Prep,Det,Noun,Adj} # Young children learn to count with coloured blocks.

# travel and transport
Nous avons pris un vieux train de nuit pour traverser le pays. {Noun,Vb,Vb,Det,Adj,Noun,Prep,Noun,Prep,Vb,Det,Noun} # We took an old night train to cross the country.
L'avion pour Madrid a décollé avec deux heures de retard. {Det,Noun,Prep,Noun,Vb,Vb,Prep,Val,Noun,Prep,Noun} # The plane to Madrid took off two hours late.
Elle a réservé une chambre calme avec vue sur la mer. {Noun,Vb,Vb,Det,Noun,Adj,Prep,Noun,Prep,Det,Noun} # She booked a quiet room with a sea view.
Le chauffeur du car a rangé nos valises dans la soute. {Det,Noun,Prep,Noun,Vb,Vb,Poss,Noun,Prep,Det,Noun} # The coach driver put our suitcases in the hold.
Nous louerons une petite voiture rouge à l'aéroport. {Noun,Vb,Det,Adj,Noun,Adj,Prep,Det,Noun} # We will rent a small red car at the airport.
Les touristes prennent beaucoup de photos devant la vieille église. {Det,Noun,Vb,Adv,Prep,Noun,Prep,Det,Adj,Noun} # The tourists take a lot of photos in front of the old church.
Il a perdu son billet de train pendant le voyage. {Noun,Vb,Vb,Poss,Noun,Prep,Noun,Prep,Det,Noun} # He lost his train ticket during the trip.
Notre hôtel se trouve dans une rue tranquille près de la gare. {Poss,Noun,Noun,Vb,Prep,Det,Noun,Adj,Adv,Prep,Det,Noun} # Our hotel is in a quiet street near the station.
Le guide nous a montré un chemin étroit vers le sommet. {Det,Noun,Noun,Vb,Vb,Det,Noun,Adj,Prep,Det,Noun} # The guide showed us a narrow path to the summit.
Nous sommes arrivés à Lisbonne tard dans la nuit. {Noun,Vb,Vb,Prep,Noun,Adv,Prep,Det,Noun} # We arrived in Lisbon late at night.
Elle voyage toujours avec un petit sac à dos léger. {Noun,Vb,Adv,Prep,Det,Adj,Noun,Prep,Noun,Adj} # She always travels with a small, light backpack.
Le ferry quitte le port à six heures du matin. {Det,Noun,Vb,Det,Noun,Prep,Val,Noun,Prep,Noun} # The ferry leaves the harbour at six in the morning.
Vous devez montrer votre passeport et votre carte d'embarquement. {Noun,Vb,Vb,Poss,Noun,Conj,Poss,Noun,Prep,Noun} # You must show your passport and your boarding pass.
Nous avons dormi dans un camping au bord d'une rivière. {Noun,Vb,Vb,Prep,Det,Noun,Prep,Det,Noun,Prep,Det,Noun} # We slept at a campsite beside a river.
Le métro était bondé parce que c'était l'heure de pointe. {Det,Noun,Vb,Adj,Conj,Conj,Noun,Vb,Det,Noun,Prep,Noun} # The metro was packed because it was rush hour.
Ils ont traversé la frontière en voiture sans aucun problème. {Noun,Vb,Vb,Det,Noun,Prep,Noun,Prep,Det,Noun} # They crossed the border by car without any problem.
Je préfère voyager en automne quand les plages sont vides. {Noun,Vb,Vb,Prep,Noun,Conj,Det,Noun,Vb,Adj} # I prefer to travel in autumn when the beaches are empty.
La route de montagne était fermée à cause de la neige. {Det,Noun,Prep,Noun,Vb,Adj,Prep,Noun,Prep,Det,Noun} # The mountain road was closed because of the snow.
Nous avons acheté des cartes postales pour toute la famille. {Noun,Vb,Vb,Det,Noun,Adj,Prep,Det,Det,Noun} # We bought postcards for the whole family.
Le taxi nous a déposés devant l'entrée principale du musée. {Det,Noun,Noun,Vb,Vb,Prep,Det,Noun,Adj,Prep,Noun} # The taxi dropped us off in front of the museum's main entrance.
Elle a visité trois pays différents pendant ses vacances d'été. {Noun,Vb,Vb,Val,Noun,Adj,Prep,Poss,Noun,Prep,Noun} # She visited three different countries during her summer holidays.
Le prochain bus pour le centre part dans dix minutes. {Det,Adj,Noun,Prep,Det,Noun,Vb,Prep,Val,Noun} # The next bus to the centre leaves in ten minutes.
Mon frère veut faire le tour de l'Italie à vélo. {Poss,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Prep,Noun} # My brother wants to tour Italy by bike.
Nous cherchons un restaurant pas trop cher près de l'hôtel. {Noun,Vb,Det,Noun,Adv,Adv,Adj,Adv,Prep,Det,Noun} # We are looking for a not-too-expensive restaurant near the hotel.
Le contrôleur vérifie les billets de tous les passagers. {Det,Noun,Vb,Det,Noun,Prep,Det,Det,Noun} # The inspector checks all the passengers' tickets.

# weather and nature
Un vent glacial souffle sur la côte depuis ce matin. {Det,Noun,Adj,Vb,Prep,Det,Noun,Prep,Det,Noun} # An icy wind has been blowing on the coast since this morning.
Les hirondelles reviennent chaque printemps dans notre grange. {Det,Noun,Vb,Det,Noun,Prep,Poss,Noun} # The swallows come back to our barn every spring.
Une épaisse couche de neige recouvre les toits du village. {Det,Adj,Noun,Prep,Noun,Vb,Det,Noun,Prep,Noun} # A thick layer of snow covers the roofs of the village.
Le vieux chêne du parc a perdu une grosse branche pendant la tempête. {Det,Adj,Noun,Prep,Noun,Vb,Vb,Det,Adj,Noun,Prep,Det,Noun} # The old oak in the park lost a big branch during the storm.
Il a plu toute la nuit et le jardin est inondé. {Noun,Vb,Vb,Det,Det,Noun,Conj,Det,Noun,Vb,Adj} # It rained all night and the garden is flooded.
Les abeilles butinent les fleurs jaunes du champ voisin. {Det,Noun,Vb,Det,Noun,Adj,Prep,Noun,Adj} # The bees gather nectar from the yellow flowers of the neighbouring field.
Nous avons vu un cerf au bord de la forêt ce matin. {Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Prep,Det,Noun,Det,Noun} # We saw a stag at the edge of the forest this morning.
Le soleil se couche plus tôt en hiver qu'en été. {Det,Noun,Noun,Vb,Adv,Adv,Prep,Noun,Conj,Prep,Noun} # The sun sets earlier in winter than in summer.
Un gros nuage noir cache la lune depuis dix minutes. {Det,Adj,Noun,Adj,Vb,Det,Noun,Prep,Val,Noun} # A big black cloud has been hiding the moon for ten minutes.
La rivière déborde souvent après les fortes pluies d'automne. {Det,Noun,Vb,Adv,Prep,Det,Adj,Noun,Prep,Noun} # The river often overflows after the heavy autumn rains.
Les enfants ramassent des coquillages sur la plage à marée basse. {Det,Noun,Vb,Det,Noun,Prep,Det,Noun,Prep,Noun,Adj} # The children collect shells on the beach at low tide.
Le jardinier taille les rosiers avant le début du printemps. {Det,Noun,Vb,Det,Noun,Prep,Det,Noun,Prep,Noun} # The gardener prunes the rose bushes before the start of spring.
Il fera très froid demain, surtout dans les montagnes. {Noun,Vb,Adv,Adj,Date,Adv,Prep,Det,Noun} # It will be very cold tomorrow, especially in the mountains.
Une petite grenouille verte saute dans la mare. {Det,Adj,Noun,Adj,Vb,Prep,Det,Noun} # A little green frog jumps into the pond.
Les feuilles mortes couvrent le sentier qui mène au lac. {Det,Noun,Adj,Vb,Det,Noun,Noun,Vb,Prep,Det,Noun} # Dead leaves cover the path that leads to the lake.
Le brouillard était si épais que nous roulions très lentement. {Det,Noun,Vb,Adv,Adj,Conj,Noun,Vb,Adv,Adv} # The fog was so thick that we drove very slowly.
Nos poules pondent moins d'œufs quand il fait froid. {Poss,Noun,Vb,Adv,Prep,Noun,Conj,Noun,Vb,Adj} # Our hens lay fewer eggs when it is cold.
Un orage violent a éclaté au milieu de la nuit. {Det,Noun,Adj,Vb,Vb,Prep,Det,Noun,Prep,Det,Noun} # A violent storm broke out in the middle of the night.
Le fermier a semé du blé dans le grand champ. {Det,Noun,Vb,Vb,Det,Noun,Prep,Det,Adj,Noun} # The farmer sowed wheat in the big field.
Les oiseaux construisent leur nid sous le toit de la grange. {Det,Noun,Vb,Poss,Noun,Prep,Det,Noun,Prep,Det,Noun} # The birds are building their nest under the barn roof.
La mer était agitée et les vagues frappaient les rochers. {Det,Noun,Vb,Adj,Conj,Det,Noun,Vb,Det,Noun} # The sea was rough and the waves were hitting the rocks.
Nous avons planté trois pommiers derrière la maison l'an dernier. {Noun,Vb,Vb,Val,Noun,Prep,Det,Noun,Det,Noun,Adj} # We planted three apple trees behind the house last year.
Le ciel est devenu rose juste avant le coucher du soleil. {Det,Noun,Vb,Vb,Adj,Adv,Prep,Det,Noun,Prep,Noun} # The sky turned pink just before sunset.
Les moutons broutent tranquillement sur la colline verte. {Det,Noun,Vb,Adv,Prep,Det,Noun,Adj} # The sheep graze peacefully on the green hill.
Quand la neige fond, le ruisseau devient un vrai torrent. {Conj,Det,Noun,Vb,Det,Noun,Vb,Det,Adj,Noun} # When the snow melts, the stream becomes a real torrent.

# health and the body
Le médecin m'a prescrit un sirop contre la toux. {Det,Noun,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun} # The doctor prescribed me a cough syrup.
Elle a mal au dos depuis son accident de vélo. {Noun,Vb,Noun,Prep,Det,Noun,Prep,Poss,Noun,Prep,Noun} # Her back has hurt since her bike accident.
Tu devrais boire beaucoup d'eau et dormir plus longtemps. {Noun,Vb,Vb,Adv,Prep,Noun,Conj,Vb,Adv,Adv} # You should drink a lot of water and sleep longer.
L'infirmière a changé le pansement du patient ce matin. {Det,Noun,Vb,Vb,Det,Noun,Prep,Noun,Det,Noun} # The nurse changed the patient's bandage this morning.
Mon grand frère s'est cassé la jambe en jouant au rugby. {Poss,Adj,Noun,Noun,Vb,Vb,Det,Noun,Prep,Vb,Prep,Det,Noun} # My big brother broke his leg playing rugby.
Le dentiste a soigné deux dents malades en une seule visite. {Det,Noun,Vb,Vb,Val,Noun,Adj,Prep,Det,Adj,Noun} # The dentist treated two bad teeth in a single visit.
Elle prend un comprimé chaque matin avec un grand verre d'eau. {Noun,Vb,Det,Noun,Det,Noun,Prep,Det,Adj,Noun,Prep,Noun} # She takes a tablet every morning with a large glass of water.
Il tousse beaucoup parce qu'il a attrapé un gros rhume. {Noun,Vb,Adv,Conj,Conj,Noun,Vb,Vb,Det,Adj,Noun} # He is coughing a lot because he caught a bad cold.
Les enfants doivent se laver les mains avant chaque repas. {Det,Noun,Vb,Noun,Vb,Det,Noun,Prep,Det,Noun} # Children must wash their hands before every meal.
Mon voisin marche lentement avec une canne depuis son opération. {Poss,Noun,Vb,Adv,Prep,Det,Noun,Prep,Poss,Noun} # My neighbour has walked slowly with a cane since his operation.
Le pharmacien nous a donné une crème pour les brûlures légères. {Det,Noun,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Adj} # The pharmacist gave us a cream for minor burns.
Je me sens fatigué quand je dors moins de six heures. {Noun,Noun,Vb,Adj,Conj,Noun,Vb,Adv,Prep,Val,Noun} # I feel tired when I sleep less than six hours.
Elle court trois fois par semaine pour rester en forme. {Noun,Vb,Val,Noun,Prep,Noun,Prep,Vb,Prep,Noun} # She runs three times a week to stay in shape.
Le chirurgien a opéré son genou droit mardi dernier. {Det,Noun,Vb,Vb,Poss,Noun,Adj,Date,Adj} # The surgeon operated on his right knee last Tuesday.
Ce médicament est très efficace contre les maux de tête. {Det,Noun,Vb,Adv,Adj,Prep,Det,Noun,Prep,Noun} # This medicine is very effective against headaches.

# shopping and money
Elle a acheté une jolie robe d'été en solde. {Noun,Vb,Vb,Det,Adj,Noun,Prep,Noun,Prep,Noun} # She bought a pretty summer dress on sale.
Ce magasin vend des meubles anciens et des lampes modernes. {Det,Noun,Vb,Det,Noun,Adj,Conj,Det,Noun,Adj} # This shop sells antique furniture and modern lamps.
Je cherche une paire de gants chauds pour l'hiver. {Noun,Vb,Det,Noun,Prep,Noun,Adj,Prep,Det,Noun} # I am looking for a pair of warm gloves for the winter.
Le vendeur m'a proposé un modèle moins cher. {Det,Noun,Noun,Vb,Vb,Det,Noun,Adv,Adj} # The salesman offered me a cheaper model.
Nous avons payé nos courses avec une carte bancaire. {Noun,Vb,Vb,Poss,Noun,Prep,Det,Noun,Adj} # We paid for our groceries with a bank card.
Ces chaussures noires sont trop étroites pour mes pieds. {Det,Noun,Adj,Vb,Adv,Adj,Prep,Poss,Noun} # These black shoes are too narrow for my feet.
Il a échangé sa chemise contre une taille plus grande. {Noun,Vb,Vb,Poss,Noun,Prep,Det,Noun,Adv,Adj} # He exchanged his shirt for a bigger size.
Le marché du dimanche propose beaucoup de produits locaux. {Det,Noun,Prep,Date,Vb,Adv,Prep,Noun,Adj} # The Sunday market offers a lot of local produce.
Elle compare toujours les prix avant d'acheter un appareil. {Noun,Vb,Adv,Det,Noun,Prep,Prep,Vb,Det,Noun} # She always compares prices before buying an appliance.
Ma mère a trouvé un beau manteau en laine dans cette boutique. {Poss,Noun,Vb,Vb,Det,Adj,Noun,Prep,Noun,Prep,Det,Noun} # My mother found a beautiful wool coat in this shop.
Les clients attendent patiemment devant la caisse du supermarché. {Det,Noun,Vb,Adv,Prep,Det,Noun,Prep,Noun} # The customers wait patiently at the supermarket checkout.
Ce téléphone coûte deux fois plus cher que mon ancien modèle. {Det,Noun,Vb,Val,Noun,Adv,Adv,Conj,Poss,Adj,Noun} # This phone costs twice as much as my old model.
Nous avons commandé un canapé gris sur un site français. {Noun,Vb,Vb,Det,Noun,Adj,Prep,Det,Noun,Adj} # We ordered a grey sofa from a French website.
La librairie du coin offre une réduction aux étudiants. {Det,Noun,Prep,Noun,Vb,Det,Noun,Prep,Det,Noun} # The corner bookshop gives students a discount.
Il a rapporté la lampe au magasin parce qu'elle ne marchait pas. {Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Conj,Conj,Noun,Negative,Vb,Adv} # He took the lamp back to the store because it did not work.

# family and friends
Ma cousine habite dans un petit village près de Toulouse. {Poss,Noun,Vb,Prep,Det,Adj,Noun,Adv,Prep,Noun} # My cousin lives in a small village near Toulouse.
Nos amis nous ont invités à dîner samedi soir. {Poss,Noun,Noun,Vb,Vb,Prep,Vb,Date,Noun} # Our friends invited us to dinner on Saturday evening.
Mon oncle raconte toujours des histoires drôles pendant les repas. {Poss,Noun,Vb,Adv,Det,Noun,Adj,Prep,Det,Noun} # My uncle always tells funny stories during meals.
Elle a offert un joli collier à sa mère pour son anniversaire. {Noun,Vb,Vb,Det,Adj,Noun,Prep,Poss,Noun,Prep,Poss,Noun} # She gave her mother a pretty necklace for her birthday.
Les deux frères se ressemblent beaucoup mais ils ont des caractères différents. {Det,Val,Noun,Noun,Vb,Adv,Conj,Noun,Vb,Det,Noun,Adj} # The two brothers look a lot alike but they have different personalities.
Ma fille aînée étudie la médecine à Bordeaux depuis deux ans. {Poss,Noun,Adj,Vb,Det,Noun,Prep,Noun,Prep,Val,Noun} # My eldest daughter has been studying medicine in Bordeaux for two years.
Nous passons chaque été chez les parents de mon mari. {Noun,Vb,Det,Noun,Prep,Det,Noun,Prep,Poss,Noun} # We spend every summer at my husband's parents' place.
Son petit frère a peur des gros chiens. {Poss,Adj,Noun,Vb,Noun,Prep,Adj,Noun} # His little brother is afraid of big dogs.
Mes voisins ont adopté un jeune chat très joueur. {Poss,Noun,Vb,Vb,Det,Adj,Noun,Adv,Adj} # My neighbours adopted a very playful young cat.
Elle téléphone à sa meilleure amie presque tous les jours. {Noun,Vb,Prep,Poss,Adj,Noun,Adv,Det,Det,Noun} # She phones her best friend almost every day.
Le bébé de ma sœur commence à marcher. {Det,Noun,Prep,Poss,Noun,Vb,Prep,Vb} # My sister's baby is starting to walk.
Mon père et mon oncle pêchent ensemble chaque dimanche matin. {Poss,Noun,Conj,Poss,Noun,Vb,Adv,Det,Date,Noun} # My father and my uncle fish together every Sunday morning.
Nous avons organisé une grande fête pour le mariage de Claire. {Noun,Vb,Vb,Det,Adj,Noun,Prep,Det,Noun,Prep,Noun} # We organised a big party for Claire's wedding.
Sa femme parle couramment trois langues étrangères. {Poss,Noun,Vb,Adv,Val,Noun,Adj} # His wife speaks three foreign languages fluently.
Les enfants de nos amis jouent dans le jardin avec le chien. {Det,Noun,Prep,Poss,Noun,Vb,Prep,Det,Noun,Prep,Det,Noun} # Our friends' children are playing in the garden with the dog.
Je connais Paul depuis l'école primaire. {Noun,Vb,Noun,Prep,Det,Noun,Adj} # I have known Paul since primary school.
Elle est plus patiente que son mari avec les enfants. {Noun,Vb,Adv,Adj,Conj,Poss,Noun,Prep,Det,Noun} # She is more patient than her husband with the children.
Mon neveu veut devenir pompier quand il sera grand. {Poss,Noun,Vb,Vb,Noun,Conj,Noun,Vb,Adj} # My nephew wants to become a firefighter when he grows up.
Nos parents ont vendu leur vieille maison de campagne. {Poss,Noun,Vb,Vb,Poss,Adj,Noun,Prep,Noun} # Our parents sold their old country house.
Il a présenté sa nouvelle copine à toute la famille. {Noun,Vb,Vb,Poss,Adj,Noun,Prep,Det,Det,Noun} # He introduced his new girlfriend to the whole family.
Ma tante nous envoie une longue lettre chaque hiver. {Poss,Noun,Noun,Vb,Det,Adj,Noun,Det,Noun} # My aunt sends us a long letter every winter.
Les jumelles portent souvent des vêtements de la même couleur. {Det,Noun,Vb,Adv,Det,Noun,Prep,Det,Adj,Noun} # The twin girls often wear clothes of the same colour.
Mon ami qui habite à Lyon viendra nous voir en mai. {Poss,Noun,Noun,Vb,Prep,Noun,Vb,Noun,Vb,Prep,Date} # My friend who lives in Lyon will come to see us in May.
Elle garde les enfants de sa voisine le mercredi. {Noun,Vb,Det,Noun,Prep,Poss,Noun,Det,Date} # She looks after her neighbour's children on Wednesdays.
Nous sommes très fiers de notre fils et de sa réussite. {Noun,Vb,Adv,Adj,Prep,Poss,Noun,Conj,Prep,Poss,Noun} # We are very proud of our son and of his success.

# around town
La mairie a installé des bancs neufs dans le parc. {Det,Noun,Vb,Vb,Det,Noun,Adj,Prep,Det,Noun} # The town hall installed new benches in the park.
Un nouveau cinéma ouvrira ses portes au centre en octobre. {Det,Adj,Noun,Vb,Poss,Noun,Prep,Det,Noun,Prep,Date} # A new cinema will open its doors downtown in October.
Les rues piétonnes sont très animées le samedi. {Det,Noun,Adj,Vb,Adv,Adj,Det,Date} # The pedestrian streets are very lively on Saturdays.
Le vieux pont de pierre relie les deux rives de la ville. {Det,Adj,Noun,Prep,Noun,Vb,Det,Val,Noun,Prep,Det,Noun} # The old stone bridge links the two banks of the city.
Il y a une petite boulangerie au coin de notre rue. {Noun,Noun,Vb,Det,Adj,Noun,Prep,Det,Noun,Prep,Poss,Noun} # There is a small bakery on the corner of our street.
Les pompiers sont arrivés rapidement sur le lieu de l'incendie. {Det,Noun,Vb,Vb,Adv,Prep,Det,Noun,Prep,Det,Noun} # The firefighters arrived quickly at the scene of the fire.
La bibliothèque municipale prête des livres et des films. {Det,Noun,Adj,Vb,Det,Noun,Conj,Det,Noun} # The public library lends books and films.
Notre quartier est plus calme depuis la fermeture de l'usine. {Poss,Noun,Vb,Adv,Adj,Prep,Det,Noun,Prep,Det,Noun} # Our neighbourhood has been quieter since the factory closed.
Les voitures roulent trop vite devant l'école primaire. {Det,Noun,Vb,Adv,Adv,Prep,Det,Noun,Adj} # Cars drive too fast in front of the primary school.
Le maire a promis de réparer les trottoirs abîmés. {Det,Noun,Vb,Vb,Prep,Vb,Det,Noun,Adj} # The mayor promised to repair the damaged sidewalks.
Un grand marché couvert se tient sur la place chaque jeudi. {Det,Adj,Noun,Adj,Noun,Vb,Prep,Det,Noun,Det,Date} # A big covered market is held on the square every Thursday.
La pharmacie de garde reste ouverte toute la nuit. {Det,Noun,Prep,Noun,Vb,Adj,Det,Det,Noun} # The on-call pharmacy stays open all night.
Nous habitons un immeuble ancien sans ascenseur. {Noun,Vb,Det,Noun,Adj,Prep,Noun} # We live in an old building without a lift.
Le tramway passe devant la gare toutes les dix minutes. {Det,Noun,Vb,Prep,Det,Noun,Det,Det,Val,Noun} # The tram goes past the station every ten minutes.
Les habitants du village se réunissent sur la place quand il fait beau. {Det,Noun,Prep,Noun,Noun,Vb,Prep,Det,Noun,Conj,Noun,Vb,Adj} # The villagers gather on the square when the weather is nice.

# leisure, sport and culture
Nous regardons un vieux film policier chaque vendredi soir. {Noun,Vb,Det,Adj,Noun,Adj,Det,Date,Noun} # We watch an old detective film every Friday evening.
Elle joue du piano depuis son enfance et chante très bien. {Noun,Vb,Prep,Noun,Prep,Poss,Noun,Conj,Vb,Adv,Adv} # She has played the piano since childhood and sings very well.
Mon frère collectionne les vieilles pièces de monnaie. {Poss,Noun,Vb,Det,Adj,Noun,Prep,Noun} # My brother collects old coins.
L'équipe locale a perdu le match contre une équipe plus forte. {Det,Noun,Adj,Vb,Vb,Det,Noun,Prep,Det,Noun,Adv,Adj} # The local team lost the game against a stronger team.
Nous faisons une longue promenade en forêt chaque dimanche. {Noun,Vb,Det,Adj,Noun,Prep,Noun,Det,Date} # We go for a long walk in the forest every Sunday.
Il a lu ce gros roman en trois jours seulement. {Noun,Vb,Vb,Det,Adj,Noun,Prep,Val,Noun,Adv} # He read this big novel in only three days.
Les enfants ont construit une cabane en bois au fond du jardin. {Det,Noun,Vb,Vb,Det,Noun,Prep,Noun,Prep,Det,Noun,Prep,Noun} # The children built a wooden hut at the bottom of the garden.
Elle peint des paysages colorés dans son petit atelier. {Noun,Vb,Det,Noun,Adj,Prep,Poss,Adj,Noun} # She paints colourful landscapes in her little studio.
Mon père regarde le journal télévisé après le dîner. {Poss,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun} # My father watches the TV news after dinner.
Nous irons au théâtre samedi si nous trouvons des places. {Noun,Vb,Prep,Det,Noun,Date,Conj,Noun,Vb,Det,Noun} # We will go to the theatre on Saturday if we find seats.
Le concert a commencé tard à cause d'un problème technique. {Det,Noun,Vb,Vb,Adv,Prep,Noun,Prep,Det,Noun,Adj} # The concert started late because of a technical problem.
Il nage dans la piscine municipale deux fois par semaine. {Noun,Vb,Prep,Det,Noun,Adj,Val,Noun,Prep,Noun} # He swims in the public pool twice a week.
Les joueurs s'entraînent dur avant le tournoi régional. {Det,Noun,Noun,Vb,Adv,Prep,Det,Noun,Adj} # The players train hard before the regional tournament.
Elle a appris à tricoter avec sa voisine cet hiver. {Noun,Vb,Vb,Prep,Vb,Prep,Poss,Noun,Det,Noun} # She learned to knit with her neighbour this winter.
Nous avons écouté un excellent groupe de jazz dans un petit bar. {Noun,Vb,Vb,Det,Adj,Noun,Prep,Noun,Prep,Det,Adj,Noun} # We listened to an excellent jazz band in a small bar.

# questions, requests and negation
Où as-tu rangé les clés de la voiture ? {QuestionWord,Vb,Noun,Vb,Det,Noun,Prep,Det,Noun} # Where did you put the car keys?
Pourquoi le magasin est-il fermé aujourd'hui ? {QuestionWord,Det,Noun,Vb,Noun,Adj,Date} # Why is the store closed today?
Quand commencent les vacances scolaires cette année ? {QuestionWord,Vb,Det,Noun,Adj,Det,Noun} # When do the school holidays start this year?
Combien de personnes viendront à la fête samedi ? {QuestionWord,Prep,Noun,Vb,Prep,Det,Noun,Date} # How many people will come to the party on Saturday?
Quel film voulez-vous regarder ce soir ? {QuestionWord,Noun,Vb,Noun,Vb,Det,Noun} # Which film do you want to watch tonight?
Comment fonctionne cette nouvelle machine à café ? {QuestionWord,Vb,Det,Adj,Noun,Prep,Noun} # How does this new coffee machine work?
Qui a laissé la fenêtre ouverte pendant la nuit ? {QuestionWord,Vb,Vb,Det,Noun,Adj,Prep,Det,Noun} # Who left the window open during the night?
Pouvez-vous répéter la dernière phrase plus lentement ? {Vb,Noun,Vb,Det,Adj,Noun,Adv,Adv} # Can you repeat the last sentence more slowly?
Ferme bien la porte du garage avant de partir. {Vb,Adv,Det,Noun,Prep,Noun,Prep,Prep,Vb} # Close the garage door properly before leaving.
Mets ton bonnet et tes gants parce qu'il fait froid. {Vb,Poss,Noun,Conj,Poss,Noun,Conj,Conj,Noun,Vb,Adj} # Put on your hat and your gloves because it is cold.
N'oubliez pas vos billets et vos papiers d'identité. {Negative,Vb,Adv,Poss,Noun,Conj,Poss,Noun,Prep,Noun} # Do not forget your tickets and your identity papers.
Je ne trouve plus mon portefeuille ni mon téléphone. {Noun,Negative,Vb,Adv,Poss,Noun,Conj,Poss,Noun} # I can no longer find my wallet or my phone.
Elle n'a jamais visité le sud de la France. {Noun,Negative,Vb,Adv,Vb,Det,Noun,Prep,Det,Noun} # She has never visited the south of France.
Nous ne pouvons pas venir parce que notre voiture est en panne. {Noun,Negative,Vb,Adv,Vb,Conj,Conj,Poss,Noun,Vb,Prep,Noun} # We cannot come because our car has broken down.
Bonjour, je voudrais réserver une table pour quatre personnes. {Expr,Noun,Vb,Vb,Det,Noun,Prep,Val,Noun} # Hello, I would like to book a table for four people.

# passé composé
Elle est née en mars. {Pronoun,Aux,PastParticiple,Prep,Month} # She was born in March.
Ils sont arrivés hier soir. {Pronoun,Aux,PastParticiple,Date,Noun} # They arrived last night.
Il est resté chez lui. {Pronoun,Aux,PastParticiple,Prep,Pronoun} # He stayed at home.
Cette maison a été construite rapidement. {Det,Noun,Aux,Aux,PastParticiple,Adv} # This house was built quickly.

# object and reflexive pronouns
Elle s'est levée tôt. {Pronoun,Pronoun,Aux,PastParticiple,Adv} # She got up early.

# negation
Il n'y a plus de lait. {Pronoun,Neg,Pronoun,Pres,Adv,Prep,Noun} # There is no more milk.

# imperatives
Ferme la porte. {Imperative,Det,Noun} # Close the door.
Donnez-moi votre adresse. {Imperative,Pronoun,Poss,Noun} # Give me your address.
Ne touchez pas ce tableau. {Neg,Imperative,Adv,Det,Noun} # Do not touch this painting.

# numbers and times
J'ai trois frères et deux sœurs. {Pronoun,Pres,Card,Plural,Conj,Card,Plural} # I have three brothers and two sisters.
Il a vingt ans. {Pronoun,Pres,Card,Plural} # He is twenty years old.

# subordinate and relative clauses
Je pense que tu as raison. {Pronoun,Pres,Conj,Pronoun,Pres,Noun} # I think that you are right.
`

test('tagger-spec:', function (t) {
  nlp.assertSpec(t, spec, here)
  t.end()
})
