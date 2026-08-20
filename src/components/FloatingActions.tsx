import React from 'react';
import { BookMarked, Bot } from 'lucide-react';

interface FloatingActionsProps {
  onOpenVocab: () => void;
  onOpenMentor: () => void;
  savedCount: number;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({
  onOpenVocab,
  onOpenMentor,
  savedCount
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      {/* Vocab Floating Button */}
      <button
        onClick={onOpenVocab}
        className="brutal-btn py-2.5 px-5 bg-amber-400 hover:bg-amber-300 text-black border-2 border-black shadow-[4px_4px_0px_#212121] flex items-center gap-2 font-mono font-bold text-sm text-center justify-center min-w-[110px]"
        aria-label="Open Saved Vocabulary"
      >
        <BookMarked size={16} strokeWidth={2.5} />
        <span>Vocab</span>
        {savedCount > 0 && (
          <span className="bg-black text-amber-300 text-xs px-1.5 py-0.5 rounded-full font-bold">
            {savedCount}
          </span>
        )}
      </button>

      {/* Mentor Floating Button */}
      <button
        onClick={onOpenMentor}
        className="brutal-btn py-2.5 px-5 bg-amber-400 hover:bg-amber-300 text-black border-2 border-black shadow-[4px_4px_0px_#212121] flex items-center gap-2 font-mono font-bold text-sm text-center justify-center min-w-[110px]"
        aria-label="Open German Mentor Tutor"
      >
        <Bot size={16} strokeWidth={2.5} />
        <span>Mentor</span>
      </button>
    </div>
  );
};
