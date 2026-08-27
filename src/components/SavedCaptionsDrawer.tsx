import React, { useState } from 'react';
import { SavedCaption, PlatformType } from '../types';
import { X, Trash2, Copy, Check, BookmarkCheck, Share2, Sparkles } from 'lucide-react';

interface SavedCaptionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedCaptions: SavedCaption[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

export const SavedCaptionsDrawer: React.FC<SavedCaptionsDrawerProps> = ({
  isOpen,
  onClose,
  savedCaptions,
  onRemove,
  onClearAll
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState<string>('all');

  if (!isOpen) return null;

  const filtered = selectedPlatformFilter === 'all'
    ? savedCaptions
    : savedCaptions.filter(c => c.platform === selectedPlatformFilter);

  const handleCopy = async (caption: SavedCaption) => {
    const fullText = caption.hashtags && caption.hashtags.length > 0
      ? `${caption.text}\n\n${caption.hashtags.join(' ')}`
      : caption.text;

    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(caption.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (e) {
      console.error('Failed to copy', e);
    }
  };

  const handleExportAll = () => {
    const exportText = savedCaptions.map((c, i) => {
      return `--- Caption #${i + 1} (${c.platform.toUpperCase()} - ${c.styleName}) ---\nTopic: ${c.topic}\n\n${c.text}\n\nTags: ${c.hashtags.join(' ')}\n\n`;
    }).join('\n');

    const blob = new Blob([exportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `saved-captions-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-xs flex justify-end">
      <div
        id="saved-captions-drawer"
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-stone-200"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="w-5 h-5 text-amber-600" />
            <div>
              <h2 className="text-base font-bold text-stone-900 leading-tight">Saved Captions</h2>
              <p className="text-xs text-stone-500">{savedCaptions.length} saved in this session</p>
            </div>
          </div>
          <button
            id="close-saved-drawer-btn"
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action bar if items exist */}
        {savedCaptions.length > 0 && (
          <div className="px-4 py-2.5 bg-stone-100/60 border-b border-stone-200 flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={handleExportAll}
              className="font-semibold text-stone-700 hover:text-stone-900 flex items-center gap-1 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" /> Export Text (.txt)
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All
            </button>
          </div>
        )}

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedCaptions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-400 space-y-2">
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                <BookmarkCheck className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-stone-700">No saved captions yet</p>
              <p className="text-xs text-stone-500 max-w-xs">
                Click the bookmark icon on any generated caption to save it here for quick copying.
              </p>
            </div>
          ) : (
            filtered.map((cap) => (
              <div
                key={cap.id}
                className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-stone-300 transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-900 bg-white px-2 py-0.5 rounded border border-stone-200">
                    {cap.styleName}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-500 capitalize">
                    {cap.platform}
                  </span>
                </div>

                <p className="text-xs text-stone-800 whitespace-pre-wrap leading-relaxed">
                  {cap.text}
                </p>

                {cap.hashtags && cap.hashtags.length > 0 && (
                  <p className="text-[11px] text-stone-500 font-medium line-clamp-1">
                    {cap.hashtags.join(' ')}
                  </p>
                )}

                <div className="pt-2 border-t border-stone-200/60 flex items-center justify-between">
                  <span className="text-[10px] text-stone-400">
                    {cap.charCount} chars &middot; Topic: {cap.topic ? cap.topic.slice(0, 20) + '...' : 'Custom'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(cap)}
                      className="px-2 py-1 rounded bg-white hover:bg-stone-200 border border-stone-200 text-xs font-semibold text-stone-700 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedId === cap.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === cap.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(cap.id)}
                      className="p-1 rounded text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
