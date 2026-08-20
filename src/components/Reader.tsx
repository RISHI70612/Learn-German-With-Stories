import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import type { Story, WordModalData, FontSize } from '../types';
import { speechService } from '../services/speechService';
import { analyzeWord } from '../services/dictionaryService';
import { BottomSubtitleBar } from './BottomSubtitleBar';

interface ReaderProps {
  story: Story;
  currentChapterIndex: number;
  onChapterChange: (index: number) => void;
  onWordClick: (data: WordModalData) => void;
  fontSize: FontSize;
}

export const Reader: React.FC<ReaderProps> = ({
  story,
  currentChapterIndex,
  onChapterChange,
  onWordClick,
  fontSize
}) => {
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number>(0);
  const [isPlayingFullStory, setIsPlayingFullStory] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);

  const chapter = story.chapters[currentChapterIndex] || story.chapters[0];
  const allSentences: string[] = chapter.paragraphs.flat();
  const translations = chapter.sentenceTranslations || {};

  const isPlayingRef = useRef<boolean>(false);
  isPlayingRef.current = isPlayingFullStory;

  const currentSentenceText = allSentences[activeSentenceIndex] || null;
  const currentTranslationText = currentSentenceText ? (translations[currentSentenceText] || `English: ${currentSentenceText}`) : null;

  const speakSentenceAtIndex = (index: number, continueQueue: boolean = false) => {
    if (index < 0 || index >= allSentences.length) {
      setIsPlayingFullStory(false);
      speechService.stop();
      return;
    }

    setActiveSentenceIndex(index);
    const sentText = allSentences[index];

    speechService.speak(
      sentText,
      speechRate,
      () => {
        if (isPlayingRef.current && continueQueue && index + 1 < allSentences.length) {
          speakSentenceAtIndex(index + 1, true);
        } else if (index + 1 >= allSentences.length) {
          setIsPlayingFullStory(false);
        }
      },
      () => {
        setIsPlayingFullStory(false);
      }
    );
  };

  const handleTogglePlayFullStory = () => {
    if (isPlayingFullStory) {
      setIsPlayingFullStory(false);
      speechService.stop();
    } else {
      setIsPlayingFullStory(true);
      speakSentenceAtIndex(activeSentenceIndex, true);
    }
  };

  const handleSentenceClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlayingFullStory(false);
    speakSentenceAtIndex(index, false);
  };

  const handleNextSentence = () => {
    const nextIdx = Math.min(allSentences.length - 1, activeSentenceIndex + 1);
    speakSentenceAtIndex(nextIdx, isPlayingFullStory);
  };

  const handlePrevSentence = () => {
    const prevIdx = Math.max(0, activeSentenceIndex - 1);
    speakSentenceAtIndex(prevIdx, isPlayingFullStory);
  };

  const handleStopAll = () => {
    setIsPlayingFullStory(false);
    speechService.stop();
  };

  const handleWordClick = (rawWord: string, sentenceContext: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const data = analyzeWord(rawWord, sentenceContext);
    onWordClick(data);
  };

  const fontSizeClasses = {
    small: 'text-base leading-relaxed',
    medium: 'text-xl leading-loose',
    large: 'text-2xl leading-loose'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-36">
      <div className="brutal-card p-4 mb-8 bg-amber-50/90 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              handleStopAll();
              onChapterChange(Math.max(0, currentChapterIndex - 1));
            }}
            disabled={currentChapterIndex === 0}
            className="brutal-btn py-1.5 px-3 disabled:opacity-40 disabled:pointer-events-none"
            title="Previous Chapter"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <span className="font-mono font-bold text-sm bg-white border-2 border-black px-3 py-1.5 rounded shadow-[2px_2px_0px_#212121]">
            Chapter {chapter.id} / {story.totalChapters}
          </span>

          <button
            onClick={() => {
              handleStopAll();
              onChapterChange(Math.min(story.chapters.length - 1, currentChapterIndex + 1));
            }}
            disabled={currentChapterIndex === story.chapters.length - 1}
            className="brutal-btn py-1.5 px-3 disabled:opacity-40 disabled:pointer-events-none"
            title="Next Chapter"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleTogglePlayFullStory}
            className={`brutal-btn py-2 px-4 ${
              isPlayingFullStory ? 'bg-amber-500 text-black' : 'bg-emerald-400 text-black'
            }`}
          >
            {isPlayingFullStory ? (
              <>
                <Pause size={16} strokeWidth={2.5} />
                <span>Pause Full Story</span>
              </>
            ) : (
              <>
                <Play size={16} strokeWidth={2.5} />
                <span>Play Whole Story ▶️</span>
              </>
            )}
          </button>

          {isPlayingFullStory && (
            <button
              onClick={handleStopAll}
              className="brutal-btn brutal-btn-terracotta py-2 px-3 text-xs"
              title="Stop speech"
            >
              <VolumeX size={16} />
              <span>Stop</span>
            </button>
          )}
        </div>
      </div>

      <article className="brutal-card p-6 sm:p-10 bg-white">
        <header className="border-b-2 border-black pb-6 mb-8">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className="font-mono text-xs font-bold px-2.5 py-1 border-2 border-black rounded shadow-[1.5px_1.5px_0px_#212121]"
              style={{ backgroundColor: story.accentColor || '#E2B042', color: '#212121' }}
            >
              Level: {story.level}
            </span>
            <span className="font-mono text-xs text-gray-500 font-bold">
              {allSentences.length} Sentences
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-sans text-gray-900 tracking-tight">
            {chapter.title}
          </h1>
        </header>

        <div className={`font-serif text-gray-900 ${fontSizeClasses[fontSize]} space-y-6`}>
          {chapter.paragraphs.map((paragraph, pIdx) => (
            <p key={pIdx} className="text-justify">
              {paragraph.map((sentence, sIdx) => {
                let sGlobalIndex = 0;
                for (let i = 0; i < pIdx; i++) {
                  sGlobalIndex += chapter.paragraphs[i].length;
                }
                sGlobalIndex += sIdx;

                const isCurrentSpeaking = activeSentenceIndex === sGlobalIndex;
                const words = sentence.split(/\s+/);

                return (
                  <span
                    key={sIdx}
                    className={`sentence-container ${isCurrentSpeaking ? 'active-sentence' : ''}`}
                  >
                    {words.map((word, wIdx) => (
                      <React.Fragment key={wIdx}>
                        <span
                          onClick={(e) => handleWordClick(word, sentence, e)}
                          className="reader-word"
                        >
                          {word}
                        </span>{' '}
                      </React.Fragment>
                    ))}

                    <button
                      onClick={(e) => handleSentenceClick(sGlobalIndex, e)}
                      className={`audio-icon-btn ${isCurrentSpeaking ? 'playing' : ''}`}
                      title="Play sentence audio"
                      aria-label="Play sentence audio"
                    >
                      <Volume2 size={13} strokeWidth={2.5} className="text-black" />
                    </button>
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      </article>

      <BottomSubtitleBar
        activeSentence={currentSentenceText}
        activeTranslation={currentTranslationText}
        isPlayingFullStory={isPlayingFullStory}
        onTogglePlayFullStory={handleTogglePlayFullStory}
        onPrevSentence={handlePrevSentence}
        onNextSentence={handleNextSentence}
        speechRate={speechRate}
        onSpeedChange={setSpeechRate}
        currentIndex={activeSentenceIndex}
        totalSentences={allSentences.length}
      />
    </div>
  );
};
