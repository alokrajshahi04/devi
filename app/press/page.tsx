import type { Metadata } from "next";
import { Instagram } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press kit",
  description:
    "Everything you need to write about Devi: bio, copy, brand assets, and ready-to-post Instagram captions.",
};

const ONE_LINER =
  "Devi is the first AI co-founder that actually knows your work — she reads your Notion, watches your GitHub, and talks to you like a real partner. Open source.";

const PARAGRAPH = `Devi is an open-source AI co-founder built for solo founders. She lives in your project context (Notion, GitHub, Linear), sends a daily voice check-in, and surfaces the things you'd miss working alone — from pricing pages you keep avoiding, to PRs unblocking the same funnel, to journal entries you haven't written in 21 days. Bring your own LLM and ElevenLabs keys. We never see your data. Founded by ${SITE.founder.name}, who got tired of building alone.`;

const QUOTES = [
  "The first AI co-founder that actually knows your work.",
  "Reads your Notion. Watches your GitHub. Talks to you like a real partner.",
  "Building alone is the hardest part of building. Devi fixes that.",
  "Open source. BYO keys. Your co-founder, your machine.",
  "The right answer is usually the one you don't think to ask for. That's the whole point of a partner.",
];

// 5 ready-to-post Instagram captions. Mix of formats. Cross-post from /building.
const CAPTIONS = [
  {
    title: "The hook (problem-first)",
    body: `Building alone is the hardest part of building.

Not the code. Not the customers. The 11pm quiet when there's no one to think out loud with.

So I built Devi — an AI co-founder that reads your Notion, watches your GitHub, and talks to you like a real partner.

Open source. BYO keys. Free.

Link in bio.

${SITE.hashtags.join(" ")}`,
  },
  {
    title: "The demo (show, don't tell)",
    body: `POV: you ship 3 things this week but your Q2 roadmap hasn't been touched in 11 days.

Devi (the AI co-founder I'm building) noticed. Opened with: "want to spend 10 min updating it, or should we cut what's not happening?"

That's it. That's the whole product.

${SITE.hashtags.join(" ")}`,
  },
  {
    title: "The contrarian (build philosophy)",
    body: `Hot take: the AI co-founder category is full of products that are basically ChatGPT with a better UI.

The wedge isn't the model. It's the context.

Devi reads your Notion. Watches your GitHub. Remembers what you shipped. References your last journal entry.

The right answer is the one you don't think to ask for.

${SITE.hashtags.join(" ")}`,
  },
  {
    title: "The build-in-public (vulnerability)",
    body: `Week 1 of building Devi.

Shipped: landing page, waitlist, interactive demo, brand, positioning.

Stuck on: making the voice playback work in Safari. Web Speech API is rough.

487 founders on the waitlist already. Didn't expect that. Building fast.

${SITE.hashtags.join(" ")}`,
  },
  {
    title: "The close (CTA)",
    body: `If you've ever been 11 weeks into a side project and the only person who knows about it is you —

Devi is for you.

Daily voice check-in. Reads your work. Catches what you'd miss.

Waitlist is open. Link in bio.

${SITE.hashtags.join(" ")}`,
  },
];

const ASSETS = [
  {
    name: "Wordmark (SVG)",
    file: "devi-wordmark.svg",
    use: "Primary logo. Use on light and dark backgrounds.",
  },
  {
    name: "Devi orb (PNG, 1024×1024)",
    file: "devi-orb-1024.png",
    use: "Hero image, social posts, app icon.",
  },
  {
    name: "OG share card (PNG, 1200×630)",
    file: "devi-og-1200x630.png",
    use: "Twitter / LinkedIn / iMessage previews.",
  },
  {
    name: "Color tokens (JSON)",
    file: "devi-colors.json",
    use: "Cosmic, gold, ink, cream — for any visual work.",
  },
];

export default function PressPage() {
  return (
    <main className="min-h-screen bg-cream pb-24 pt-28">
      <div className="container max-w-4xl">
        <header className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Press kit
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink md:text-6xl text-balance">
            Everything you need to write about Devi.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg text-ink/60">
            Bio, copy, quotes, ready-to-post Instagram captions, and brand
            assets. Drop them in.
          </p>
        </header>

        <Section title="One-liner">
          <Copyable>{ONE_LINER}</Copyable>
        </Section>

        <Section title="Paragraph">
          <Copyable>{PARAGRAPH}</Copyable>
        </Section>

        <Section title="Quotes you can use">
          <ul className="space-y-3">
            {QUOTES.map((q) => (
              <li
                key={q}
                className="rounded-lg border border-cosmic/8 bg-card/60 p-4 font-serif text-lg text-ink"
              >
                &ldquo;{q}&rdquo;
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Ready-to-post Instagram captions">
          <div className="space-y-4">
            {CAPTIONS.map((c) => (
              <div
                key={c.title}
                className="rounded-xl border border-cosmic/8 bg-card/60 p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {c.title}
                  </p>
                  <CopyText text={c.body} />
                </div>
                <pre className="whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-ink/75">
                  {c.body}
                </pre>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Founder bio">
          <Copyable>{SITE.founder.bio}</Copyable>
          <p className="mt-3 text-xs text-ink/40">
            Edit your bio in <code className="rounded bg-cosmic/5 px-1.5 py-0.5">lib/site.ts</code>.
          </p>
        </Section>

        <Section title="Brand assets">
          <ul className="grid gap-3 sm:grid-cols-2">
            {ASSETS.map((a) => (
              <li
                key={a.file}
                className="rounded-xl border border-cosmic/8 bg-card/60 p-4"
              >
                <p className="font-serif text-lg text-ink">{a.name}</p>
                <p className="mt-1 text-[11px] text-ink/45">
                  <code className="rounded bg-cosmic/5 px-1.5 py-0.5">
                    {a.file}
                  </code>
                </p>
                <p className="mt-2 text-sm text-ink/65">{a.use}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ink/40">
            Asset files will live in <code className="rounded bg-cosmic/5 px-1.5 py-0.5">/public/press/</code>{" "}
            once the brand export is finalized. For now, generate them from
            the live site.
          </p>
        </Section>

        <Section title="Press contact">
          <p className="text-ink/70">
            For features, partnerships, or anything else:{" "}
            <a
              href="mailto:hi@devi.ai"
              className="text-cosmic underline-offset-4 hover:underline"
            >
              hi@devi.ai
            </a>
          </p>
        </Section>

        <div className="mt-16 rounded-2xl border border-cosmic/10 bg-cosmic p-8 text-cream">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            Posting about Devi?
          </p>
          <h3 className="mt-3 font-serif text-2xl md:text-3xl text-balance">
            Tag <span className="text-gold-400">{SITE.founder.handle}</span>.
            We&apos;ll share the best ones.
          </h3>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild variant="gold" size="lg">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="h-4 w-4" />
                Follow on Instagram
              </a>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Copyable({ children }: { children: string }) {
  return (
    <div className="relative rounded-xl border border-cosmic/8 bg-card/60 p-5">
      <CopyText text={children} />
      <p className="text-pretty text-[15px] leading-relaxed text-ink/80">
        {children}
      </p>
    </div>
  );
}

function CopyText({ text }: { text: string }) {
  return <CopyButton text={text} label="Copy" className="absolute right-3 top-3" />;
}
