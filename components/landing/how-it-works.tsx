import { FileText, Github, MessageCircle } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: FileText,
    title: "Connect your work.",
    body: "Notion. GitHub. Linear. Whatever you already use. Devi reads them in the background — no copy-paste, no prompting.",
  },
  {
    n: "02",
    icon: MessageCircle,
    title: "She listens. She remembers.",
    body: "A daily voice check-in. One thing, max. Sometimes it's a question, sometimes it's 'hey, you shipped three things, take the night off.'",
  },
  {
    n: "03",
    icon: Github,
    title: "She catches what you'd miss.",
    body: "Pricing page says 'free' but Stripe went live. Roadmap untouched for 11 days. Three PRs unblock the same thing. You name it — she surfaces it.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            How it works
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-5xl text-balance">
            Three connections. One co-founder that gets it.
          </h2>
          <p className="mt-5 text-pretty text-lg text-ink/60">
            No prompts. No context windows to manage. Just an AI that
            actually lives in your stack.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="group relative overflow-hidden rounded-xl border border-cosmic/8 bg-card p-7 transition-all hover:border-cosmic/20 hover:shadow-[0_20px_60px_-30px_rgba(46,27,78,0.3)]"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-gold-600">
                {s.n}
              </div>
              <div className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cosmic/5 text-cosmic">
                <s.icon className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <h3 className="mt-5 font-serif text-2xl leading-snug text-ink">
                {s.title}
              </h3>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink/65">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
