"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowRight } from "lucide-react";

import { SITE } from "@/lib/site";

export function FollowStrip() {
  return (
    <section className="border-y border-cosmic/5 bg-cream/60">
      <div className="container py-5">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-6"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-gold" />
            </span>
            <p className="text-sm text-ink/70">
              <span className="font-medium text-ink">Building in public</span>{" "}
              — every week, on Instagram.
            </p>
          </div>
          <a
            href={SITE.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-cosmic/15 bg-card px-4 py-1.5 text-sm font-medium text-ink transition-all hover:border-cosmic/30 hover:shadow-sm"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>Follow {SITE.founder.handle}</span>
            <ArrowRight className="h-3.5 w-3.5 text-ink/40 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
