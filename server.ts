import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Initialize Gemini SDK with User-Agent header as required
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Fallback caption generator in case of network issues or unconfigured key during initial boot
function generateFallbackCaptions(topic: string, tone: string, platform: string, length: string = 'medium', includeEmojis: boolean = true) {
  const emoji = includeEmojis ? '✨' : '';
  const cleanTopic = topic.trim() || 'Everyday moments';
  
  const hashtagMap: Record<string, string[]> = {
    instagram: ['#VibeCheck', '#ContentCreator', '#InstaGood', '#PhotoOfTheDay', '#DailyInspo'],
    twitter: ['#Thoughts', '#DailyThread', '#Perspective', '#Trending'],
    linkedin: ['#Leadership', '#Innovation', '#GrowthMindset', '#ProfessionalDevelopment', '#Careers'],
    tiktok: ['#fyp', '#foryoupage', '#trend', '#viral', '#relatable'],
    threads: ['#DailyChat', '#Thoughts', '#Trending', '#Discussion'],
    facebook: ['#Community', '#DailyUpdate', '#Inspiration', '#ShareTheLove']
  };

  const platformTags = hashtagMap[platform] || ['#DailyVibes', '#SocialMedia', '#Inspiration'];

  if (tone === 'funny') {
    return [
      {
        id: 'fallback-1',
        styleName: 'Self-Deprecating Wit',
        headline: 'Reality Check',
        text: `Me attempting ${cleanTopic}: 1% execution, 99% staring blankly wondering how I got here. ${includeEmojis ? '🙃☕' : ''}`,
        hashtags: platformTags.slice(0, 4),
        tone: 'funny',
        charCount: 110,
        wordCount: 18,
        callToAction: 'Rate this struggle from 1 to 10 in the comments.',
        bestFor: 'Relatable high-engagement post'
      },
      {
        id: 'fallback-2',
        styleName: 'The Punchy One-Liner',
        headline: 'Short & Sarcastic',
        text: `Plot twist: ${cleanTopic} is actually 90% caffeine and 10% pure luck. ${includeEmojis ? '🤡✨' : ''}`,
        hashtags: platformTags.slice(0, 3),
        tone: 'funny',
        charCount: 88,
        wordCount: 15,
        callToAction: 'Tag a friend who relates too much.',
        bestFor: 'Fast feeds & quick scrollers'
      },
      {
        id: 'fallback-3',
        styleName: 'Expectation vs Reality',
        headline: 'Behind the Scenes',
        text: `They said ${cleanTopic} would look effortless. What they didn’t say was how chaotic the first 15 takes were. Send backup. ${includeEmojis ? '💀📦' : ''}`,
        hashtags: platformTags.slice(0, 5),
        tone: 'funny',
        charCount: 145,
        wordCount: 24,
        callToAction: 'Drop an emoji if you’ve been here before.',
        bestFor: 'Photo carousel or video caption'
      }
    ];
  }

  if (tone === 'inspirational') {
    return [
      {
        id: 'fallback-1',
        styleName: 'Reflective & Grounded',
        headline: 'The Quiet Reminder',
        text: `Every step forward with ${cleanTopic} begins with the courage to simply begin. Small, consistent momentum beats waiting for the perfect day every time. ${emoji}`,
        hashtags: platformTags.slice(0, 4),
        tone: 'inspirational',
        charCount: 172,
        wordCount: 26,
        callToAction: 'What’s one small milestone you’re celebrating this week?',
        bestFor: 'Thought leadership & mood builder'
      },
      {
        id: 'fallback-2',
        styleName: 'The Catalyst',
        headline: 'Direct Action',
        text: `Don’t wait for clarity before taking action on ${cleanTopic}. Action is where the clarity is created. Keep building. ${includeEmojis ? '🚀💡' : ''}`,
        hashtags: platformTags.slice(0, 4),
        tone: 'inspirational',
        charCount: 135,
        wordCount: 21,
        callToAction: 'Save this when you need a Monday reset.',
        bestFor: 'Morning motivation posts'
      },
      {
        id: 'fallback-3',
        styleName: 'Deep Insight & Story',
        headline: 'Journey Over Destination',
        text: `The real beauty of ${cleanTopic} isn’t the finish line—it’s the person you become while navigating the messy middle. Trust the process. ${includeEmojis ? '🌱✨' : ''}`,
        hashtags: platformTags.slice(0, 4),
        tone: 'inspirational',
        charCount: 160,
        wordCount: 25,
        callToAction: 'Share this with someone on their own journey.',
        bestFor: 'Storytelling & visual portraits'
      }
    ];
  }

  if (tone === 'professional') {
    return [
      {
        id: 'fallback-1',
        styleName: 'Executive Perspective',
        headline: 'Strategic Insight',
        text: `Reframing ${cleanTopic}: Success rarely comes from doing everything at once. It comes from doing the high-leverage fundamentals with relentless consistency. ${includeEmojis ? '📊💼' : ''}`,
        hashtags: ['#Leadership', '#Strategy', '#Productivity', '#Excellence'],
        tone: 'professional',
        charCount: 178,
        wordCount: 24,
        callToAction: 'How does your team approach this challenge? Let’s connect in the comments.',
        bestFor: 'LinkedIn feed & industry credibility'
      },
      {
        id: 'fallback-2',
        styleName: 'Actionable Framework',
        headline: 'Key Takeaway',
        text: `3 principles I keep top of mind when navigating ${cleanTopic}:\n\n1. Prioritize clarity over complexity\n2. Iterate quickly based on real feedback\n3. Protect focused attention\n\nWhat would you add to this list? ${includeEmojis ? '🎯' : ''}`,
        hashtags: ['#ProfessionalGrowth', '#BusinessStrategy', '#Management'],
        tone: 'professional',
        charCount: 228,
        wordCount: 35,
        callToAction: 'Save this post for your next project kickoff.',
        bestFor: 'High engagement educational post'
      },
      {
        id: 'fallback-3',
        styleName: 'Concise Value Proposition',
        headline: 'Direct & Impactful',
        text: `When it comes to ${cleanTopic}, execution is the differentiator. Ideas are common; refined delivery is rare. ${includeEmojis ? '📈' : ''}`,
        hashtags: ['#Business', '#Execution', '#Results'],
        tone: 'professional',
        charCount: 130,
        wordCount: 18,
        callToAction: 'Repost if this resonates with your workflow.',
        bestFor: 'Short LinkedIn or Twitter post'
      }
    ];
  }

  // Default / Balanced
  return [
    {
      id: 'fallback-1',
      styleName: 'The Conversational Hook',
      headline: 'Engaging & Fresh',
      text: `Let’s talk about ${cleanTopic}. Sometimes the most ordinary days hold the most noteworthy memories. Here is a little glimpse into today. ${includeEmojis ? '☀️☕' : ''}`,
      hashtags: platformTags.slice(0, 4),
      tone: 'balanced',
      charCount: 154,
      wordCount: 24,
      callToAction: 'Drop your favorite moment of the day below!',
      bestFor: 'Community engagement'
    },
    {
      id: 'fallback-2',
      styleName: 'The Clean Minimalist',
      headline: 'Short & Aesthetic',
      text: `${cleanTopic}. Good vibes, present moments, and zero overthinking. ${includeEmojis ? '🌿✨' : ''}`,
      hashtags: platformTags.slice(0, 3),
      tone: 'balanced',
      charCount: 78,
      wordCount: 11,
      callToAction: 'Tap twice if this is your vibe.',
      bestFor: 'Aesthetic photo dump or reel'
    },
    {
      id: 'fallback-3',
      styleName: 'The Story Opener',
      headline: 'Personal & Relatable',
      text: `Unfiltered thought on ${cleanTopic}: You don’t need a special occasion to enjoy what’s right in front of you. Making the most of right now. ${includeEmojis ? '🤍📸' : ''}`,
      hashtags: platformTags.slice(0, 4),
      tone: 'balanced',
      charCount: 162,
      wordCount: 26,
      callToAction: 'Save for later or share with a friend.',
      bestFor: 'Carousel posts & lifestyle blogs'
    }
  ];
}

