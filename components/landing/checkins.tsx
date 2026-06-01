"use client";

import { motion } from "framer-motion";
import { Bell, Eye, Lightbulb, PartyPopper, Compass } from "lucide-react";

import { DEMO_CHECKINS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const KIND_META = {
  checkin: { label: "Daily check-in", icon: Bell, color: "text-cosmic" },
  catch: { label: "Caught this", icon: Eye, color: "text-gold-600" },
  nudge: { label: "Gentle nudge", icon: Compass, color: "text-cosmic" },
  idea: { label: "Idea", icon: Lightbulb, color: "text-gold-600" },
  celebrate: { label: "Worth celebrating", icon: PartyPopper, color: "text-cosmic" },
};

export function Checkins() {
  return (
    <section
      id="checkins"
      className="relative overflow-hidden border-y border-cosmic/5 bg-cosmic py-24 text-cream md:py-32"
    >
      <div className="absolute inset-0 bg-cosmic-gradient opacity-60" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
            What she actually says
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-cream md:text-5xl text-balance">
            Real check-ins. Not chatbots.
          </h2>
          <p className="mt-5 text-pretty text-lg text-cream/70">
            One observation a day. Sometimes a question. Sometimes a
            &quot;tap on the shoulder.&quot; Never noise.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="relative space-y-6">
            {/* timeline line */}
            <div
              className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-cream/15 to-transparent"
              aria-hidden
            />

            {DEMO_CHECKINS.map((c, i) => {
              const meta = KIND_META[c.kind];
              const Icon = meta.icon;
              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative flex gap-5"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-cream/15 bg-cosmic-800/80 backdrop-blur">
                    <Icon className={cn("h-5 w-5", meta.color)} strokeWidth={1.7} />
                  </div>

                  <div className="flex-1 rounded-2xl border border-cream/10 bg-cosmic-800/40 p-5 backdrop-blur">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-wider text-gold-400">
                        {meta.label}
                      </span>
                      <span className="text-xs text-cream/40">{c.when}</span>
                    </div>

                    <p className="mt-3 font-serif text-xl leading-snug text-cream md:text-2xl text-pretty">
                      &ldquo;{c.message}&rdquo;
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {c.context.map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center rounded-full border border-cream/10 bg-cream/5 px-2.5 py-0.5 text-[11px] text-cream/65"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
