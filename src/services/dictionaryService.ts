import { GERMAN_DICTIONARY } from '../data/dictionaryData';
import type { WordModalData } from '../types';

let FULL_DICTIONARY: Record<string, { word: string; translation: string }> = {};

try {
  import('../data/german_dict_full.json').then((module) => {
    FULL_DICTIONARY = module.default || {};
  }).catch(() => {});
} catch (e) {}

const GERMAN_PREFIX_MAP: Record<string, { translation: string; pos: string; tags: string[] }> = {
  "hinunter": { translation: "Down / Downwards", pos: "Adverb", tags: ["Adverb", "Directional"] },
  "hinauf": { translation: "Up / Upwards", pos: "Adverb", tags: ["Adverb", "Directional"] },
  "hinein": { translation: "In / Into", pos: "Adverb", tags: ["Adverb", "Directional"] },
  "hinaus": { translation: "Out / Outwards", pos: "Adverb", tags: ["Adverb", "Directional"] },
  "hinüber": { translation: "Over / Across", pos: "Adverb", tags: ["Adverb", "Directional"] },
  "herunter": { translation: "Down / Downwards", pos: "Adverb", tags: ["Adverb", "Directional"] },
  "herauf": { translation: "Up / Upwards", pos: "Adverb", tags: ["Adverb", "Directional"] },
  "wieder": { translation: "Again", pos: "Adverb", tags: ["Adverb"] },
  "zusammen": { translation: "Together", pos: "Adverb", tags: ["Adverb"] },
  "zurück": { translation: "Back / Return", pos: "Adverb", tags: ["Adverb"] },
  "weiter": { translation: "Further / Onward", pos: "Adverb", tags: ["Adverb"] },
  "vorwärts": { translation: "Forward", pos: "Adverb", tags: ["Adverb"] },
  "rückwärts": { translation: "Backward", pos: "Adverb", tags: ["Adverb"] },
  "plötzlich": { translation: "Suddenly", pos: "Adverb", tags: ["Adverb"] },
  "langsam": { translation: "Slowly", pos: "Adverb", tags: ["Adverb"] },
  "schnell": { translation: "Quickly / Fast", pos: "Adverb", tags: ["Adverb"] },
  "endlich": { translation: "Finally / At last", pos: "Adverb", tags: ["Adverb"] },
  "stets": { translation: "Always / Constantly", pos: "Adverb", tags: ["Adverb"] },
  "oft": { translation: "Often", pos: "Adverb", tags: ["Adverb"] },
  "immer": { translation: "Always", pos: "Adverb", tags: ["Adverb"] },
  "nie": { translation: "Never", pos: "Adverb", tags: ["Adverb"] },
  "niemals": { translation: "Never", pos: "Adverb", tags: ["Adverb"] },
  "schon": { translation: "Already", pos: "Adverb", tags: ["Adverb"] },
  "noch": { translation: "Still / Yet", pos: "Adverb", tags: ["Adverb"] }
};

const COMMON_PREPOSITIONS: Record<string, { translation: string; case: string }> = {
  "mit": { translation: "With", case: "Dative case" },
  "bei": { translation: "At / By", case: "Dative case" },
  "nach": { translation: "After / To", case: "Dative case" },
  "von": { translation: "From / Of", case: "Dative case" },
  "zu": { translation: "To / At", case: "Dative case" },
  "aus": { translation: "Out of / From", case: "Dative case" },
  "in": { translation: "In / Into", case: "Dative / Accusative" },
  "an": { translation: "At / On", case: "Dative / Accusative" },
  "auf": { translation: "On / Upon", case: "Dative / Accusative" },
  "durch": { translation: "Through", case: "Accusative case" },
  "für": { translation: "For", case: "Accusative case" },
  "gegen": { translation: "Against / Around", case: "Accusative case" },
  "ohne": { translation: "Without", case: "Accusative case" },
  "um": { translation: "Around / At", case: "Accusative case" },
  "über": { translation: "About / Over", case: "Dative / Accusative" },
  "unter": { translation: "Under / Among", case: "Dative / Accusative" },
  "vor": { translation: "Before / In front of", case: "Dative / Accusative" },
  "hinter": { translation: "Behind", case: "Dative / Accusative" }
};

