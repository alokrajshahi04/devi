import Link from "next/link";
import { ArrowRight, KeyRound, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PlaygroundCta() {
  return (
    <section className="border-y border-cosmic/5 bg-cream/40 py-20 md:py-24">
      <div className="container">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
              Playground
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-4xl text-balance">
              The demo is scripted. This one&apos;s real.
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-lg text-ink/65">
              Connect your Notion + GitHub (BYO tokens, stored in your
              browser only). Add your OpenRouter key. Talk to a real Devi
              powered by a real LLM. She reads your project, remembers
              what you said last week, and is honest about what
              you&apos;re avoiding.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" variant="default">
                <Link href="/playground">
                  Open the playground
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <span className="text-sm text-ink/50">
                No signup. No data sent to us.
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-cosmic/10 bg-card p-6 shadow-[0_24px_60px_-30px_rgba(46,27,78,0.25)]">
            <div className="mb-4 flex items-center gap-2 border-b border-cosmic/5 pb-3">
              <KeyRound className="h-3.5 w-3.5 text-gold-600" />
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                How it works
              </span>
            </div>
            <ol className="space-y-3 text-sm text-ink/75">
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-gold-600">01</span>
                <span>
                  Connect Notion + GitHub with your own tokens. Or skip
                  this and just paste context.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-gold-600">02</span>
                <span>
                  Add your{" "}
                  <a
                    href="https://openrouter.ai"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cosmic underline-offset-4 hover:underline"
                  >
                    OpenRouter
                  </a>{" "}
                  key. One key, every model.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[11px] text-gold-600">03</span>
                <span>
                  Ask anything. Daily check-ins use a cheap OSS model. Hit
                  &ldquo;Deep think&rdquo; for strategy — Devi auto-escalates to
                  Claude.
                </span>
              </li>
            </ol>
            <div className="mt-5 flex items-center gap-2 rounded-lg border border-cosmic/8 bg-cream/30 px-3 py-2 text-[11.5px] text-ink/60">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              <span>
                Your key is stored in your browser only. We can&apos;t see
                your context, your messages, or your key.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
