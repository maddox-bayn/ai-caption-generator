import React, { useState } from 'react';
import { CaptionItem, PlatformType } from '../types';
import { PLATFORM_OPTIONS } from '../constants/options';
import { X, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Check, Copy, Share2, Repeat2 } from 'lucide-react';

interface SocialPreviewModalProps {
  caption: CaptionItem | null;
  platform: PlatformType;
  topic: string;
  onClose: () => void;
}

export const SocialPreviewModal: React.FC<SocialPreviewModalProps> = ({
  caption,
  platform,
  topic,
  onClose
}) => {
  const [activePreviewPlatform, setActivePreviewPlatform] = useState<PlatformType>(platform);
  const [copied, setCopied] = useState(false);

  if (!caption) return null;

  const fullText = caption.hashtags && caption.hashtags.length > 0
    ? `${caption.text}\n\n${caption.hashtags.join(' ')}`
    : caption.text;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        id="social-preview-modal"
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-stone-200 flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-stone-900">Post Feed Preview</span>
            <span className="text-xs text-stone-500 font-medium capitalize">
              ({activePreviewPlatform})
            </span>
          </div>
          <button
            id="close-preview-modal-btn"
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Platform switcher tabs */}
        <div className="flex border-b border-stone-200 bg-stone-100/50 p-1.5 gap-1 overflow-x-auto">
          {PLATFORM_OPTIONS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActivePreviewPlatform(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activePreviewPlatform === p.id
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white/50'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Modal Body - Mock Container */}
        <div className="p-4 sm:p-6 overflow-y-auto bg-stone-100 flex-1 flex justify-center items-start">
          {/* Instagram Post Mockup */}
          {activePreviewPlatform === 'instagram' && (
            <div className="bg-white rounded-xl border border-stone-200 max-w-sm w-full shadow-sm overflow-hidden text-stone-900 text-sm">
              {/* Profile Header */}
              <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 p-[2px]">
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-bold text-xs">
                      ✨
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-xs text-stone-900 leading-none">your_profile</p>
                    <p className="text-[10px] text-stone-400 mt-0.5">Original Audio &middot; Kyoto</p>
                  </div>
                </div>
                <MoreHorizontal className="w-4 h-4 text-stone-400" />
              </div>

              {/* Mock Image Box */}
              <div className="aspect-square bg-gradient-to-br from-stone-800 to-stone-950 flex flex-col items-center justify-center p-6 text-center text-white relative">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px]" />
                <span className="text-3xl mb-2">📸</span>
                <p className="font-display font-bold text-base text-stone-100 max-w-[200px] leading-tight">
                  {topic || 'Visual Moment'}
                </p>
                <span className="mt-3 text-[11px] px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-stone-300 font-medium">
                  {caption.styleName}
                </span>
              </div>

              {/* Instagram Interaction Bar */}
              <div className="p-3 space-y-2">
                <div className="flex items-center justify-between text-stone-800">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 hover:text-rose-500 cursor-pointer" />
                    <MessageCircle className="w-5 h-5 cursor-pointer" />
                    <Send className="w-5 h-5 cursor-pointer" />
                  </div>
                  <Bookmark className="w-5 h-5 cursor-pointer" />
                </div>
                <p className="text-xs font-bold text-stone-900">1,429 likes</p>
                <div className="text-xs text-stone-800 leading-relaxed">
                  <span className="font-bold mr-1.5">your_profile</span>
                  <span className="whitespace-pre-wrap">{caption.text}</span>
                </div>
                {caption.hashtags && caption.hashtags.length > 0 && (
                  <p className="text-xs text-blue-600 font-medium">
                    {caption.hashtags.join(' ')}
                  </p>
                )}
                <p className="text-[10px] uppercase text-stone-400 font-medium">2 hours ago</p>
              </div>
            </div>
          )}

          {/* Twitter / X Post Mockup */}
          {activePreviewPlatform === 'twitter' && (
            <div className="bg-white rounded-xl border border-stone-200 max-w-md w-full shadow-sm p-4 text-stone-900">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  AI
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-stone-900">Creator Account</span>
                      <span className="text-xs text-stone-500">@creator &middot; 12m</span>
                    </div>
                    <MoreHorizontal className="w-4 h-4 text-stone-400" />
                  </div>
                  <p className="text-sm text-stone-900 leading-relaxed mt-1 whitespace-pre-wrap">
                    {caption.text}
                  </p>
                  {caption.hashtags && caption.hashtags.length > 0 && (
                    <p className="text-sm text-blue-500 font-medium mt-2">
                      {caption.hashtags.join(' ')}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-stone-400 text-xs mt-3 pt-3 border-t border-stone-100 max-w-xs">
                    <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                      <MessageCircle className="w-4 h-4" /> 42
                    </span>
                    <span className="flex items-center gap-1 hover:text-emerald-500 cursor-pointer">
                      <Repeat2 className="w-4 h-4" /> 18
                    </span>
                    <span className="flex items-center gap-1 hover:text-rose-500 cursor-pointer">
                      <Heart className="w-4 h-4" /> 389
                    </span>
                    <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                      <Share2 className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LinkedIn Mockup */}
          {activePreviewPlatform === 'linkedin' && (
            <div className="bg-white rounded-xl border border-stone-200 max-w-md w-full shadow-sm p-4 text-stone-900 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-sm">
                    💼
                  </div>
                  <div>
                    <p className="font-bold text-xs text-stone-900">Alex Morgan &middot; 1st</p>
                    <p className="text-[11px] text-stone-500">Founder &amp; Strategist &middot; 3h &middot; 🌐</p>
                  </div>
                </div>
                <MoreHorizontal className="w-4 h-4 text-stone-400" />
              </div>
              <div className="text-xs sm:text-sm text-stone-800 leading-relaxed whitespace-pre-wrap">
                {caption.text}
              </div>
              {caption.hashtags && caption.hashtags.length > 0 && (
                <p className="text-xs text-blue-700 font-semibold">
                  {caption.hashtags.join(' ')}
                </p>
              )}
              <div className="pt-2 border-t border-stone-100 flex items-center justify-around text-stone-500 text-xs font-semibold">
                <span className="cursor-pointer hover:text-blue-600">👍 Like</span>
                <span className="cursor-pointer hover:text-blue-600">💬 Comment</span>
                <span className="cursor-pointer hover:text-blue-600">🔁 Repost</span>
                <span className="cursor-pointer hover:text-blue-600">📤 Send</span>
              </div>
            </div>
          )}

          {/* TikTok / Threads / Other fallback */}
          {(activePreviewPlatform === 'tiktok' || activePreviewPlatform === 'threads' || activePreviewPlatform === 'facebook') && (
            <div className="bg-white rounded-xl border border-stone-200 max-w-md w-full shadow-sm p-4 text-stone-900 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs font-bold">
                  ⚡
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900">preview_user</p>
                  <p className="text-[10px] text-stone-400 capitalize">{activePreviewPlatform} post</p>
                </div>
              </div>
              <p className="text-sm text-stone-800 whitespace-pre-wrap leading-relaxed">
                {caption.text}
              </p>
              {caption.hashtags && caption.hashtags.length > 0 && (
                <p className="text-xs text-blue-600 font-semibold">
                  {caption.hashtags.join(' ')}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-stone-200 bg-white flex items-center justify-between gap-3">
          <div className="text-xs text-stone-500">
            Length: <span className="font-bold text-stone-800">{caption.charCount}</span> characters
          </div>
          <div className="flex items-center gap-2">
            <button
              id="copy-preview-content-btn"
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-stone-900 hover:bg-stone-800 text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy to Clipboard'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