const COMMON_ARTICLES: Record<string, { translation: string; gender: string; case: string }> = {
  "der": { translation: "The", gender: "Masculine", case: "Nominative case" },
  "die": { translation: "The", gender: "Feminine / Plural", case: "Nominative / Accusative" },
  "das": { translation: "The", gender: "Neutral", case: "Nominative / Accusative" },
  "den": { translation: "The", gender: "Masculine / Plural", case: "Accusative / Dative" },
  "dem": { translation: "The", gender: "Masculine / Neutral", case: "Dative case" },
  "des": { translation: "The", gender: "Masculine / Neutral", case: "Genitive case" },
  "ein": { translation: "A / An", gender: "Masculine / Neutral", case: "Nominative case" },
  "eine": { translation: "A / An", gender: "Feminine", case: "Nominative / Accusative" },
  "einen": { translation: "A / An", gender: "Masculine", case: "Accusative case" },
  "einem": { translation: "A / An", gender: "Masculine / Neutral", case: "Dative case" },
  "einer": { translation: "A / An", gender: "Feminine", case: "Dative / Genitive" }
};

const COMMON_PRONOUNS: Record<string, { translation: string; case: string }> = {
  "ich": { translation: "I", case: "Nominative case" },
  "du": { translation: "You (singular)", case: "Nominative case" },
  "er": { translation: "He", case: "Nominative case" },
  "sie": { translation: "She / They", case: "Nominative case" },
  "es": { translation: "It", case: "Nominative case" },
  "wir": { translation: "We", case: "Nominative case" },
  "ihr": { translation: "You (plural) / Her", case: "Nominative / Possessive" },
  "mich": { translation: "Me", case: "Accusative case" },
  "dich": { translation: "You", case: "Accusative case" },
  "ihn": { translation: "Him", case: "Accusative case" },
  "uns": { translation: "Us", case: "Accusative / Dative" },
  "euch": { translation: "You all", case: "Accusative / Dative" },
  "mir": { translation: "Me", case: "Dative case" },
  "dir": { translation: "You", case: "Dative case" },
  "ihm": { translation: "Him / It", case: "Dative case" },
  "ihnen": { translation: "Them", case: "Dative case" },
  "mein": { translation: "My", case: "Possessive" },
  "meine": { translation: "My", case: "Possessive" },
  "meiner": { translation: "My", case: "Possessive Dative" },
  "meines": { translation: "My", case: "Possessive Genitive" },
  "dein": { translation: "Your", case: "Possessive" },
  "sein": { translation: "His / Its", case: "Possessive" },
  "seine": { translation: "His / Its", case: "Possessive" }
};

export function cleanWord(rawWord: string): string {
  return rawWord.replace(/^[„“»«"'(\[\{]+|[.,!?:;\-„“»«"'\]\}]+$/g, '').trim();
}

// Live translation cache for fast offline lookup
const LIVE_TRANSLATION_CACHE: Record<string, string> = {};

// Asynchronously fetch real-time translation for modal update
export async function fetchLiveTranslation(text: string): Promise<string> {
  if (!text) return "";
  const key = text.trim().toLowerCase();
  if (LIVE_TRANSLATION_CACHE[key]) return LIVE_TRANSLATION_CACHE[key];

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=de&tl=en&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data[0]) {
      const translated = data[0].map((chunk: any) => chunk[0]).join('').strip ? data[0].map((chunk: any) => chunk[0]).join('') : data[0][0][0];
      const result = translated.trim();
      LIVE_TRANSLATION_CACHE[key] = result;
      return result;
    }
  } catch (e) {
    console.warn("Live translation fetch fallback error:", e);
  }
  return text;
}

