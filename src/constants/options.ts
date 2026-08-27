import { ToneType, PlatformType } from '../types';

export interface ToneOption {
  id: ToneType;
  label: string;
  badge: string;
  description: string;
  iconName: string;
}

export const TONE_OPTIONS: ToneOption[] = [
  {
    id: 'balanced',
    label: 'Any / Balanced',
    badge: 'Universal',
    description: 'Natural, engaging, and flexible for all audiences',
    iconName: 'Sparkles'
  },
  {
    id: 'funny',
    label: 'Funny & Witty',
    badge: 'Relatable',
    description: 'Self-aware humor, memes, and comedic timing',
    iconName: 'Smile'
  },
  {
    id: 'inspirational',
    label: 'Inspirational',
    badge: 'Uplifting',
    description: 'Thoughtful wisdom, motivation, and milestone reflections',
    iconName: 'Flame'
  },
  {
    id: 'professional',
    label: 'Professional',
    badge: 'Executive',
    description: 'Authoritative, business-ready insights and clear value',
    iconName: 'Briefcase'
  },
  {
    id: 'sarcastic',
    label: 'Sarcastic & Edgy',
    badge: 'Spicy',
    description: 'Dry wit, playful irony, and honest banter',
    iconName: 'Zap'
  },
  {
    id: 'storytelling',
    label: 'Storytelling',
    badge: 'Narrative',
    description: 'Immersive storytelling hooks with journey arcs',
    iconName: 'BookOpen'
  },
  {
    id: 'short_punchy',
    label: 'Short & Punchy',
    badge: 'Viral',
    description: 'Ultra-concise one-liners optimized for quick scroll',
    iconName: 'Target'
  }
];

export interface PlatformOption {
  id: PlatformType;
  name: string;
  charLimit: number;
  hashtagLimit: number;
  tagline: string;
  colorClass: string;
}

export const PLATFORM_OPTIONS: PlatformOption[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    charLimit: 2200,
    hashtagLimit: 30,
    tagline: 'Visual hooks, carousel captions & reels',
    colorClass: 'from-pink-500 to-amber-500'
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    charLimit: 280,
    hashtagLimit: 3,
    tagline: 'Punchy one-liners & shareable thought sparks',
    colorClass: 'from-stone-900 to-stone-700'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    charLimit: 3000,
    hashtagLimit: 5,
    tagline: 'Career takeaways, founder lessons & value frameworks',
    colorClass: 'from-blue-600 to-cyan-700'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    charLimit: 2200,
    hashtagLimit: 8,
    tagline: 'Relatable hooks, FYP search keywords & trends',
    colorClass: 'from-teal-500 to-rose-500'
  },
  {
    id: 'threads',
    name: 'Threads',
    charLimit: 500,
    hashtagLimit: 4,
    tagline: 'Candid reflections & open dialogue starters',
    colorClass: 'from-stone-800 to-stone-600'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    charLimit: 5000,
    hashtagLimit: 5,
    tagline: 'Community conversations & personal updates',
    colorClass: 'from-blue-700 to-indigo-800'
  }
];

export const INSPIRATION_PROMPTS = [
  {
    label: '☕ Sunday Coffee Run',
    topic: 'Rainy Sunday morning coffee run and slow living reflections',
    tone: 'balanced' as ToneType,
    platform: 'instagram' as PlatformType
  },
  {
    label: '🚀 Product Launch',
    topic: 'Announcing our new software feature after 3 months of late nights',
    tone: 'professional' as ToneType,
    platform: 'linkedin' as PlatformType
  },
  {
    label: '🏋️ Monday Gym Grind',
    topic: 'Showing up for the workout even when motivation was zero',
    tone: 'inspirational' as ToneType,
    platform: 'instagram' as PlatformType
  },
  {
    label: '💻 Remote Work Chaos',
    topic: 'Working from home with 47 browser tabs open and a cold cup of tea',
    tone: 'funny' as ToneType,
    platform: 'twitter' as PlatformType
  },
  {
    label: '✈️ Solo Travel Moment',
    topic: 'Golden hour sunset over the Kyoto temple rooftops alone with my thoughts',
    tone: 'storytelling' as ToneType,
    platform: 'instagram' as PlatformType
  },
  {
    label: '📈 Freelance Milestone',
    topic: 'Signing my biggest client contract to date after almost giving up last year',
    tone: 'inspirational' as ToneType,
    platform: 'linkedin' as PlatformType
  }
];
