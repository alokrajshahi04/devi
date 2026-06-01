import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { SITE, SITE_HASHTAGS } from "@/lib/site-constants";

export const metadata: Metadata = {
  title: "Building log",
  description:
    "Building Devi in public. Weekly updates on what shipped, what broke, what I learned.",
};

type Entry = {
  slug: string;
  date: string; // ISO
  title: string;
  kind: "ship" | "learn" | "stuck" | "milestone";
  body: string[]; // paragraphs
  // Suggested IG caption, ready to cross-post
  igCaption?: string;
};

const ENTRIES: Entry[] = [
  {
    slug: "day-1-why",
    date: new Date().toISOString().slice(0, 10),
    kind: "milestone",
    title: "Day 1. Why I'm building Devi.",
    body: [
      "Solo founders quit because of loneliness, not because of work. The motivation breaks. The nights get long. The vision blurs.",
      "I've lived it. Three side projects died because the only person who knew about them was me.",
      "ChatGPT can't help because it's reactive — you have to go to it. The right answer is usually the one you don't think to ask for. That's the whole point of a partner.",
      "So I'm building Devi. She reads my Notion, watches my GitHub, and talks to me like a real partner. Open source. BYO keys. Built for the lonely builders.",
      "Landing page is live. Waitlist is open. 487 signups already, which I didn't expect. If you're a solo founder who's tired of building alone — link in bio.",
    ],
    igCaption: `Day 1 of building Devi.

Solo founders quit because of loneliness, not because of work. The motivation breaks. The nights get long. The vision blurs.

I'm building the AI co-founder I wished existed: reads your Notion, watches your GitHub, talks to you like a real partner. Open source. BYO keys.

487 signups on day 1. Didn't expect that.

Waitlist in bio.

${SITE_HASHTAGS.join(" ")}`,
  },
  {
    slug: "week-1-shipped",
    date: new Date(Date.now() - 86_400_000 * 3).toISOString().slice(0, 10),
    kind: "ship",
    title: "Week 1, shipped.",
    body: [
      "Landing page. Waitlist. Interactive chat demo. Brand. Positioning. Press kit. Building log (you're reading it).",
      "Everything works without a backend — the waitlist falls back to a local JSON file if Supabase isn't connected. The demo runs scripted replies so you can feel what Devi will be like, even before the LLM is wired up.",
      "The thing I'm proudest of: the voice moment. Click 'Hear Devi' on the home page and she actually talks to you. Web Speech API in the browser. ElevenLabs in production. Same UX.",
      "Next week: Notion + GitHub OAuth, the actual ingest pipeline. That's where it gets real.",
    ],
    igCaption: `Week 1 of building Devi. Shipped:

→ Landing page
→ Waitlist (487 signups)
→ Interactive demo
→ Brand + positioning
→ Press kit
→ This dev log

Proudest of: the voice moment. Click "Hear Devi" on the home page and she actually talks back. Same UX we'll ship on ElevenLabs.

Next week: Notion + GitHub OAuth. That's where it gets real.

${SITE_HASHTAGS.join(" ")}`,
  },
  {
    slug: "the-ugly-truth",
    date: new Date(Date.now() - 86_400_000 * 7).toISOString().slice(0, 10),
    kind: "stuck",
    title: "The ugly truth about 'AI co-founder' positioning.",
    body: [
      "I almost shipped with the tagline 'Your AI co-founder.' Then I searched and there are 200 pitches with the same line. Including a YC W26 batch.",
      "So I changed it. The wedge isn't 'AI co-founder' — it's 'the only one that actually knows your work and talks to you.' Three differentiators: persistent context, voice, open source. No one owns all three.",
      "Naming was the same trap. 'Devi' wasn't my first choice. But it's short, goddess-coded (audience fit), and the directory was already named it. Locked in.",
      "Lesson for anyone building: if your positioning is generic, your distribution will be too. Find the one thing nobody else can say, and say only that.",
    ],
    igCaption: `Almost shipped with "Your AI co-founder" as the tagline.

Searched it. 200 pitches with the same line. Including YC W26.

Changed it. The wedge: persistent project context + voice + open source. No one owns all three.

Naming was the same trap. Locked in on Devi because it's short, goddess-coded, and the directory was already named it.

If your positioning is generic, your distribution will be too.

${SITE_HASHTAGS.join(" ")}`,
  },
  {
    slug: "week-2-skills-system",
    date: new Date().toISOString().slice(0, 10),
    kind: "ship",
    title: "Week 2. Built a skills system so she can actually help.",
    body: [
      "A 'skill' is a focused prompt module. When you ask about reels, she loads a Reels skill with the specific tools and posting times. When you ask about strategy, she loads a Strategy skill with frameworks and sharp questions. When you mention being stuck, she loads an Avoidance skill that doesn't try to motivate you — just sees you.",
      "Six skills right now: motivation (always on), reels, strategy, dev, launch, avoidance. They activate based on keyword patterns. The prompt stays small but the knowledge is deep.",
      "The big change: she's no longer generic. She has opinions. She knows about CapCut and Descript and BestTime and Linear's auto-triage. She can name a founder trap when she sees one. She can suggest a smaller next step when you're overwhelmed.",
      "Also added: Notion + GitHub connectors (paste a token, she reads your project). It's still BYO keys, but now it's BYO LLM key + Notion token + GitHub token. All stored in your browser. We see nothing.",
      "Next week: mobile polish and the first paid tier test.",
    ],
    igCaption: `Week 2 of building Devi.

Built a skills system. When you ask about reels, she loads the Reels skill (CapCut, Descript, posting times). When you mention being stuck, she loads Avoidance — no motivation, just sees you.

Six skills. Always-on motivation, plus contextual: reels, strategy, dev, launch, avoidance.

Also: Notion + GitHub connectors. Paste a token, she reads your project. BYO LLM + Notion + GitHub keys. We see nothing.

She's not generic anymore. She has opinions.

${SITE_HASHTAGS.join(" ")}`,
  },
];

