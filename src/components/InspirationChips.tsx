import React from 'react';
import { INSPIRATION_PROMPTS } from '../constants/options';
import { Sparkles } from 'lucide-react';
import { ToneType, PlatformType } from '../types';

interface InspirationChipsProps {
  onSelectPrompt: (topic: string, tone: ToneType, platform: PlatformType) => void;
}

export const InspirationChips: React.FC<InspirationChipsProps> = ({ onSelectPrompt }) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-500">
        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        <span>Quick topic ideas:</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {INSPIRATION_PROMPTS.map((item, idx) => (
          <button
            id={`inspiration-chip-${idx}`}
            key={idx}
            type="button"
            onClick={() => onSelectPrompt(item.topic, item.tone, item.platform)}
            className="text-xs font-medium px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200/80 transition-colors cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};
