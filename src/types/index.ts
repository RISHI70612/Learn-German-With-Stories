export interface Story {
  id: string;
  title: string;
  germanTitle: string;
  author: string;
  translator: string;
  level: string;
  accentColor: string;
  description: string;
  totalChapters: number;
  chapters: Chapter[];
}

export interface Chapter {
  id: number;
  title: string;
  paragraphs: string[][];
  sentenceTranslations?: Record<string, string>;
}

export interface GrammarTag {
  label: string;
  type: 'pos' | 'gender' | 'number' | 'case';
}

export interface WordModalData {
  word: string;
  cleanWord: string;
  translation: string;
  tags: string[];
  contextSentence: string;
  contextTranslation: string;
  sourceSentence?: string;
}

export interface SavedWord extends WordModalData {
  id: string;
  dateAdded: string;
  storyTitle: string;
}

export interface MentorMessage {
  id: string;
  sender: 'user' | 'mentor';
  text: string;
  timestamp: string;
}

export type ReaderTheme = 'paper' | 'dark' | 'sepia';
export type FontSize = 'small' | 'medium' | 'large';
export type LevelFilter = 'all' | 'A1' | 'A1 - A2' | 'A2' | 'Goethe A1/A2';
