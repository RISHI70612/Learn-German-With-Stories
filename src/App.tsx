import React, { useState, useEffect } from 'react';
import storiesData from './data/stories.json';
import type { Story, WordModalData, SavedWord, ReaderTheme, FontSize } from './types';
import { Header } from './components/Header';
import { StoryLibrary } from './components/StoryLibrary';
import { Reader } from './components/Reader';
import { WordModal } from './components/WordModal';
import { VocabDrawer } from './components/VocabDrawer';
import { MentorDrawer } from './components/MentorDrawer';
import { FloatingActions } from './components/FloatingActions';

export const App: React.FC = () => {
  const stories: Story[] = storiesData as Story[];
  // Start on the Story Library / Archive View with all 30 stories
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [currentChapterIndex, setCurrentChapterIndex] = useState<number>(0);

  const [activeModalData, setActiveModalData] = useState<WordModalData | null>(null);
  const [isVocabOpen, setIsVocabOpen] = useState<boolean>(false);
  const [isMentorOpen, setIsMentorOpen] = useState<boolean>(false);

  const [theme, setTheme] = useState<ReaderTheme>('paper');
  const [fontSize, setFontSize] = useState<FontSize>('medium');

  const [savedWords, setSavedWords] = useState<SavedWord[]>(() => {
    try {
      const stored = localStorage.getItem('german_app_saved_vocab');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('german_app_saved_vocab', JSON.stringify(savedWords));
    } catch (e) {
      console.error('Failed to save vocabulary to localStorage:', e);
    }
  }, [savedWords]);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const handleSelectStory = (story: Story | null) => {
    setSelectedStory(story);
    setCurrentChapterIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWordClick = (data: WordModalData) => {
    setActiveModalData(data);
  };

  const handleToggleSaveVocab = (modalData: WordModalData) => {
    const existingIndex = savedWords.findIndex(
      (w) => w.word.toLowerCase() === modalData.word.toLowerCase()
    );

    if (existingIndex >= 0) {
      setSavedWords((prev) => prev.filter((_, idx) => idx !== existingIndex));
    } else {
      const newSaved: SavedWord = {
        ...modalData,
        id: Date.now().toString(),
        dateAdded: new Date().toLocaleDateString(),
        storyTitle: selectedStory?.title || 'German Story'
      };
      setSavedWords((prev) => [newSaved, ...prev]);
    }
  };

  const handleRemoveVocabItem = (id: string) => {
    setSavedWords((prev) => prev.filter((w) => w.id !== id));
  };

  const isCurrentWordSaved = activeModalData
    ? savedWords.some((w) => w.word.toLowerCase() === activeModalData.word.toLowerCase())
    : false;

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-200">
      <Header
        stories={stories}
        currentStory={selectedStory}
        onSelectStory={handleSelectStory}
        theme={theme}
        onToggleTheme={setTheme}
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
      />

      <main className="flex-1 pb-24">
        {selectedStory ? (
          <Reader
            story={selectedStory}
            currentChapterIndex={currentChapterIndex}
            onChapterChange={setCurrentChapterIndex}
            onWordClick={handleWordClick}
            fontSize={fontSize}
          />
        ) : (
          <StoryLibrary stories={stories} onSelectStory={handleSelectStory} />
        )}
      </main>

      <WordModal
        data={activeModalData}
        isOpen={!!activeModalData}
        onClose={() => setActiveModalData(null)}
        isSaved={isCurrentWordSaved}
        onToggleSave={handleToggleSaveVocab}
      />

      <VocabDrawer
        isOpen={isVocabOpen}
        onClose={() => setIsVocabOpen(false)}
        savedWords={savedWords}
        onRemoveWord={handleRemoveVocabItem}
      />

      <MentorDrawer
        isOpen={isMentorOpen}
        onClose={() => setIsMentorOpen(false)}
        currentSentence={activeModalData?.contextSentence}
      />

      <FloatingActions
        onOpenVocab={() => setIsVocabOpen(true)}
        onOpenMentor={() => setIsMentorOpen(true)}
        savedCount={savedWords.length}
      />
    </div>
  );
};

export default App;
