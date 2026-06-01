import { KeyRound, Code2, GitBranch, Mic } from "lucide-react";

const POINTS = [
  {
    icon: KeyRound,
    title: "Bring your own keys.",
    body: "Plug in OpenRouter and ElevenLabs. We never see your data. Your tokens, your cost, your control.",
  },
  {
    icon: Code2,
    title: "Open source. Forever.",
    body: "Every line on GitHub. Fork it. Modify it. Run it on your laptop. No vendor lock, no surprise pricing.",
  },
  {
    icon: GitBranch,
    title: "Model routing built in.",
    body: "Daily check-ins use a cheap open-source model. Real strategy talks escalate to Claude or GPT-4. You pick the policy.",
  },
  {
    icon: Mic,
    title: "Your voice, her words.",
    body: "Clone any voice with ElevenLabs. Make Devi sound like a mentor, a friend, or someone who knows you.",
  },
];

export function OpenSource() {
  return (
    <section
      id="open-source"
      className="border-y border-cosmic/5 bg-cream/40 py-24 md:py-32"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Open source
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-5xl text-balance">
            Your co-founder. Your keys. Your machine.
          </h2>
          <p className="mt-5 text-pretty text-lg text-ink/60">
            We&apos;re building the AI co-founder we wished existed — one
            that respects that your work is yours.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {POINTS.map((p, i) => (
            <div
              key={i}
              className="group flex gap-5 rounded-xl border border-cosmic/8 bg-card/70 p-7 backdrop-blur transition-all hover:border-cosmic/20"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-cosmic/5 text-cosmic transition-colors group-hover:bg-cosmic group-hover:text-cream">
                <p.icon className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-ink">{p.title}</h3>
                <p className="mt-2 text-pretty text-[15px] leading-relaxed text-ink/65">
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