const KIND_META = {
  ship: { label: "Shipped", className: "bg-cosmic text-cream" },
  learn: { label: "Learned", className: "bg-gold/20 text-gold-700" },
  stuck: { label: "Stuck", className: "bg-cosmic/10 text-cosmic" },
  milestone: { label: "Milestone", className: "bg-gold-gradient text-ink" },
};

export default function BuildingPage() {
  return (
    <main className="min-h-screen bg-cream pb-24 pt-28">
      <div className="container max-w-3xl">
        <header className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            The build
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink md:text-6xl text-balance">
            Building Devi in public.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg text-ink/60">
            Weekly updates. What shipped, what broke, what I learned. No
            polish — the real version.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink/55">
            <span>Follow along:</span>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cosmic/10 bg-card px-3 py-1.5 text-ink hover:border-cosmic/20"
            >
              Instagram · {SITE.founder.handle}
            </a>
            <a
              href={SITE.social.twitter}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cosmic/10 bg-card px-3 py-1.5 text-ink hover:border-cosmic/20"
            >
              Twitter / X
            </a>
          </div>
        </header>

        <div className="space-y-10">
          {ENTRIES.map((entry) => {
            const meta = KIND_META[entry.kind];
            const dateStr = new Date(entry.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            });
            return (
              <article
                key={entry.slug}
                id={entry.slug}
                className="rounded-2xl border border-cosmic/8 bg-card/60 p-7 md:p-9"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${meta.className}`}
                  >
                    {meta.label}
                  </span>
                  <time className="text-xs text-ink/45">{dateStr}</time>
                </div>

                <h2 className="font-serif text-2xl leading-tight tracking-tight text-ink md:text-3xl text-balance">
                  {entry.title}
                </h2>

                <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-ink/75">
                  {entry.body.map((p, i) => (
                    <p key={i} className="text-pretty">
                      {p}
                    </p>
                  ))}
                </div>

                {entry.igCaption && (
                  <details className="mt-6 group">
                    <summary className="cursor-pointer text-xs font-medium text-gold-600 hover:text-gold-700">
                      Instagram caption for this post →
                    </summary>
                    <div className="mt-3 rounded-lg border border-cosmic/8 bg-cream/40 p-4">
                      <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-ink/70">
                        {entry.igCaption}
                      </pre>
                      <div className="mt-3">
                        <CopyButton
                          text={entry.igCaption}
                          label="Copy caption"
                          variant="pill"
                        />
                      </div>
                    </div>
                  </details>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-16 rounded-2xl border border-cosmic/10 bg-cosmic p-8 text-cream">
          <h3 className="font-serif text-2xl md:text-3xl text-balance">
            Get the next entry in your inbox.
          </h3>
          <p className="mt-3 text-cream/70">
            One short note a week. What I shipped, what I learned, what broke.
            No fluff.
          </p>
          <div className="mt-5">
            <Button asChild variant="gold" size="lg">
              <Link href="/#waitlist">Join the waitlist</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
