import React from 'react';
import { Sparkles, Bookmark, Zap, Globe2 } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
  isAiActive: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  savedCount,
  onOpenSaved,
  isAiActive
}) => {
  return (
    <header className="border-b border-stone-200 bg-white/80 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-900 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-stone-900 text-lg tracking-tight">
                AI Caption Generator
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                <Zap className="w-3 h-3 text-amber-600 fill-amber-500" />
                Gemini 3.7
              </span>
            </div>
            <p className="text-xs text-stone-500 hidden sm:block">
              Type a topic, pick a tone, get three ready-to-post captions
            </p>
          </div>
        </div>

        {/* Actions & Status */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-xs font-medium text-stone-600">
            <span className={`w-2 h-2 rounded-full ${isAiActive ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'}`} />
            <span>Ready</span>
          </div>

          <button
            id="saved-captions-trigger-btn"
            type="button"
            onClick={onOpenSaved}
            className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors cursor-pointer"
          >
            <Bookmark className="w-4 h-4 text-stone-700" />
            <span className="hidden sm:inline">Saved Library</span>
            {savedCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-stone-900 rounded-full">
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
