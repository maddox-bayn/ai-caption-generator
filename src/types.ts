export type ToneType = 
  | 'balanced'
  | 'funny'
  | 'inspirational'
  | 'professional'
  | 'sarcastic'
  | 'storytelling'
  | 'short_punchy';

export type PlatformType = 
  | 'instagram'
  | 'twitter'
  | 'linkedin'
  | 'tiktok'
  | 'threads'
  | 'facebook';

export type CaptionLength = 'short' | 'medium' | 'long';

export interface CaptionItem {
  id: string;
  styleName: string;
  headline?: string;
  text: string;
  hashtags: string[];
  tone: string;
  charCount: number;
  wordCount: number;
  callToAction?: string;
  bestFor?: string;
}

export interface GenerateCaptionsRequest {
  topic: string;
  tone: ToneType;
  platform: PlatformType;
  length?: CaptionLength;
  includeHashtags?: boolean;
  hashtagCount?: number;
  includeEmojis?: boolean;
  customInstructions?: string;
}

export interface GenerateCaptionsResponse {
  success: boolean;
  topic: string;
  platform: PlatformType;
  tone: string;
  captions: CaptionItem[];
  error?: string;
  generatedAt: string;
  source: 'gemini' | 'heuristic-fallback';
}

export interface SavedCaption extends CaptionItem {
  topic: string;
  platform: PlatformType;
  savedAt: number;
}
