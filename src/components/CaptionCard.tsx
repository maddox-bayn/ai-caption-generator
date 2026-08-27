import React, { useState } from 'react';
import { CaptionItem, PlatformType } from '../types';
import { PLATFORM_OPTIONS } from '../constants/options';
import { Copy, Check, Bookmark, Eye, RefreshCw, Wand2, Hash, ArrowUpRight } from 'lucide-react';

interface CaptionCardProps {
  caption: CaptionItem;
  index: number;
  platform: PlatformType;
  topic: string;
  isSaved: boolean;
  onToggleSave: (caption: CaptionItem) => void;
  onPreview: (caption: CaptionItem) => void;
  onTweak: (captionId: string, action: string) => Promise<void>;
}

export const CaptionCard: React.FC<CaptionCardProps> = ({
  caption,
  index,
  platform,
  topic,
  isSaved,
  onToggleSave,
  onPreview,
  onTweak
}) => {
  const [copied, setCopied] = useState(false);
  const [copiedTag, setCopiedTag] = useState<string | null>(null);
  const [isTweaking, setIsTweaking] = useState(false);

  const platformInfo = PLATFORM_OPTIONS.find(p => p.id === platform) || PLATFORM_OPTIONS[0];
  const charLimit = platformInfo.charLimit;
  const isOverLimit = caption.charCount > charLimit;
  const charPct = Math.min(100, Math.round((caption.charCount / charLimit) * 100));

  const handleCopyFull = async () => {
    const fullContent = caption.hashtags && caption.hashtags.length > 0
      ? `${caption.text}\n\n${caption.hashtags.join(' ')}`
      : caption.text;

    try {
      await navigator.clipboard.writeText(fullContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error('Failed to copy', e);
    }
  };

  const handleCopyTag = async (tag: string) => {
    try {
      await navigator.clipboard.writeText(tag);
      setCopiedTag(tag);
      setTimeout(() => setCopiedTag(null), 1500);
    } catch (e) {
      console.error('Failed to copy tag', e);
    }
  };

  const handleAction = async (action: string) => {
    setIsTweaking(true);
    try {
      await onTweak(caption.id, action);
    } finally {
      setIsTweaking(false);
    }
  };

  return (
    <div
      id={`caption-card-${index + 1}`}
      className="bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between"
    >
      {/* Card Header */}
      <div className="p-4 sm:p-5 border-b border-stone-100 flex items-center justify-between gap-3 bg-stone-50/50">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="w-6 h-6 rounded-full bg-stone-900 text-white text-xs font-bold flex items-center justify-center">
            {index + 1}
          </span>
          <span className="text-sm font-bold text-stone-900">
            {caption.styleName}
          </span>
          {caption.headline && (
            <span className="text-[11px] font-semibold text-stone-600 px-2 py-0.5 bg-stone-200/70 rounded-md">
              {caption.headline}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            id={`card-${index + 1}-preview-btn`}
            type="button"
            onClick={() => onPreview(caption)}
            className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg text-stone-600 hover:text-stone-900 bg-white hover:bg-stone-100 border border-stone-200 transition-colors cursor-pointer"
            title="Preview mock post"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Preview</span>
          </button>

          <button
            id={`card-${index + 1}-save-btn`}
            type="button"
            onClick={() => onToggleSave(caption)}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-amber-50 border-amber-300 text-amber-600'
                : 'bg-white border-stone-200 text-stone-500 hover:text-stone-800 hover:bg-stone-100'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save to favorites'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        {/* Caption Text */}
        <div className="relative">
          {isTweaking && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] flex items-center justify-center rounded-lg z-10">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-700 bg-white px-3 py-1.5 rounded-full shadow border border-stone-200">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-500" />
                Refining caption...
              </div>
            </div>
          )}
          <p className="text-stone-800 text-[15px] sm:text-base leading-relaxed whitespace-pre-wrap selection:bg-amber-100">
            {caption.text}
          </p>

          {caption.callToAction && (
            <p className="mt-3 pt-3 border-t border-dashed border-stone-200 text-xs font-semibold text-stone-600 flex items-center gap-1.5">
              <span className="text-amber-600 font-bold">CTA:</span> {caption.callToAction}
            </p>
          )}
        </div>

        {/* Hashtags */}
        {caption.hashtags && caption.hashtags.length > 0 && (
          <div className="pt-2">
            <div className="flex items-center gap-1 text-xs font-semibold text-stone-400 mb-1.5">
              <Hash className="w-3 h-3" />
              <span>Suggested tags (click tag to copy individual):</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {caption.hashtags.map((tag, tagIdx) => (
                <button
                  id={`card-${index + 1}-tag-${tagIdx}`}
                  key={tagIdx}
                  type="button"
                  onClick={() => handleCopyTag(tag)}
                  className={`text-xs font-medium px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                    copiedTag === tag
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-bold'
                      : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                  title="Click to copy tag"
                >
                  {copiedTag === tag ? 'Copied ✓' : tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Rewrites */}
        <div className="pt-2 flex items-center gap-1.5 flex-wrap border-t border-stone-100 text-xs text-stone-500">
          <span className="font-semibold text-stone-400 flex items-center gap-1">
            <Wand2 className="w-3 h-3" /> Micro-tune:
          </span>
          <button
            type="button"
            onClick={() => handleAction('shorter')}
            disabled={isTweaking}
            className="px-2 py-0.5 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            Shorter
          </button>
          <button
            type="button"
            onClick={() => handleAction('funnier')}
            disabled={isTweaking}
            className="px-2 py-0.5 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            Funnier
          </button>
          <button
            type="button"
            onClick={() => handleAction('professional')}
            disabled={isTweaking}
            className="px-2 py-0.5 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium transition-colors cursor-pointer disabled:opacity-50"
          >
            Professional
          </button>
        </div>
      </div>

      {/* Card Footer */}
      <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Character Counter with limit status */}
        <div className="flex items-center gap-3">
          <div className="w-24 sm:w-28 bg-stone-200 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${
                isOverLimit ? 'bg-rose-500' : charPct > 80 ? 'bg-amber-500' : 'bg-stone-800'
              }`}
              style={{ width: `${charPct}%` }}
            />
          </div>
          <div className="text-xs text-stone-500">
            <span className={`font-bold ${isOverLimit ? 'text-rose-600' : 'text-stone-700'}`}>
              {caption.charCount}
            </span>
            <span className="text-stone-400">/{charLimit} chars &middot; {caption.wordCount} words</span>
          </div>
        </div>

        {/* Copy Button */}
        <button
          id={`copy-caption-btn-${index + 1}`}
          type="button"
          onClick={handleCopyFull}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-sm ${
            copied
              ? 'bg-emerald-600 text-white'
              : 'bg-stone-900 hover:bg-stone-800 text-white active:scale-[0.98]'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy Full Caption</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
