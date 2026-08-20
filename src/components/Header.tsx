import React from 'react';
import { Library } from 'lucide-react';
import type { Story, ReaderTheme, FontSize } from '../types';

interface HeaderProps {
  stories: Story[];
  currentStory: Story | null;
  onSelectStory: (story: Story | null) => void;
  theme: ReaderTheme;
  onToggleTheme: (theme: ReaderTheme) => void;
  fontSize: FontSize;
  onChangeFontSize: (size: FontSize) => void;
}

export const Header: React.FC<HeaderProps> = ({
  stories,
  currentStory,
  onSelectStory,
  theme,
  onToggleTheme,
  fontSize,
  onChangeFontSize
}) => {
  return (
    <header className="border-b-2 border-black bg-amber-400 py-3 px-4 sm:px-8 sticky top-0 z-40 shadow-[0px_3px_0px_#212121]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand Title */}
        <div
          onClick={() => onSelectStory(null)}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-black text-amber-400 border-2 border-black rounded flex items-center justify-center font-bold text-lg shadow-[2px_2px_0px_#FFFFFF]">
            🇩🇪
          </div>
          <div>
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-black block -mb-1">
              Webbu Vintage
            </span>
            <h1 className="font-extrabold font-sans text-xl sm:text-2xl text-black group-hover:underline decoration-2">
              German Reader
            </h1>
          </div>
        </div>

        {/* Story Selector & Library Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onSelectStory(null)}
            className={`brutal-btn py-1.5 px-3 text-xs ${!currentStory ? 'bg-black text-amber-300' : 'bg-white'}`}
          >
            <Library size={15} />
            <span>Archive Library</span>
          </button>

          {currentStory && (
            <select
              value={currentStory.id}
              onChange={(e) => {
                const found = stories.find((s) => s.id === e.target.value);
                if (found) onSelectStory(found);
              }}
              className="bg-white border-2 border-black font-mono font-bold text-xs py-1.5 px-3 rounded shadow-[2px_2px_0px_#212121] outline-none"
            >
              {stories.map((s) => (
                <option key={s.id} value={s.id}>
                  📖 {s.title}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Display Settings: Font Size & Theme */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border-2 border-black rounded p-0.5 shadow-[2px_2px_0px_#212121]">
            <button
              onClick={() => onChangeFontSize('small')}
              className={`px-2 py-0.5 text-xs font-mono font-bold rounded ${fontSize === 'small' ? 'bg-amber-400 text-black' : 'text-gray-700'}`}
              title="Small font size"
            >
              A
            </button>
            <button
              onClick={() => onChangeFontSize('medium')}
              className={`px-2 py-0.5 text-sm font-mono font-bold rounded ${fontSize === 'medium' ? 'bg-amber-400 text-black' : 'text-gray-700'}`}
              title="Medium font size"
            >
              A
            </button>
            <button
              onClick={() => onChangeFontSize('large')}
              className={`px-2 py-0.5 text-base font-mono font-bold rounded ${fontSize === 'large' ? 'bg-amber-400 text-black' : 'text-gray-700'}`}
              title="Large font size"
            >
              A
            </button>
          </div>

          <div className="flex items-center bg-white border-2 border-black rounded p-0.5 shadow-[2px_2px_0px_#212121]">
            <button
              onClick={() => onToggleTheme('paper')}
              className={`px-2 py-1 text-xs font-mono font-bold rounded ${theme === 'paper' ? 'bg-amber-400 text-black' : 'text-gray-700'}`}
              title="Paper Cream theme"
            >
              Paper
            </button>
            <button
              onClick={() => onToggleTheme('sepia')}
              className={`px-2 py-1 text-xs font-mono font-bold rounded ${theme === 'sepia' ? 'bg-amber-400 text-black' : 'text-gray-700'}`}
              title="Sepia theme"
            >
              Sepia
            </button>
            <button
              onClick={() => onToggleTheme('dark')}
              className={`px-2 py-1 text-xs font-mono font-bold rounded ${theme === 'dark' ? 'bg-black text-amber-300' : 'text-gray-700'}`}
              title="Dark theme"
            >
              Dark
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
