import React from 'react';
import { ToneType } from '../types';
import { TONE_OPTIONS } from '../constants/options';
import { Sparkles, Smile, Flame, Briefcase, Zap, BookOpen, Target } from 'lucide-react';

interface ToneSelectorProps {
  selectedTone: ToneType;
  onChange: (tone: ToneType) => void;
}

const getToneIcon = (iconName: string) => {
  switch (iconName) {
    case 'Smile':
      return <Smile className="w-4 h-4" />;
    case 'Flame':
      return <Flame className="w-4 h-4" />;
    case 'Briefcase':
      return <Briefcase className="w-4 h-4" />;
    case 'Zap':
      return <Zap className="w-4 h-4" />;
    case 'BookOpen':
      return <BookOpen className="w-4 h-4" />;
    case 'Target':
      return <Target className="w-4 h-4" />;
    case 'Sparkles':
    default:
      return <Sparkles className="w-4 h-4" />;
  }
};

export const ToneSelector: React.FC<ToneSelectorProps> = ({
  selectedTone,
  onChange
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold text-stone-800 flex items-center gap-1.5">
          Tone & Voice <span className="text-xs font-normal text-stone-500">(select personality)</span>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {TONE_OPTIONS.map((tone) => {
          const isSelected = selectedTone === tone.id;
          return (
            <button
              id={`tone-option-${tone.id}`}
              key={tone.id}
              type="button"
              onClick={() => onChange(tone.id)}
              className={`p-3 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm ring-2 ring-stone-900/10'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50/70'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1.5">
                <span className={`p-1.5 rounded-lg ${isSelected ? 'bg-stone-800 text-amber-300' : 'bg-stone-100 text-stone-600'}`}>
                  {getToneIcon(tone.iconName)}
                </span>
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                  isSelected ? 'bg-stone-800 text-stone-300' : 'bg-stone-100 text-stone-500'
                }`}>
                  {tone.badge}
                </span>
              </div>
              <div>
                <p className={`text-xs font-bold leading-tight ${isSelected ? 'text-white' : 'text-stone-900'}`}>
                  {tone.label}
                </p>
                <p className={`text-[11px] leading-tight line-clamp-1 mt-0.5 ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                  {tone.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
