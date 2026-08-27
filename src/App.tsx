import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { GeneratorForm } from './components/GeneratorForm';
import { CaptionCard } from './components/CaptionCard';
import { SocialPreviewModal } from './components/SocialPreviewModal';
import { SavedCaptionsDrawer } from './components/SavedCaptionsDrawer';
import {
  CaptionItem,
  GenerateCaptionsRequest,
  GenerateCaptionsResponse,
  SavedCaption,
  PlatformType
} from './types';
import { Sparkles, Copy, Check, RefreshCw, AlertCircle, BookmarkCheck, Share2, Layers } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRequest, setLastRequest] = useState<GenerateCaptionsRequest | null>(null);
  const [captions, setCaptions] = useState<CaptionItem[]>([]);
  const [activeTopic, setActiveTopic] = useState('');
  const [activePlatform, setActivePlatform] = useState<PlatformType>('instagram');
  const [source, setSource] = useState<'gemini' | 'heuristic-fallback'>('gemini');

  // Preview Modal State
  const [previewCaption, setPreviewCaption] = useState<CaptionItem | null>(null);

  // Saved Captions Library
  const [savedCaptions, setSavedCaptions] = useState<SavedCaption[]>(() => {
    try {
      const stored = localStorage.getItem('ai_saved_captions');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  // Sync saved captions to local storage
  useEffect(() => {
    try {
      localStorage.setItem('ai_saved_captions', JSON.stringify(savedCaptions));
    } catch (e) {
      console.warn('Storage sync failed', e);
    }
  }, [savedCaptions]);

  const handleGenerate = async (requestData: GenerateCaptionsRequest) => {
    setIsLoading(true);
    setError(null);
    setLastRequest(requestData);
    setActiveTopic(requestData.topic);
    setActivePlatform(requestData.platform);

    try {
      const response = await fetch('/api/generate-captions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      const data: GenerateCaptionsResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate captions. Please try again.');
      }

      setCaptions(data.captions);
      setSource(data.source);
    } catch (err: any) {
      console.error('Generation failed:', err);
      setError(err.message || 'An error occurred while generating captions.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    if (lastRequest) {
      handleGenerate(lastRequest);
    }
  };

  const handleToggleSave = (caption: CaptionItem) => {
    const exists = savedCaptions.some((s) => s.id === caption.id || s.text === caption.text);
    if (exists) {
      setSavedCaptions((prev) => prev.filter((s) => s.id !== caption.id && s.text !== caption.text));
    } else {
      const newSaved: SavedCaption = {
        ...caption,
        topic: activeTopic,
        platform: activePlatform,
        savedAt: Date.now(),
      };
      setSavedCaptions((prev) => [newSaved, ...prev]);
    }
  };

  const isCaptionSaved = (caption: CaptionItem) => {
    return savedCaptions.some((s) => s.id === caption.id || s.text === caption.text);
  };

  const handleTweak = async (captionId: string, action: string) => {
    const target = captions.find((c) => c.id === captionId);
    if (!target) return;

    try {
      const response = await fetch('/api/tweak-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: target.text,
          action,
          platform: activePlatform,
        }),
      });

      const data = await response.json();
      if (data.success && data.text) {
        setCaptions((prev) =>
          prev.map((c) =>
            c.id === captionId
              ? {
                  ...c,
                  text: data.text,
                  charCount: data.charCount,
                  wordCount: data.wordCount,
                }
              : c
          )
        );
      }
    } catch (err) {
      console.error('Tweak failed:', err);
    }
  };

  const handleCopyAll = async () => {
    if (captions.length === 0) return;
    const fullBundle = captions
      .map((c, i) => `--- Option ${i + 1} (${c.styleName}) ---\n${c.text}\n\n${c.hashtags.join(' ')}\n`)
      .join('\n');

    try {
      await navigator.clipboard.writeText(fullBundle);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch (e) {
      console.error('Copy all failed', e);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col text-stone-900 font-sans selection:bg-amber-200">
      {/* Elevated Header */}
      <Header
        savedCount={savedCaptions.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        isAiActive={!isLoading}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Intro Tagline & Subheading */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/80 text-stone-700 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            Social Copy Studio
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            High-Impact Captions in Seconds
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Type your topic, choose your tone and platform, and receive three distinct, ready-to-post captions with hashtags and character tracking.
          </p>
        </div>

        {/* Generator Form */}
        <GeneratorForm isLoading={isLoading} onGenerate={handleGenerate} />

        {/* Error Notification */}
        {error && (
          <div
            id="error-banner"
            className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3 shadow-xs"
          >
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Generation notice</p>
              <p className="text-xs text-rose-700 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Results Section */}
        {captions.length > 0 && (
          <section id="results-section" className="space-y-6 pt-4 animate-in fade-in duration-300">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-200">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-bold text-stone-900">
                    3 Generated Captions
                  </h2>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 border border-stone-200 capitalize">
                    {activePlatform}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  Topic: &ldquo;{activeTopic}&rdquo;
                </p>
              </div>

              {/* Action bundle */}
              <div className="flex items-center gap-2">
                <button
                  id="copy-all-captions-btn"
                  type="button"
                  onClick={handleCopyAll}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-stone-100 text-stone-800 border border-stone-200 transition-colors cursor-pointer"
                >
                  {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedAll ? 'All Copied!' : 'Copy All 3'}</span>
                </button>

                <button
                  id="regenerate-captions-btn"
                  type="button"
                  onClick={handleRegenerate}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-900 hover:bg-stone-800 text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Regenerate</span>
                </button>
              </div>
            </div>

            {/* 3 Caption Cards List */}
            <div className="grid grid-cols-1 gap-6">
              {captions.map((caption, index) => (
                <CaptionCard
                  key={caption.id || index}
                  caption={caption}
                  index={index}
                  platform={activePlatform}
                  topic={activeTopic}
                  isSaved={isCaptionSaved(caption)}
                  onToggleSave={handleToggleSave}
                  onPreview={setPreviewCaption}
                  onTweak={handleTweak}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Social Post Feed Preview Modal */}
      <SocialPreviewModal
        caption={previewCaption}
        platform={activePlatform}
        topic={activeTopic}
        onClose={() => setPreviewCaption(null)}
      />

      {/* Saved Captions Drawer */}
      <SavedCaptionsDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedCaptions={savedCaptions}
        onRemove={(id) => setSavedCaptions((prev) => prev.filter((s) => s.id !== id))}
        onClearAll={() => setSavedCaptions([])}
      />

      {/* Clean Footer */}
      <footer className="border-t border-stone-200/80 py-8 mt-16 bg-white text-center text-xs text-stone-500 space-y-2">
        <p className="font-medium text-stone-600">
          AI Caption Generator &middot; Powered by Gemini 3.7 Flash &middot; Formats for Instagram, X, LinkedIn, TikTok &amp; Threads
        </p>
        <p className="text-[11px] text-stone-400">
          Designed for creators, marketers, founders, and social storytellers
        </p>
      </footer>
    </div>
  );
}