// API Route for Generating Captions
app.post('/api/generate-captions', async (req, res) => {
  try {
    const {
      topic,
      tone = 'balanced',
      platform = 'instagram',
      length = 'medium',
      includeHashtags = true,
      hashtagCount = 4,
      includeEmojis = true,
      customInstructions = ''
    } = req.body;

    if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a topic or prompt for the caption.'
      });
    }

    const ai = getGenAI();

    // If Gemini client is available, call Gemini API
    if (ai) {
      try {
        const lengthPromptMap: Record<string, string> = {
          short: 'Keep the captions very concise, punchy, under 120 characters or 1-2 lines.',
          medium: 'Write standard balanced social captions around 2-4 sentences with good flow.',
          long: 'Write descriptive, immersive mini-story captions with compelling narrative structure (4-6 sentences).'
        };

        const platformGuidelines: Record<string, string> = {
          instagram: 'Tailor for Instagram: aesthetically pleasing, natural line-breaks, hook on line 1, clean spacing, and trending lifestyle/creative hashtags.',
          twitter: 'Tailor for X / Twitter: sharp, concise, within 280 characters, high shareability, punchy thought hooks, 1-2 relevant hashtags max.',
          linkedin: 'Tailor for LinkedIn: professional, insightful, thoughtful spacing, strong business/career takeaway, conversation starter call-to-action.',
          tiktok: 'Tailor for TikTok: high energy, relatable, punchy slang/humor when appropriate, curiosity hooks, for-you-page hashtags.',
          threads: 'Tailor for Threads: candid, conversational, witty, text-first dialogue starter.',
          facebook: 'Tailor for Facebook: friendly, community-oriented, encouraging discussion and sharing among friends and followers.'
        };

        const systemInstruction = `You are a world-class social media strategist and expert copywriter.
Generate exactly 3 DISTINCT, ready-to-post social media captions for the user's requested topic.
Each of the 3 captions must have a unique angle and creative personality (e.g. Angle 1: Catchy Hook / Angle 2: Relatable Story / Angle 3: Direct Action / Witty).
Adhere strictly to:
- Topic: ${topic}
- Tone: ${tone}
- Target Platform: ${platform} (${platformGuidelines[platform] || 'General social media'})
- Length constraint: ${lengthPromptMap[length] || lengthPromptMap['medium']}
- Include Emojis: ${includeEmojis ? 'Yes, tastefully integrated emojis' : 'No emojis, clean text only'}
- Include Hashtags: ${includeHashtags ? `Yes, provide exactly ${hashtagCount} relevant hashtags` : 'No hashtags'}
${customInstructions ? `- Special user instructions: ${customInstructions}` : ''}

Output valid JSON matching the exact schema.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: `Topic: "${topic}"\nTone: ${tone}\nPlatform: ${platform}\nGenerate 3 polished, diverse captions now.`,
          config: {
            systemInstruction,
            temperature: 0.85,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                captions: {
                  type: Type.ARRAY,
                  description: 'List of 3 distinct, high-quality social captions',
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      styleName: {
                        type: Type.STRING,
                        description: 'A punchy 2-4 word name for this caption style angle (e.g. The Conversational Hook, The Punchy One-Liner, The Storyteller)'
                      },
                      headline: {
                        type: Type.STRING,
                        description: 'A 2-3 word concept tag'
                      },
                      text: {
                        type: Type.STRING,
                        description: 'The complete caption body formatted with proper line breaks'
                      },
                      hashtags: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: 'Relevant hashtags including the # symbol'
                      },
                      callToAction: {
                        type: Type.STRING,
                        description: 'A short engagement prompt / call-to-action line'
                      },
                      bestFor: {
                        type: Type.STRING,
                        description: 'Recommended content type (e.g. Photo dump, Reel, Carousel, Thought leadership)'
                      }
                    },
                    required: ['styleName', 'text', 'hashtags']
                  }
                }
              },
              required: ['captions']
            }
          }
        });

        const rawText = response.text || '';
        const parsed = JSON.parse(rawText);

        if (parsed.captions && Array.isArray(parsed.captions) && parsed.captions.length > 0) {
          const formattedCaptions = parsed.captions.map((cap: any, index: number) => {
            const cleanText = cap.text || '';
            return {
              id: `gemini-${Date.now()}-${index + 1}`,
              styleName: cap.styleName || `Option ${index + 1}`,
              headline: cap.headline || `Angle ${index + 1}`,
              text: cleanText,
              hashtags: Array.isArray(cap.hashtags) ? cap.hashtags : [],
              tone: tone,
              charCount: cleanText.length,
              wordCount: cleanText.trim().split(/\s+/).filter(Boolean).length,
              callToAction: cap.callToAction || undefined,
              bestFor: cap.bestFor || 'Social feed post'
            };
          });

          return res.json({
            success: true,
            topic,
            platform,
            tone,
            captions: formattedCaptions,
            generatedAt: new Date().toISOString(),
            source: 'gemini'
          });
        }
      } catch (geminiError: any) {
        console.warn('Gemini API call warning, utilizing smart fallback:', geminiError?.message || geminiError);
        // Fallback to high quality heuristic captions if quota or model error occurs
      }
    }

    // High quality heuristic generator fallback
    const fallbackCaptions = generateFallbackCaptions(topic, tone, platform, length, includeEmojis);
    return res.json({
      success: true,
      topic,
      platform,
      tone,
      captions: fallbackCaptions,
      generatedAt: new Date().toISOString(),
      source: 'heuristic-fallback'
    });

  } catch (error: any) {
    console.error('Error generating captions:', error);
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to generate captions. Please try again.'
    });
  }
});

// Quick rewrite / micro-tune endpoint
app.post('/api/tweak-caption', async (req, res) => {
  try {
    const { text, action, platform = 'instagram' } = req.body;
    if (!text) {
      return res.status(400).json({ success: false, error: 'Caption text is required' });
    }

    const ai = getGenAI();
    if (ai) {
      const actionMap: Record<string, string> = {
        shorter: 'Make this caption much shorter, punchier, and cut unnecessary fluff.',
        longer: 'Expand this caption with richer storytelling detail, deeper context, and natural line breaks.',
        funnier: 'Rewrite this caption with a witty, humorous, and relatable spin.',
        professional: 'Rewrite this caption with a polished, executive, professional tone suitable for LinkedIn.',
        more_emojis: 'Add playful, aesthetic, relevant emojis throughout the text.',
        fewer_emojis: 'Remove all emojis and keep it minimalist.'
      };

      const promptInstruction = actionMap[action] || `Refine and polish this caption for ${platform}.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: `Original caption:\n"${text}"\n\nTask: ${promptInstruction}\n\nReturn ONLY the revised caption text directly, without markdown quotes or conversational prefixes.`
      });

      const rewrittenText = response.text?.trim() || text;
      return res.json({
        success: true,
        text: rewrittenText,
        charCount: rewrittenText.length,
        wordCount: rewrittenText.trim().split(/\s+/).filter(Boolean).length
      });
    }

    // Heuristic modification fallback
    let revised = text;
    if (action === 'shorter') {
      revised = text.split('\n')[0].slice(0, 90) + '...';
    } else if (action === 'funnier') {
      revised = text + ' (Also, please don’t ask how long this took to film 🙃)';
    } else if (action === 'professional') {
      revised = `Refined focus on execution: ${text.replace(/[🙃💀🤡✨🚀]/g, '')}`;
    }

    return res.json({
      success: true,
      text: revised,
      charCount: revised.length,
      wordCount: revised.trim().split(/\s+/).filter(Boolean).length
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Vite Middleware for SPA Development & Static serving for production
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Caption Generator server active on http://0.0.0.0:${PORT}`);
  });
}

start();
