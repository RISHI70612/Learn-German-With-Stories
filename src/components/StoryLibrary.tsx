import React, { useState } from 'react';
import { User, Layers, Sparkles, ArrowRight, Search, Flame, GraduationCap } from 'lucide-react';
import type { Story, LevelFilter } from '../types';

interface StoryLibraryProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
}

export const StoryLibrary: React.FC<StoryLibraryProps> = ({ stories, onSelectStory }) => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredStories = stories.filter((story) => {
    const matchesLevel =
      levelFilter === 'all' ||
      (levelFilter === 'A1' && story.level === 'A1') ||
      (levelFilter === 'A1 - A2' && story.level === 'A1 - A2') ||
      (levelFilter === 'A2' && story.level === 'A2') ||
      (levelFilter === 'Goethe A1/A2' && story.level === 'Goethe A1/A2');

    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesLevel && matchesSearch;
  });

  const a1Count = stories.filter((s) => s.level === 'A1').length;
  const a1a2Count = stories.filter((s) => s.level === 'A1 - A2').length;
  const a2Count = stories.filter((s) => s.level === 'A2').length;
  const goetheCount = stories.filter((s) => s.level === 'Goethe A1/A2').length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Archive Banner Header */}
      <div className="brutal-card p-6 sm:p-8 mb-8 bg-amber-100 text-black">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles size={28} className="text-amber-700" />
          <span className="font-mono text-sm font-bold uppercase tracking-widest text-amber-800">
            German Learning Archive
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-sans tracking-tight mb-3">
          Interactive German Stories
        </h1>
        <p className="text-base sm:text-lg font-serif text-gray-800 max-w-3xl leading-relaxed">
          Master German with 30 stories including <strong>Official Goethe A1/A2 Exam Vocab Stories (20–25 sentences)</strong>, Hard Mode A2, and A1-A2 levels with continuous audio and live English subtitles.
        </p>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="brutal-card p-4 mb-8 bg-white flex flex-wrap items-center justify-between gap-4">
        {/* CEFR Level Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setLevelFilter('all')}
            className={`brutal-btn py-1.5 px-3 text-xs ${
              levelFilter === 'all' ? 'bg-black text-amber-300' : 'bg-white'
            }`}
          >
            <span>All Stories ({stories.length})</span>
          </button>

          <button
            onClick={() => setLevelFilter('Goethe A1/A2')}
            className={`brutal-btn py-1.5 px-3 text-xs ${
              levelFilter === 'Goethe A1/A2' ? 'bg-blue-600 text-white' : 'bg-white text-blue-900 border-blue-900'
            }`}
          >
            <GraduationCap size={14} className="inline mr-1" />
            <span>Goethe Exam A1/A2 ({goetheCount})</span>
          </button>

          <button
            onClick={() => setLevelFilter('A1')}
            className={`brutal-btn py-1.5 px-3 text-xs ${
              levelFilter === 'A1' ? 'bg-amber-400 text-black' : 'bg-white'
            }`}
          >
            <span>A1 Beginner ({a1Count})</span>
          </button>

          <button
            onClick={() => setLevelFilter('A1 - A2')}
            className={`brutal-btn py-1.5 px-3 text-xs ${
              levelFilter === 'A1 - A2' ? 'bg-amber-400 text-black' : 'bg-white'
            }`}
          >
            <span>A1 - A2 Elementary ({a1a2Count})</span>
          </button>

          <button
            onClick={() => setLevelFilter('A2')}
            className={`brutal-btn py-1.5 px-3 text-xs ${
              levelFilter === 'A2' ? 'bg-rose-500 text-white' : 'bg-white'
            }`}
          >
            <Flame size={14} className="inline mr-1" />
            <span>Hard Mode A2 ({a2Count})</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 bg-amber-50 border-2 border-black px-3 py-1.5 rounded shadow-[2px_2px_0px_#212121]">
          <Search size={16} className="text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stories..."
            className="bg-transparent font-sans text-xs font-bold outline-none w-36 sm:w-48"
          />
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStories.map((story) => {
          const sentenceCount = story.chapters[0]?.paragraphs[0]?.length || 20;

          const getBadgeStyle = () => {
            if (story.level === 'Goethe A1/A2') return { bg: '#2563EB', color: '#FFFFFF', text: '🎓 Goethe A1/A2 Vocab' };
            if (story.level === 'A2') return { bg: '#E11D48', color: '#FFFFFF', text: '🔥 Hard Mode A2' };
            return { bg: story.accentColor || '#E2B042', color: '#212121', text: `Level: ${story.level}` };
          };

          const badge = getBadgeStyle();

          return (
            <div
              key={story.id}
              onClick={() => onSelectStory(story)}
              className="brutal-card p-6 bg-white hover:bg-amber-50/50 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="font-mono text-xs font-bold px-2.5 py-1 border-2 border-black rounded shadow-[1.5px_1.5px_0px_#212121]"
                    style={{ backgroundColor: badge.bg, color: badge.color }}
                  >
                    {badge.text}
                  </span>

                  <span className="font-mono text-xs text-gray-500 font-bold flex items-center gap-1">
                    <Layers size={14} />
                    {sentenceCount} Sentences
                  </span>
                </div>

                <h2 className="text-xl font-bold font-sans text-gray-900 group-hover:text-amber-800 transition-colors mb-2">
                  {story.title}
                </h2>

                <p className="text-sm font-sans text-gray-700 leading-relaxed mb-6 line-clamp-3">
                  {story.description}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-black flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-gray-600 flex items-center gap-1">
                  <User size={14} />
                  {story.author}
                </span>

                <button className="brutal-btn py-1.5 px-3 text-xs group-hover:translate-x-1 transition-transform">
                  <span>Read Story</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
