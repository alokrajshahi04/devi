"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DeviOrb } from "@/components/devi/devi-orb";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 bg-cosmic-gradient" aria-hidden />
      <div className="absolute inset-0 grid-noise opacity-50" aria-hidden />

      <div className="container relative">
        <div className="grid items-center gap-14 md:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cosmic/10 bg-cream/70 px-3 py-1 text-xs text-ink/70 backdrop-blur">
              <Sparkles className="h-3 w-3 text-gold-500" />
              <span>Open source · BYO keys · Built for solo founders</span>
            </div>

            <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.02] tracking-tight text-ink md:text-[4rem] lg:text-[4.5rem] text-balance">
              The AI co-founder
              <br />
              that actually{" "}
              <span className="relative inline-block">
                <span className="relative z-10">knows your work.</span>
                <span
                  className="absolute inset-x-0 bottom-1 h-3 bg-gold/30 md:h-4"
                  aria-hidden
                />
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg text-ink/65 text-pretty">
              Devi reads your Notion, watches your GitHub, and talks to you
              like a real partner. The first co-founder that doesn&apos;t need
              a calendar invite.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="xl" variant="default">
                <Link href="/#waitlist">
                  Join the waitlist
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link href="/demo">Try the demo</Link>
              </Button>
            </div>

            <p className="mt-5 text-xs text-ink/45">
              487 solo founders in line · launching in private beta this month
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">
              <DeviOrb size={340} intensity="active" />
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-cosmic/10 bg-cream/90 px-3.5 py-1.5 text-xs text-ink/70 shadow-lg backdrop-blur"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-75" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  listening to your project
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
