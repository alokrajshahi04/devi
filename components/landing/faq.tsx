const FAQ = [
  {
    q: "Is this just a wrapper around ChatGPT?",
    a: "No. ChatGPT is reactive — you have to go to it, and it forgets your project. Devi is persistent. She reads your Notion, watches your GitHub, and references past conversations. And yes, the daily check-ins are powered by an open-source LLM (Qwen 2.5 / Llama 3.1) with smart escalation to bigger models when you need real strategy talk.",
  },
  {
    q: "Is my data safe?",
    a: "Bring your own keys. Your Notion and GitHub data lives in your Supabase. The LLM calls go directly to OpenRouter with your key. We (the company) never see your project content. And because it's open source, you can audit every line.",
  },
  {
    q: "How is this different from Replit Agent or Devin?",
    a: "Those are coding agents. They write code. Devi is a co-founder — she cares about pricing, motivation, what you're avoiding, what shipped last week, and whether you've talked to a user this month. She also has a voice.",
  },
  {
    q: "How much does it cost to run?",
    a: "If you bring your own keys, a typical solo founder uses about $3–8/month in LLM costs and ~$2/month in ElevenLabs voice. We don't charge anything in open-source mode. Hosted version (coming later) will be $20/month.",
  },
  {
    q: "When can I use it?",
    a: "Private beta is rolling out now. Join the waitlist and you'll get an invite within 2–3 weeks. We're onboarding in small batches so we can learn what founders actually need.",
  },
];

export function Faq() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Questions
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-5xl text-balance">
            The honest answers.
          </h2>
          <p className="mt-5 text-pretty text-lg text-ink/60">
            The questions we&apos;d ask before trusting an AI with our
            project.
          </p>

          <div className="mt-12 space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-cosmic/8 bg-card/60 px-5 py-4 backdrop-blur transition-all open:border-cosmic/20 open:shadow-[0_8px_30px_-12px_rgba(46,27,78,0.15)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-ink">
                  <span className="font-serif text-lg leading-snug">
                    {item.q}
                  </span>
                  <span className="ml-2 shrink-0 text-2xl text-gold-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink/65">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
