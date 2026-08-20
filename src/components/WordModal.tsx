import React, { useEffect, useState } from 'react';
import { Volume2, X, BookmarkCheck, BookmarkPlus, ExternalLink } from 'lucide-react';
import type { WordModalData } from '../types';
import { speechService } from '../services/speechService';
import { fetchLiveTranslation } from '../services/dictionaryService';

interface WordModalProps {
  data: WordModalData | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (data: WordModalData) => void;
}

export const WordModal: React.FC<WordModalProps> = ({
  data,
  isOpen,
  onClose,
  isSaved,
  onToggleSave
}) => {
  const [liveTranslation, setLiveTranslation] = useState<string>('');
  const [liveSentenceTranslation, setLiveSentenceTranslation] = useState<string>('');

  useEffect(() => {
    if (!data) return;

    // Default to current data values first
    setLiveTranslation(data.translation);
    setLiveSentenceTranslation(data.contextTranslation);

    // If word translation equals raw German word or is missing, fetch real-time translation
    if (data.translation === data.word || data.translation.toLowerCase() === data.cleanWord.toLowerCase()) {
      fetchLiveTranslation(data.word).then((res) => {
        if (res && res !== data.word) {
          setLiveTranslation(res);
        }
      });
    }

    // Fetch real-time sentence translation if sentence is provided
    if (data.contextSentence && (data.contextTranslation.includes("Context sentence") || data.contextTranslation === data.contextSentence)) {
      fetchLiveTranslation(data.contextSentence).then((res) => {
        if (res) {
          setLiveSentenceTranslation(res);
        }
      });
    }
  }, [data]);

  if (!isOpen || !data) return null;

  const handleSpeakWord = (e: React.MouseEvent) => {
    e.stopPropagation();
    speechService.speak(data.word, 0.85);
  };

  const handleSpeakSentence = (e: React.MouseEvent) => {
    e.stopPropagation();
    speechService.speak(data.contextSentence, 0.9);
  };

  const handleGoogleTranslate = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `https://translate.google.com/?sl=de&tl=en&text=${encodeURIComponent(data.word)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderHighlightedContext = () => {
    const text = data.contextSentence;
    const target = data.word;
    const regex = new RegExp(`\\b(${target})\\b`, 'gi');
    const parts = text.split(regex);

    return (
      <span className="font-serif text-gray-900 text-base">
        {parts.map((part, idx) =>
          part.toLowerCase() === target.toLowerCase() ? (
            <strong key={idx} className="underline decoration-2 decoration-amber-500 font-bold">
              {part}
            </strong>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </span>
    );
  };

  const currentWordModalData: WordModalData = {
    ...data,
    translation: liveTranslation || data.translation,
    contextTranslation: liveSentenceTranslation || data.contextTranslation
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="word-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black p-1 transition-colors"
          aria-label="Close modal"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        <div className="flex items-center gap-3 mb-1">
          <h2 className="text-3xl font-bold font-sans tracking-tight text-gray-900">
            {data.word}
          </h2>
          <button
            onClick={handleSpeakWord}
            className="w-8 h-8 bg-amber-400 hover:bg-amber-300 border-2 border-black rounded-md shadow-[1.5px_1.5px_0px_#212121] flex items-center justify-center transition-transform active:scale-95"
            title="Pronounce word"
          >
            <Volume2 size={18} strokeWidth={2.5} className="text-black" />
          </button>
        </div>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-xl font-bold font-sans text-gray-800">
            {liveTranslation || data.translation}
          </span>
          <span className="text-xs font-mono text-gray-500 uppercase tracking-wide">
            [EN]
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {data.tags.map((tag, idx) => (
            <span key={idx} className="brutal-badge">
              {tag}
            </span>
          ))}
        </div>

        <hr className="border-t-2 border-gray-200 mb-4" />

        <div className="mb-6">
          <h3 className="text-sm font-bold font-mono text-gray-900 mb-2 uppercase tracking-wide">
            In Context
          </h3>
          
          <div className="bg-amber-50/70 border border-amber-200 rounded-md p-3 mb-3 flex items-start justify-between gap-2">
            <div className="flex-1">{renderHighlightedContext()}</div>
            <button
              onClick={handleSpeakSentence}
              className="mt-0.5 w-7 h-7 bg-amber-400 hover:bg-amber-300 border border-black rounded flex items-center justify-center shrink-0 shadow-[1px_1px_0px_#212121]"
              title="Pronounce sample sentence"
            >
              <Volume2 size={15} strokeWidth={2.5} className="text-black" />
            </button>
          </div>

          <h4 className="text-xs font-bold font-mono text-gray-500 mb-1 uppercase">
            Translation
          </h4>
          <p className="text-sm font-sans text-gray-700 leading-relaxed italic">
            "{liveSentenceTranslation || data.contextTranslation}"
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gray-100">
          <button
            onClick={() => onToggleSave(currentWordModalData)}
            className={`brutal-btn ${
              isSaved ? 'bg-emerald-100 text-emerald-900 border-emerald-800' : 'bg-emerald-400 text-black'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck size={16} strokeWidth={2.5} />
                <span>Saved to vocabulary ✓</span>
              </>
            ) : (
              <>
                <BookmarkPlus size={16} strokeWidth={2.5} />
                <span>Save to vocabulary</span>
              </>
            )}
          </button>

          <button
            onClick={handleGoogleTranslate}
            className="brutal-btn brutal-btn-outline text-blue-800 border-blue-900"
          >
            <span>Google Translate</span>
            <ExternalLink size={14} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
};