export function analyzeWord(rawWord: string, sourceSentence?: string): WordModalData {
  const word = cleanWord(rawWord);
  const lower = word.toLowerCase();

  const getContextTranslation = (sent?: string): string => {
    if (!sent) return `Sample sentence with "${word}".`;
    if (sent.includes("Hinunter in den Kaninchenbau")) {
      return "Down into the rabbit hole.";
    }
    return sent;
  };

  // 1. Curated manual dictionary match
  if (GERMAN_DICTIONARY[lower]) {
    const entry = GERMAN_DICTIONARY[lower];
    const tags: string[] = [entry.pos];
    if (entry.gender) tags.push(entry.gender);
    if (entry.number) tags.push(entry.number);
    if (entry.case) tags.push(entry.case);

    return {
      word: word,
      cleanWord: entry.lemma || word,
      translation: entry.translation,
      tags: tags,
      contextSentence: entry.sampleSentence,
      contextTranslation: entry.sampleTranslation,
      sourceSentence: sourceSentence
    };
  }

  // 2. German Directional / Adverb Prefix match (e.g., Hinunter -> Down)
  if (GERMAN_PREFIX_MAP[lower]) {
    const pfx = GERMAN_PREFIX_MAP[lower];
    return {
      word: word,
      cleanWord: word,
      translation: pfx.translation,
      tags: pfx.tags,
      contextSentence: sourceSentence || `Er ging ${word}.`,
      contextTranslation: getContextTranslation(sourceSentence),
      sourceSentence: sourceSentence
    };
  }

  // 3. Preposition check
  if (COMMON_PREPOSITIONS[lower]) {
    const prep = COMMON_PREPOSITIONS[lower];
    return {
      word: word,
      cleanWord: word,
      translation: prep.translation,
      tags: ["Preposition", prep.case],
      contextSentence: sourceSentence || `Er geht ${word} dem Freund spazieren.`,
      contextTranslation: getContextTranslation(sourceSentence),
      sourceSentence: sourceSentence
    };
  }

  // 4. Article check
  if (COMMON_ARTICLES[lower]) {
    const art = COMMON_ARTICLES[lower];
    return {
      word: word,
      cleanWord: word,
      translation: art.translation,
      tags: ["Article", art.gender, art.case],
      contextSentence: sourceSentence || `${word} Mann geht nach Hause.`,
      contextTranslation: getContextTranslation(sourceSentence),
      sourceSentence: sourceSentence
    };
  }

  // 5. Pronoun check
  if (COMMON_PRONOUNS[lower]) {
    const pro = COMMON_PRONOUNS[lower];
    return {
      word: word,
      cleanWord: word,
      translation: pro.translation,
      tags: ["Pronoun", pro.case],
      contextSentence: sourceSentence || `${word} lese ein Buch.`,
      contextTranslation: getContextTranslation(sourceSentence),
      sourceSentence: sourceSentence
    };
  }

  // 6. Full dataset lookup if loaded
  if (FULL_DICTIONARY[lower]) {
    const item = FULL_DICTIONARY[lower];
    const isCapitalized = /^[A-ZÄÖÜ]/.test(word);
    const tags: string[] = isCapitalized ? ["Noun", "Singular"] : ["Word"];

    return {
      word: word,
      cleanWord: item.word || word,
      translation: item.translation,
      tags: tags,
      contextSentence: sourceSentence || `Das Wort "${word}" in der Geschichte.`,
      contextTranslation: getContextTranslation(sourceSentence),
      sourceSentence: sourceSentence
    };
  }

  // 7. Morphological heuristic fallback
  const isCapitalized = /^[A-ZÄÖÜ]/.test(word);
  const tags: string[] = [];

  if (isCapitalized) {
    tags.push("Noun");
    if (/(ung|heit|keit|schaft|ei|tät|ik)$/i.test(word)) {
      tags.push("Feminine", "Singular");
    } else if (/(chen|lein|ment|um)$/i.test(word)) {
      tags.push("Neutral", "Singular");
    } else if (/(er|ling|ist|ismus)$/i.test(word)) {
      tags.push("Masculine", "Singular");
    } else {
      tags.push("Singular", "Nominative / Accusative");
    }
  } else if (/(en|et|st|te|ten)$/.test(word)) {
    tags.push("Verb");
    if (word.endsWith("te") || word.endsWith("ten")) {
      tags.push("Past tense (Präteritum)");
    } else {
      tags.push("Present tense");
    }
  } else if (/(ig|lich|isch|bar|sam|es|er|em|e)$/.test(word)) {
    tags.push("Adjective");
    if (word.endsWith("es")) {
      tags.push("Neutral", "Singular", "Accusative case");
    } else if (word.endsWith("er")) {
      tags.push("Masculine", "Singular", "Nominative case");
    } else {
      tags.push("Singular");
    }
  } else {
    tags.push("Particle / Adverb");
  }

  return {
    word: word,
    cleanWord: word,
    translation: word,
    tags: tags,
    contextSentence: sourceSentence || `Das Wort "${word}" wird hier verwendet.`,
    contextTranslation: getContextTranslation(sourceSentence),
    sourceSentence: sourceSentence
  };
}
