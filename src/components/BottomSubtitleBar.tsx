import React from 'react';
import { Play, Pause, SkipBack, SkipForward, SlidersHorizontal, Languages } from 'lucide-react';

interface BottomSubtitleBarProps {
  activeSentence: string | null;
  activeTranslation: string | null;
  isPlayingFullStory: boolean;
  onTogglePlayFullStory: () => void;
  onPrevSentence: () => void;
  onNextSentence: () => void;
  speechRate: number;
  onSpeedChange: (rate: number) => void;
  currentIndex: number;
  totalSentences: number;
}

export const BottomSubtitleBar: React.FC<BottomSubtitleBarProps> = ({
  activeSentence,
  activeTranslation,
  isPlayingFullStory,
  onTogglePlayFullStory,
  onPrevSentence,
  onNextSentence,
  speechRate,
  onSpeedChange,
  currentIndex,
  totalSentences
}) => {
  if (!activeSentence && !isPlayingFullStory) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-amber-400 border-t-2 border-black p-3 sm:p-4 shadow-[0px_-4px_0px_#212121]">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Sentence Text & Live Translation Subtitles */}
        <div className="flex-1 w-full text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-0.5">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest bg-black text-amber-300 px-2 py-0.5 rounded">
              Active Sentence ({currentIndex + 1}/{totalSentences})
            </span>
            <Languages size={14} className="text-black" />
          </div>

          {/* German Sentence */}
          <p className="font-serif text-base sm:text-lg font-bold text-black line-clamp-2 leading-tight">
            {activeSentence || "Select a sentence or press Play Full Story."}
          </p>

          {/* Live English Translation Subtitle */}
          <p className="font-sans text-xs sm:text-sm font-semibold text-gray-900 italic line-clamp-2 mt-0.5">
            "{activeTranslation || "English translation appears here..."}"
          </p>
        </div>

        {/* Full Story Controls */}
        <div className="flex items-center gap-2.5 shrink-0 bg-white border-2 border-black p-1.5 rounded-md shadow-[2px_2px_0px_#212121]">
          <button
            onClick={onPrevSentence}
            className="p-1.5 hover:bg-amber-100 rounded border border-black text-black transition-transform active:scale-95"
            title="Previous sentence"
          >
            <SkipBack size={16} strokeWidth={2.5} />
          </button>

          <button
            onClick={onTogglePlayFullStory}
            className={`brutal-btn py-1 px-3 text-xs ${
              isPlayingFullStory ? 'bg-amber-500 text-black' : 'bg-emerald-400 text-black'
            }`}
            title={isPlayingFullStory ? "Pause full story audio" : "Play full story audio"}
          >
            {isPlayingFullStory ? (
              <>
                <Pause size={14} strokeWidth={2.5} />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={14} strokeWidth={2.5} />
                <span>Play All</span>
              </>
            )}
          </button>

          <button
            onClick={onNextSentence}
            className="p-1.5 hover:bg-amber-100 rounded border border-black text-black transition-transform active:scale-95"
            title="Next sentence"
          >
            <SkipForward size={16} strokeWidth={2.5} />
          </button>

          <div className="flex items-center gap-1 pl-2 border-l border-gray-300">
            <SlidersHorizontal size={14} />
            <select
              value={speechRate}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="font-mono text-xs font-bold outline-none cursor-pointer bg-transparent"
            >
              <option value={0.75}>0.75x</option>
              <option value={1.0}>1.0x</option>
              <option value={1.25}>1.25x</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
