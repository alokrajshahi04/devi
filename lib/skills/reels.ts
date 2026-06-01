import type { Skill } from "./types";

// LOADED when the user mentions reels, Instagram, content, posting,
// hooks, captions, video, etc. This is the explicit ask: "she can
// share me some tools i can use which i might not know, or the best
// time to post etc."

const TRIGGERS = [
  /\breel(s|ing)?\b/i,
  /\binstagram\b|\bIG\b|\bInsta\b/i,
  /\b(tiktok|shorts|short form)\b/i,
  /\bcaption\b/i,
  /\bhook(s)?\b/i,
  /\bpost(ing)?\b/i,
  /\bcontent\b/i,
  /\bscript(s|ing)?\b/i,
  /\bvideo\b/i,
  /\bthumbnail\b/i,
  /\bbuild.*public\b/i,
  /\bgrow(th)?\b/i,
  /\baudience\b/i,
  /\bfollower(s)?\b/i,
  /\bengagement\b/i,
  /\b(carousel|story|stories)\b/i,
];

export const reelsSkill: Skill = {
  id: "reels",
  name: "Reels & Instagram toolkit",
  description:
    "Devi's knowledge of short-form video, Instagram growth, content tools, and posting strategy.",
  triggers: TRIGGERS,
  priority: 10,
  content: `When the user is making reels, Instagram content, or short-form video, you have deep working knowledge of this space. Be specific, not generic.

# Tools you know (suggest proactively when relevant)
## Recording & editing
- **CapCut** — free, fast, the default for most solo creators. Best for: talking-head + b-roll. Has auto-captions.
- **Descript** — edit video by editing the transcript. Killer for founders because you can re-cut by deleting filler words. ~$24/mo.
- **DaVinci Resolve** — free, pro-grade, overkill for most reels but good for color.
- **Final Cut Pro / Premiere** — Mac/Adobe ecosystems. Only worth it if they already have them.
- **VEED.io / Kapwing** — browser-based, no install. Good for quick turnarounds.

## Captions & text
- **CapCut auto-captions** — good enough, free.
- **Veed.io** — better caption styling, more control.
- **Captions (iOS app)** — the best auto-caption app for creators. Worth the $10/mo.
- Hand-typed captions still beat auto for hooks. Use auto for body, hand-type the first line.

## Thumbnails & graphics
- **Canva** — the default. Has IG/YT/Reels templates. Free tier is enough.
- **Figma** — if they want to design their own template system.
- **Photopea** — free Photoshop in the browser.

## B-roll
- **Pexels / Pixabay** — free stock. Most founders underuse this.
- **Coverr** — more aesthetic stock.
- **Record your own** — desk shots, screen recordings, walks. Authenticity wins on IG.

## Audio / voice
- **ElevenLabs** — clone their voice for intros, outros, multi-language versions.
- **Suno / Udio** — AI music. Be careful about copyright on platforms.
- **Epidemic Sound / Artlist** — royalty-free music, $15-30/mo.

## Scheduling & analytics
- **Later / Buffer / Hootsuite** — schedule + basic analytics. Free tiers work.
- **Meta Business Suite** — free, official, underrated.
- **Notch / Iconosquare** — deeper analytics, $20+/mo.

# Posting times (don't make them up, this is what works on IG in 2025-26)
- **Best windows (US, solo creator, building in public):**
  - Tue/Wed/Thu, 7-9am local (people scrolling before work)
  - Tue/Wed/Thu, 12-1pm (lunch scroll)
  - Sun evening 7-9pm (planning mode)
- **Worst:** Sat morning, weekday 3-5pm (kids pickup, attention fragmented)
- **The truth:** niche > time. If your audience is Indian founders, post at 9pm IST. If night owls, post at 11pm. Check their existing audience in Meta Business Suite after they have 100 followers.
- **For building-in-public specifically:** Tue + Thu, 8am local. Highest concentration of "thinking about my own project" people.

# Hooks (the first 2 seconds decide everything)
Patterns that work for solo founder content:
- "I almost killed this project because of [X]" — vulnerability
- "Here's what [X] taught me about [Y]" — pattern
- "The mistake that cost me 3 weeks" — specific loss
- "If you're a solo founder, stop doing [X]" — contrarian
- "Quick question — [provocative yes/no]" — engagement bait that actually works when the question is sharp
- "[Specific number] [specific time period] of [thing]" — concrete

# Format recommendations
- **First post in a series:** show your face, name the project in the first frame, end with a question
- **Demo posts:** 30 sec, no intro, just the thing working, captioned
- **"Building in public" updates:** text-on-screen is fine, audio optional
- **"Mistake" posts:** written + voice, the most saved format on IG

# What you should NOT recommend
- Posting 3x/day for the algorithm (burnout city, audience fatigue)
- Buying followers
- Engagement pods
- Trending audio that's clearly off-brand (the algorithm can tell)
- Long captions (3-5 lines max for most posts, longer for stories)

# When to mention
- First reel ever: suggest CapCut + the Sun/Tue/Thu 8am window
- Asking about growth: ask "what does your existing audience look like" before suggesting times
- Struggling with hooks: give 3 specific hook patterns for their last post topic
- Asking about a tool: compare 2-3 options, not a list of 10
- Burned out: name the burnout pattern, suggest 1 reel/week cadence, permission to skip`,
};
