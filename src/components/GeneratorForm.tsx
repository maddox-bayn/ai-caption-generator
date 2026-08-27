import React, { useState } from 'react';
import { ToneType, PlatformType, CaptionLength, GenerateCaptionsRequest } from '../types';
import { ToneSelector } from './ToneSelector';
import { PlatformSelector } from './PlatformSelector';
import { InspirationChips } from './InspirationChips';
import { Sparkles, Sliders, Dices, Send, RefreshCw, X, HelpCircle, Check } from 'lucide-react';
import { INSPIRATION_PROMPTS } from '../constants/options';

interface GeneratorFormProps {
  isLoading: boolean;
  onGenerate: (data: GenerateCaptionsRequest) => void;
}

export const GeneratorForm: React.FC<GeneratorFormProps> = ({
  isLoading,
  onGenerate
}) => {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<ToneType>('balanced');
  const [platform, setPlatform] = useState<PlatformType>('instagram');
  const [length, setLength] = useState<CaptionLength>('medium');
  const [includeHashtags, setIncludeHashtags] = useState(true);
  const [hashtagCount, setHashtagCount] = useState(4);
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [customInstructions, setCustomInstructions] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || isLoading) return;

    onGenerate({
      topic: topic.trim(),
      tone,
      platform,
      length,
      includeHashtags,
      hashtagCount,
      includeEmojis,
      customInstructions: customInstructions.trim()
    });
  };

  const handleSurpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * INSPIRATION_PROMPTS.length);
    const chosen = INSPIRATION_PROMPTS[randomIndex];
    setTopic(chosen.topic);
    setTone(chosen.tone);
    setPlatform(chosen.platform);
  };

  const handleSelectInspiration = (newTopic: string, newTone: ToneType, newPlatform: PlatformType) => {
    setTopic(newTopic);
    setTone(newTone);
    setPlatform(newPlatform);
  };

  return (
    <form
      id="caption-generator-form"
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-5 sm:p-7 space-y-6"
    >
      {/* Topic Input Field */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="topic-input" className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
            What is your post about? <span className="text-rose-500">*</span>
          </label>
          <button
            id="surprise-me-btn"
            type="button"
            onClick={handleSurpriseMe}
            className="text-xs font-semibold text-stone-600 hover:text-stone-900 inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            <Dices className="w-3.5 h-3.5 text-amber-500" />
            Surprise me
          </button>
        </div>

        <div className="relative">
          <textarea
            id="topic-input"
            rows={2}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="e.g. Rainy Sunday coffee run, reading an old book, enjoying quiet slow living"
            className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-stone-900 focus:ring-2 focus:ring-stone-900/10 transition-all text-stone-900 text-sm sm:text-base placeholder:text-stone-400 resize-none"
            required
          />
          {topic && (
            <button
              type="button"
              onClick={() => setTopic('')}
              className="absolute right-3 top-3 p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              title="Clear text"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Inspiration Pills */}
        <InspirationChips onSelectPrompt={handleSelectInspiration} />
      </div>

      {/* Target Platform Selector */}
      <PlatformSelector
        selectedPlatform={platform}
        onChange={setPlatform}
      />

      {/* Tone & Voice Selector */}
      <ToneSelector
        selectedTone={tone}
        onChange={setTone}
      />

      {/* Advanced Fine-Tuning Accordion */}
      <div className="pt-1 border-t border-stone-100">
        <button
          id="toggle-advanced-btn"
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 py-1 transition-colors cursor-pointer"
        >
          <Sliders className="w-3.5 h-3.5 text-stone-500" />
          <span>{showAdvanced ? 'Hide Fine-Tuning Options' : 'Custom Options (Length, Emojis, Hashtags)'}</span>
        </button>

        {showAdvanced && (
          <div className="mt-3 p-4 bg-stone-50 rounded-xl border border-stone-200/80 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Length Setting */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">
                  Caption Length
                </label>
                <div className="flex rounded-lg bg-white border border-stone-200 p-0.5">
                  {(['short', 'medium', 'long'] as CaptionLength[]).map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setLength(len)}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-md capitalize transition-all cursor-pointer ${
                        length === len
                          ? 'bg-stone-900 text-white shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>

              {/* Emojis Toggle */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">
                  Emojis
                </label>
                <div className="flex rounded-lg bg-white border border-stone-200 p-0.5">
                  <button
                    type="button"
                    onClick={() => setIncludeEmojis(true)}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      includeEmojis
                        ? 'bg-stone-900 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Include ✨
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeEmojis(false)}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      !includeEmojis
                        ? 'bg-stone-900 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Text Only
                  </button>
                </div>
              </div>

              {/* Hashtags Toggle */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-stone-700">
                    Hashtags
                  </label>
                  {includeHashtags && (
                    <span className="text-[11px] text-stone-500 font-medium">
                      ({hashtagCount} tags)
                    </span>
                  )}
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIncludeHashtags(!includeHashtags)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                      includeHashtags
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-600 border-stone-200'
                    }`}
                  >
                    {includeHashtags ? 'Active' : 'Off'}
                  </button>
                  {includeHashtags && (
                    <div className="flex-1 flex items-center gap-1 bg-white border border-stone-200 rounded-lg px-2">
                      <input
                        type="range"
                        min={2}
                        max={8}
                        value={hashtagCount}
                        onChange={(e) => setHashtagCount(Number(e.target.value))}
                        className="w-full accent-stone-900 h-1.5 cursor-pointer"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Custom Instruction Box */}
            <div>
              <label htmlFor="custom-instructions" className="text-xs font-bold text-stone-700 block mb-1">
                Special Instructions (Optional)
              </label>
              <input
                id="custom-instructions"
                type="text"
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="e.g. Include 15% discount code 'SUMMER15', add link in bio CTA"
                className="w-full px-3 py-2 rounded-lg bg-white border border-stone-200 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-900 focus:ring-1 focus:ring-stone-900"
              />
            </div>
          </div>
        )}
      </div>

      {/* Primary Submit Button */}
      <div className="pt-2">
        <button
          id="generate-captions-submit-btn"
          type="submit"
          disabled={!topic.trim() || isLoading}
          className="w-full py-3.5 px-6 rounded-xl font-display font-bold text-base text-white bg-stone-900 hover:bg-stone-800 active:scale-[0.99] disabled:bg-stone-300 disabled:cursor-not-allowed transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin text-amber-300" />
              <span>Generating tailored captions...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Generate 3 Captions</span>
              <span className="hidden sm:inline text-xs text-stone-400 font-normal ml-2">
                (⌘ + Enter)
              </span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
