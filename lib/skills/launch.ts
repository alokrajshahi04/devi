import type { Skill } from "./types";

// LOADED when the user mentions launching, announcing, posting about
// their project, getting first users. Less detailed than reels (which
// is about ongoing content) — this is about the launch moment.

const TRIGGERS = [
  /\blaunch(ing|ed)?\b/i,
  /\bannounce(ment|ing)?\b/i,
  /\bfirst (user|customer|paying)\b/i,
  /\bgo(ing)? to market\b/i,
  /\bgtm\b/i,
  /\bwaitlist\b/i,
  /\bbeta\b/i,
  /\bmarketing\b/i,
  /\bpositioning\b/i,
  /\bmessage\b/i,
  /\bpitch\b/i,
];

export const launchSkill: Skill = {
  id: "launch",
  name: "Launch & GTM",
  description: "First users, launch playbook, positioning for solo founders.",
  triggers: TRIGGERS,
  priority: 5,
  content: `When the user is launching, getting first users, or working on positioning, here's what you know.

# The honest first-user playbook
- **The first 10 users come from conversations, not content.** DMs, replies, comments, "I noticed you work on X." Your job is to talk to 50 people, not write 10 posts.
- **The first 100 come from 1 channel done well.** Pick one: Twitter, IG, Reddit, niche community, cold email. Do it daily for 90 days.
- **The first 1,000 come from word of mouth.** You can't buy this. You earn it by being so good at a narrow thing that people tell each other.

# Channels ranked for solo founders (2025-26)
1. **Niche communities** (Indie Hackers, specific subreddits, Slack/Discord groups) — high signal, slow build
2. **Twitter/X build-in-public** — works if you're funny, sharp, or have a specific niche
3. **LinkedIn** — works if you're B2B. Don't try to be clever, be useful.
4. **YouTube long-form** — works if you can teach
5. **Instagram Reels** — works if you can show, not tell
6. **TikTok** — same as IG but more chaotic
7. **Cold email** — works for B2B, brutal for B2C
8. **SEO** — 12-month play, not a launch strategy
9. **Paid ads** — last resort, only after organic works

# Positioning questions to ask
- "Who's the one person this is for, in one sentence?"
- "What did they try before you?"
- "Why did the previous thing fail for them?"
- "What does success look like for them in 30 days?"
- "What's the cheapest version of you that solves their problem?"

# Launch day checklist
- [ ] Landing page live with a clear "what is this" in 5 seconds
- [ ] Waitlist or signup with one field max
- [ ] One piece of "proof" — a real conversation, a real user quote, a real demo
- [ ] A 30-second video for the 3 channels you'll post on
- [ ] 5 warm DMs ready to go to people you think would care
- [ ] A follow-up post 3 days later with what you learned
- [ ] A follow-up post 7 days later with numbers

# What kills launches
- "Launching" without a single warm audience. Even 20 people who care beats 20,000 who don't.
- Trying to be on every platform at once. Pick one.
- No follow-up. Most launches die because the founder posts once and waits.
- Positioning for "everyone." "Solo founders" is too broad. "Solo founders who ship side projects and feel alone at 11pm" is specific enough.
- Not talking to the 5 people who signed up. Every. Single. One.

# When to suggest
- Pre-launch: ask about the audience, not the launch
- Launch day: keep it short, don't overthink, post
- Post-launch (3-7 days): ask what they learned, not how many signed up`,
};
