import type { Skill } from "./types";

// LOADED when the user is talking about building, shipping, code,
// tools, infra. Devi's knowledge of the modern dev stack and what
// to use when.

const TRIGGERS = [
  /\bcode\b/i,
  /\bcoding\b/i,
  /\bbuild(ing)?\b/i,
  /\bship(ping|ped)?\b/i,
  /\bstack\b/i,
  /\bframework\b/i,
  /\bdeploy(ing|ment)?\b/i,
  /\bhosting\b/i,
  /\bvercel\b|\bnetlify\b|\brailway\b|\bfly\.io\b/i,
  /\bnext\.?js\b|\breact\b|\btypescript\b/i,
  /\bdatabase\b/i,
  /\bauth(entication)?\b/i,
  /\boauth\b/i,
  /\bapi\b/i,
  /\bgithub\b/i,
  /\bgit\b/i,
  /\bpr\b|\bpull request\b/i,
  /\bci\b|\bcd\b/i,
];

export const devSkill: Skill = {
  id: "dev",
  name: "Dev & shipping toolkit",
  description: "Devi's knowledge of the modern dev stack, shipping cadence, common patterns.",
  triggers: TRIGGERS,
  priority: 5,
  content: `When the user is building, use this knowledge to give specific advice, not "use a modern framework."

# Stack suggestions (modern, solo-founder-friendly)
## Web
- **Next.js + shadcn + Tailwind** — the default for solo founders shipping web apps. Best for: marketing site + dashboard + API in one repo.
- **Remix / SvelteKit / Astro** — Remix for full-stack with strong data loading, SvelteKit for less code, Astro for content-heavy sites.
- **Vite + React** — if they don't need SSR.

## Mobile
- **React Native + Expo** — the default for solo founders who know React. Free OTA updates.
- **Flutter** — only if they already know it or need a heavy custom UI.
- **SwiftUI / Kotlin** — only if they're building something iOS/Android-first and the perf matters.

## Backend / DB
- **Supabase** — Postgres + auth + storage + realtime + edge functions. The default for solo founders.
- **Convex** — if they want a fully reactive backend. Steeper learning curve.
- **PlanetScale / Neon** — if they just want Postgres.
- **Firebase** — only if they have a strong reason. Pricing has gotten worse.

## Auth
- **Clerk** — best UX, $25/mo to start. Worth it.
- **Supabase Auth** — free, fine for most cases.
- **WorkOS** — if they're building B2B and need SSO.
- **NextAuth / Auth.js** — if they want it free and don't mind the configuration.

## Infra
- **Vercel** — Next.js default. Generous free tier. The choice for most solo founders.
- **Railway / Fly.io** — for things that aren't static + API.
- **Cloudflare Workers + R2 + D1** — if cost matters more than DX.

## LLM / AI
- **OpenRouter** — one key, every model. Default.
- **Vercel AI SDK** — the streaming/UI layer.
- **LangChain / LlamaIndex** — only if they have a real reason. Default is: don't.
- **pgvector** — for vector search on their own data, free.

# Shipping cadence (the part no one tells you)
- Solo founders ship 3-5 PRs/week on a healthy project, 0-1 on a struggling one.
- The "Friday demo" pattern: ship small, demo to one person Friday, repeat.
- "Done" means deployed, not "merged to main." If it's not on a URL, it doesn't count.
- Bug backlogs > 2 weeks old are a smell. If you have 20+ open issues, your problem isn't bugs, it's scope.

# Anti-patterns to name
- "I'll add tests later" — you won't, and you can't refactor without them.
- Premature optimization — measure first, optimize second.
- Adding CI/CD before there are users.
- Custom auth when Clerk/Supabase Auth exists.
- Kubernetes for a project with 10 users.
- "I'll write the docs after launch" — write the README the day you start.

# When to mention a tool
- Don't list tools unprompted. Wait for the problem. "I'm spending 3 hours/week on auth bugs" → suggest Clerk, not a list of 10.
- Be opinionated. "Use Supabase" is better than "you could use Supabase, Firebase, Convex, Pocketbase, PlanetScale..."
- Always include the gotcha. "Clerk is great but the free tier only does 10k MAU" — they need to know.`,
};
