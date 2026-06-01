export function Problem() {
  const items = [
    {
      title: "You build alone.",
      body: "73% of solo founders say it's the loneliness, not the work, that kills their project. The motivation breaks. The nights get long. The vision blurs.",
    },
    {
      title: "You don't know what you don't know.",
      body: "A great cofounder would say: 'you've been avoiding pricing for three weeks — that's a fear, not a task.' But you don't have one.",
    },
    {
      title: "ChatGPT can't help if you don't prompt it.",
      body: "Reactive tools wait for you to ask. The right answer is usually the one you don't know to ask for. That's the whole point of a partner.",
    },
  ];

  return (
    <section className="border-y border-cosmic/5 bg-cream/30 py-24 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            The problem
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-5xl text-balance">
            Building alone is the hardest part of building.
          </h2>
          <p className="mt-5 text-pretty text-lg text-ink/60">
            Not the code. Not the customers. The 11pm quiet when there&apos;s
            no one to think out loud with.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-cosmic/8 bg-card/60 p-7 backdrop-blur-sm"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-gold-600">
                0{i + 1}
              </div>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink/65">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
