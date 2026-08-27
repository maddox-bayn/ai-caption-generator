import React from 'react';
import { PlatformType } from '../types';
import { PLATFORM_OPTIONS } from '../constants/options';
import { Instagram, Twitter, Linkedin, Video, MessageSquare, Share2 } from 'lucide-react';

interface PlatformSelectorProps {
  selectedPlatform: PlatformType;
  onChange: (platform: PlatformType) => void;
}

const getPlatformIcon = (platformId: PlatformType) => {
  switch (platformId) {
    case 'instagram':
      return <Instagram className="w-4 h-4" />;
    case 'twitter':
      return <Twitter className="w-4 h-4" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'tiktok':
      return <Video className="w-4 h-4" />;
    case 'threads':
      return <MessageSquare className="w-4 h-4" />;
    case 'facebook':
    default:
      return <Share2 className="w-4 h-4" />;
  }
};

export const PlatformSelector: React.FC<PlatformSelectorProps> = ({
  selectedPlatform,
  onChange
}) => {
  const current = PLATFORM_OPTIONS.find(p => p.id === selectedPlatform) || PLATFORM_OPTIONS[0];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold text-stone-800 flex items-center gap-1.5">
          Target Platform
        </label>
        <span className="text-xs text-stone-500 font-medium">
          Limit: {current.charLimit.toLocaleString()} chars &middot; {current.hashtagLimit} tags
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {PLATFORM_OPTIONS.map((p) => {
          const isSelected = selectedPlatform === p.id;
          return (
            <button
              id={`platform-tab-${p.id}`}
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                isSelected
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              <div className={isSelected ? 'text-amber-300' : 'text-stone-600'}>
                {getPlatformIcon(p.id)}
              </div>
              <span className="text-xs font-semibold whitespace-nowrap">
                {p.name.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
