export interface DictEntry {
  lemma: string;
  translation: string;
  pos: string; // Noun, Verb, Adjective, Adverb, Pronoun, Preposition, Conjunction, Article
  gender?: string;
  number?: string;
  case?: string;
  sampleSentence: string;
  sampleTranslation: string;
}

export const GERMAN_DICTIONARY: Record<string, DictEntry> = {
  // Nouns
  "frühstück": {
    lemma: "Frühstück",
    translation: "Breakfast",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Ich esse ein großes Frühstück mit Brot und Käse.",
    sampleTranslation: "I am eating a big breakfast with bread and cheese."
  },
  "brot": {
    lemma: "Brot",
    translation: "Bread",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Dative case",
    sampleSentence: "Ich habe frisches Brot zum Abendessen gekauft.",
    sampleTranslation: "I bought fresh bread for dinner."
  },
  "käse": {
    lemma: "Käse",
    translation: "Cheese",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Dative case",
    sampleSentence: "Der Schweizer Käse schmeckt sehr gut.",
    sampleTranslation: "The Swiss cheese tastes very good."
  },
  "kaffee": {
    lemma: "Kaffee",
    translation: "Coffee",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Dann trinke ich einen heißen Kaffee.",
    sampleTranslation: "Then I drink a hot coffee."
  },
  "arbeit": {
    lemma: "Arbeit",
    translation: "Work / Job",
    pos: "Noun",
    gender: "Feminine",
    number: "Singular",
    case: "Dative case",
    sampleSentence: "Jeden Morgen fahre ich mit dem Bus zur Arbeit.",
    sampleTranslation: "Every morning I take the bus to work."
  },
  "bus": {
    lemma: "Bus",
    translation: "Bus",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Der Bus war heute Morgen sehr pünktlich.",
    sampleTranslation: "The bus was very punctual this morning."
  },
  "platz": {
    lemma: "Platz",
    translation: "Seat / Space",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Im Bus habe ich noch einen freien Platz gefunden.",
    sampleTranslation: "I found a free seat on the bus."
  },
  "freundin": {
    lemma: "Freundin",
    translation: "Girlfriend / Female Friend",
    pos: "Noun",
    gender: "Feminine",
    number: "Singular",
    case: "Dative case",
    sampleSentence: "Abends gehe ich mit meiner Freundin spazieren.",
    sampleTranslation: "In the evening I go for a walk with my girlfriend."
  },
  "film": {
    lemma: "Film",
    translation: "Movie / Film",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Wir sehen uns zusammen einen lustigen Film an.",
    sampleTranslation: "We are watching a funny movie together."
  },
  "kaninchenbau": {
    lemma: "Kaninchenbau",
    translation: "Rabbit hole",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Alice folgte dem weißen Kaninchen in den tiefen Kaninchenbau.",
    sampleTranslation: "Alice followed the white rabbit down into the deep rabbit hole."
  },
  "schwester": {
    lemma: "Schwester",
    translation: "Sister",
    pos: "Noun",
    gender: "Feminine",
    number: "Singular",
    case: "Dative case",
    sampleSentence: "Sie saß bei ihrer Schwester am kühlen Flussufer.",
    sampleTranslation: "She sat by her sister on the cool riverbank."
  },
  "ufer": {
    lemma: "Ufer",
    translation: "Bank / Shore",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Dative case",
    sampleSentence: "Das Wasser am Ufer war ruhig und klar.",
    sampleTranslation: "The water at the riverbank was calm and clear."
  },
  "buch": {
    lemma: "Buch",
    translation: "Book",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Das alte Buch hatte viele wunderschöne Bilder.",
    sampleTranslation: "The old book had many beautiful pictures."
  },
  "bilder": {
    lemma: "Bilder",
    translation: "Pictures / Illustrations",
    pos: "Noun",
    gender: "Neutral",
    number: "Plural",
    case: "Nominative case",
    sampleSentence: "Ein Buch ohne Bilder ist oft langweilig.",
    sampleTranslation: "A book without pictures is often boring."
  },
  "gespräche": {
    lemma: "Gespräche",
    translation: "Conversations / Dialogues",
    pos: "Noun",
    gender: "Neutral",
    number: "Plural",
    case: "Nominative case",
    sampleSentence: "Die Gespräche in der Geschichte waren sehr lustig.",
    sampleTranslation: "The conversations in the story were very funny."
  },
  "prinz": {
    lemma: "Prinz",
    translation: "Prince",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Der kleine Prinz wohnte auf einem winzigen Asteroiden.",
    sampleTranslation: "The little prince lived on a tiny asteroid."
  },
  "freund": {
    lemma: "Freund",
    translation: "Friend",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Du bist mein bester Freund auf der ganzen Welt.",
    sampleTranslation: "You are my best friend in the whole world."
  },
  "welt": {
    lemma: "Welt",
    translation: "World",
    pos: "Noun",
    gender: "Feminine",
    number: "Singular",
    case: "Dative case",
    sampleSentence: "Es gibt so viele schöne Dinge auf dieser Welt.",
    sampleTranslation: "There are so many beautiful things in this world."
  },
  "zeichnung": {
    lemma: "Zeichnung",
    translation: "Drawing / Sketch",
    pos: "Noun",
    gender: "Feminine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Er zeigte stolz seine erste Zeichnung.",
    sampleTranslation: "He proudly showed his first drawing."
  },
  "schaf": {
    lemma: "Schaf",
    translation: "Sheep",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Bitte zeichne mir ein kleines Schaf!",
    sampleTranslation: "Please draw me a little sheep!"
  },
  "zyklon": {
    lemma: "Zyklon",
    translation: "Cyclone / Tornado",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Ein gewaltiger Zyklon hob das Haus in die Luft.",
    sampleTranslation: "A powerful cyclone lifted the house into the air."
  },
  "haus": {
    lemma: "Haus",
    translation: "House",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Das kleine Holzhaus stand mitten in Kansas.",
    sampleTranslation: "The small wooden house stood in the middle of Kansas."
  },
  "zauberer": {
    lemma: "Zauberer",
    translation: "Wizard / Magician",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Der mächtige Zauberer lebt in der Smaragdenstadt.",
    sampleTranslation: "The powerful wizard lives in the Emerald City."
  },
  "wald": {
    lemma: "Wald",
    translation: "Forest / Woods",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Der Weg führte tief durch den dunklen Wald.",
    sampleTranslation: "The path led deep through the dark forest."
  },
  "löwe": {
    lemma: "Löwe",
    translation: "Lion",
    pos: "Noun",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Der feige Löwe wünschte sich mehr Mut.",
    sampleTranslation: "The cowardly lion wished for more courage."
  },
  "stk": {
    lemma: "Stück",
    translation: "Piece",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Er fand ein ganz besonderes Stück Holz.",
    sampleTranslation: "He found a very special piece of wood."
  },
  "holz": {
    lemma: "Holz",
    translation: "Wood",
    pos: "Noun",
    gender: "Neutral",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Das Stück Holz fing plötzlich an zu sprechen.",
    sampleTranslation: "The piece of wood suddenly started to speak."
  },
  "puppe": {
    lemma: "Puppe",
    translation: "Puppet / Marionette",
    pos: "Noun",
    gender: "Feminine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Geppetto schnitzte eine wunderbare Puppe aus Holz.",
    sampleTranslation: "Geppetto carved a wonderful puppet out of wood."
  },
  "nase": {
    lemma: "Nase",
    translation: "Nose",
    pos: "Noun",
    gender: "Feminine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Immer wenn Pinocchio lügte, wuchs seine Nase.",
    sampleTranslation: "Whenever Pinocchio lied, his nose grew."
  },

  // Verbs
  "trinke": {
    lemma: "trinken",
    translation: "Drink",
    pos: "Verb",
    number: "Singular",
    case: "Present tense",
    sampleSentence: "Dann trinke ich einen Kaffee.",
    sampleTranslation: "Then I drink a coffee."
  },
  "trinkt": {
    lemma: "trinken",
    translation: "Drinks",
    pos: "Verb",
    number: "Singular",
    case: "Present tense",
    sampleSentence: "Er trinkt jeden Morgen ein Glas frische Milch.",
    sampleTranslation: "He drinks a glass of fresh milk every morning."
  },
  "esse": {
    lemma: "essen",
    translation: "Eat",
    pos: "Verb",
    number: "Singular",
    case: "Present tense",
    sampleSentence: "Ich esse ein großes Frühstück mit Brot und Käse.",
    sampleTranslation: "I am eating a big breakfast with bread and cheese."
  },
  "isst": {
    lemma: "essen",
    translation: "Eats",
    pos: "Verb",
    number: "Singular",
    case: "Present tense",
    sampleSentence: "Sie isst gerne frisches Obst am Nachmittag.",
    sampleTranslation: "She likes to eat fresh fruit in the afternoon."
  },
  "stehe": {
    lemma: "aufstehen",
    translation: "Get up / Stand up",
    pos: "Verb",
    number: "Singular",
    case: "Present tense",
    sampleSentence: "Ich stehe um sieben Uhr auf.",
    sampleTranslation: "I get up at seven o'clock."
  },
  "fahre": {
    lemma: "fahren",
    translation: "Drive / Travel / Go by vehicle",
    pos: "Verb",
    number: "Singular",
    case: "Present tense",
    sampleSentence: "Um neun Uhr fahre ich mit dem Bus zur Arbeit.",
    sampleTranslation: "At nine o'clock I go to work by bus."
  },
  "gehe": {
    lemma: "gehen",
    translation: "Go / Walk",
    pos: "Verb",
    number: "Singular",
    case: "Present tense",
    sampleSentence: "Abends gehe ich nach Hause.",
    sampleTranslation: "In the evening I go home."
  },
  "sehen": {
    lemma: "sehen",
    translation: "See / Watch",
    pos: "Verb",
    number: "Plural",
    case: "Present tense",
    sampleSentence: "Wir sehen einen lustigen Film im Kino.",
    sampleTranslation: "We are watching a funny movie at the cinema."
  },
  "fing": {
    lemma: "anfangen",
    translation: "Began / Started",
    pos: "Verb",
    number: "Singular",
    case: "Past tense (Präteritum)",
    sampleSentence: "Alice fing an sich auf der Wiese zu langweilen.",
    sampleTranslation: "Alice began to get bored on the meadow."
  },
  "sagte": {
    lemma: "sagen",
    translation: "Said",
    pos: "Verb",
    number: "Singular",
    case: "Past tense (Präteritum)",
    sampleSentence: "Der kleine Prinz sagte leise Hallo.",
    sampleTranslation: "The little prince softly said hello."
  },
  "wirbelte": {
    lemma: "wirbeln",
    translation: "Whirled / Swirled",
    pos: "Verb",
    number: "Singular",
    case: "Past tense (Präteritum)",
    sampleSentence: "Das Haus wirbelte ein paarmal durch die Luft.",
    sampleTranslation: "The house swirled a few times through the air."
  },

  // Adjectives
  "großes": {
    lemma: "groß",
    translation: "Big / Large",
    pos: "Adjective",
    gender: "Neutral",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Ich esse ein großes Frühstück mit Brot und Käse.",
    sampleTranslation: "I am eating a big breakfast with bread and cheese."
  },
  "groß": {
    lemma: "groß",
    translation: "Big / Tall",
    pos: "Adjective",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Der Baum im Garten ist sehr groß.",
    sampleTranslation: "The tree in the garden is very big."
  },
  "kleine": {
    lemma: "klein",
    translation: "Little / Small",
    pos: "Adjective",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Der kleine Prinz schaute zu den Sternen.",
    sampleTranslation: "The little prince looked at the stars."
  },
  "kleines": {
    lemma: "klein",
    translation: "Little / Small",
    pos: "Adjective",
    gender: "Neutral",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Sie wohnte in einem kleinen süßen Haus.",
    sampleTranslation: "She lived in a sweet little house."
  },
  "früh": {
    lemma: "früh",
    translation: "Early",
    pos: "Adjective",
    case: "Adverbial",
    sampleSentence: "Am Samstag ist es noch sehr früh.",
    sampleTranslation: "On Saturday it is still very early."
  },
  "voll": {
    lemma: "voll",
    translation: "Full / Crowded",
    pos: "Adjective",
    case: "Predicative",
    sampleSentence: "Der Bus war am Morgen komplett voll.",
    sampleTranslation: "The bus was completely full in the morning."
  },
  "lustigen": {
    lemma: "lustig",
    translation: "Funny / Amusing",
    pos: "Adjective",
    gender: "Masculine",
    number: "Singular",
    case: "Accusative case",
    sampleSentence: "Wir haben uns einen sehr lustigen Film angesehen.",
    sampleTranslation: "We watched a very funny movie."
  },
  "müde": {
    lemma: "müde",
    translation: "Tired",
    pos: "Adjective",
    case: "Predicative",
    sampleSentence: "Ich bin sehr müde nach dem langen Arbeitstag.",
    sampleTranslation: "I am very tired after the long workday."
  },
  "feige": {
    lemma: "feige",
    translation: "Cowardly",
    pos: "Adjective",
    gender: "Masculine",
    number: "Singular",
    case: "Nominative case",
    sampleSentence: "Der feige Löwe erschrak vor seinem eigenen Schatten.",
    sampleTranslation: "The cowardly lion got scared of his own shadow."
  },
  "silbernen": {
    lemma: "silbern",
    translation: "Silver",
    pos: "Adjective",
    number: "Plural",
    case: "Accusative case",
    sampleSentence: "Sie trug die zauberhaften silbernen Schuhe.",
    sampleTranslation: "She wore the magical silver shoes."
  }
};
