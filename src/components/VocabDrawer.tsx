import React, { useState } from 'react';
import { X, Volume2, Trash2, Download, BookMarked } from 'lucide-react';
import type { SavedWord } from '../types';
import { speechService } from '../services/speechService';

interface VocabDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedWords: SavedWord[];
  onRemoveWord: (id: string) => void;
}

export const VocabDrawer: React.FC<VocabDrawerProps> = ({
  isOpen,
  onClose,
  savedWords,
  onRemoveWord
}) => {
  const [activeTab, setActiveTab] = useState<'list' | 'flashcard'>('list');
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSpeak = (word: string, e: React.MouseEvent) => {
    e.stopPropagation();
    speechService.speak(word, 0.85);
  };

  const handleExportCSV = () => {
    if (savedWords.length === 0) return;
    const header = "German Word,English Translation,Grammar Tags,Sample Sentence,Sentence Translation\n";
    const rows = savedWords.map(w => 
      `"${w.word}","${w.translation}","${w.tags.join('; ')}","${w.contextSentence.replace(/"/g, '""')}","${w.contextTranslation.replace(/"/g, '""')}"`
    ).join("\n");
    
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `German_Vocabulary_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  };

  const currentFlashcard = savedWords[cardIndex];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="brutal-card bg-white w-full max-w-xl max-h-[85vh] flex flex-col p-0 overflow-hidden relative shadow-[8px_8px_0px_#212121]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-amber-400 p-4 border-b-2 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookMarked size={22} className="text-black" />
            <h2 className="text-xl font-bold font-sans tracking-tight text-black">
              Saved Vocabulary ({savedWords.length})
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              disabled={savedWords.length === 0}
              className="brutal-btn py-1 px-2.5 text-xs bg-white disabled:opacity-40"
              title="Export CSV"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Export</span>
            </button>

            <button
              onClick={onClose}
              className="p-1 hover:bg-amber-300 rounded border-2 border-black bg-white"
            >
              <X size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        <div className="flex border-b-2 border-black bg-amber-50">
          <button
            onClick={() => setActiveTab('list')}
            className={`flex-1 py-2.5 text-xs font-mono font-bold uppercase tracking-wider ${
              activeTab === 'list' ? 'bg-white border-r-2 border-black text-black' : 'text-gray-600 hover:text-black'
            }`}
          >
            Word List ({savedWords.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('flashcard');
              setCardIndex(0);
              setIsFlipped(false);
            }}
            className={`flex-1 py-2.5 text-xs font-mono font-bold uppercase tracking-wider ${
              activeTab === 'flashcard' ? 'bg-white border-l-2 border-black text-black' : 'text-gray-600 hover:text-black'
            }`}
          >
            Flashcard Trainer 🎴
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-amber-50/30">
          {savedWords.length === 0 ? (
            <div className="text-center py-12 px-4">
              <BookMarked size={48} className="mx-auto text-gray-400 mb-3" />
              <h3 className="text-lg font-bold font-sans text-gray-800 mb-1">
                No saved words yet
              </h3>
              <p className="text-sm font-serif text-gray-600">
                Tap or hover over any word while reading a story and click "Save to vocabulary".
              </p>
            </div>
          ) : activeTab === 'list' ? (
            <div className="space-y-3">
              {savedWords.map((item) => (
                <div
                  key={item.id}
                  className="brutal-card p-4 bg-white flex items-start justify-between gap-3 hover:bg-amber-50/40 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-bold font-sans text-gray-900">
                        {item.word}
                      </h4>
                      <button
                        onClick={(e) => handleSpeak(item.word, e)}
                        className="w-6 h-6 bg-amber-400 border border-black rounded flex items-center justify-center"
                        title="Pronounce word"
                      >
                        <Volume2 size={13} strokeWidth={2.5} />
                      </button>
                      <span className="text-sm font-bold font-sans text-gray-700">
                        = {item.translation}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {item.tags.map((t, idx) => (
                        <span key={idx} className="brutal-badge text-[10px] py-0.5 px-1.5">
                          {t}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs font-serif text-gray-600 italic">
                      "{item.contextSentence}"
                    </p>
                  </div>

                  <button
                    onClick={() => onRemoveWord(item.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded border border-gray-300 transition-colors"
                    title="Remove from saved"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[300px] py-4">
              {currentFlashcard && (
                <div className="w-full max-w-md">
                  <div
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="brutal-card p-8 bg-white min-h-[220px] flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:translate-y-[-2px]"
                  >
                    {!isFlipped ? (
                      <div>
                        <span className="font-mono text-xs text-gray-400 uppercase tracking-widest block mb-2">
                          German Word (Tap to flip)
                        </span>
                        <h3 className="text-3xl font-extrabold font-sans text-gray-900 mb-3">
                          {currentFlashcard.word}
                        </h3>
                        <button
                          onClick={(e) => handleSpeak(currentFlashcard.word, e)}
                          className="brutal-btn py-1 px-3 text-xs bg-amber-400 mx-auto"
                        >
                          <Volume2 size={14} />
                          Listen
                        </button>
                      </div>
                    ) : (
                      <div>
                        <span className="font-mono text-xs text-emerald-600 font-bold uppercase tracking-widest block mb-1">
                          English Translation
                        </span>
                        <h3 className="text-2xl font-bold font-sans text-emerald-900 mb-3">
                          {currentFlashcard.translation}
                        </h3>
                        <div className="flex flex-wrap justify-center gap-1.5 mb-3">
                          {currentFlashcard.tags.map((t, idx) => (
                            <span key={idx} className="brutal-badge">
                              {t}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs font-serif text-gray-600 italic">
                          "{currentFlashcard.contextSentence}"
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 mt-6">
                    <button
                      onClick={() => {
                        setCardIndex((prev) => (prev > 0 ? prev - 1 : savedWords.length - 1));
                        setIsFlipped(false);
                      }}
                      className="brutal-btn py-1.5 px-4 text-xs"
                    >
                      ← Previous
                    </button>

                    <span className="font-mono text-xs font-bold">
                      {cardIndex + 1} / {savedWords.length}
                    </span>

                    <button
                      onClick={() => {
                        setCardIndex((prev) => (prev < savedWords.length - 1 ? prev + 1 : 0));
                        setIsFlipped(false);
                      }}
                      className="brutal-btn py-1.5 px-4 text-xs"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
