import Link from "next/link";
import { Instagram, Github, Twitter, Linkedin } from "lucide-react";

import { DeviMark } from "@/components/brand/devi-mark";
import { SITE } from "@/lib/site";

const SOCIALS = [
  { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
  { icon: Twitter, href: SITE.social.twitter, label: "Twitter" },
  { icon: Github, href: SITE.social.github, label: "GitHub" },
  { icon: Linkedin, href: SITE.social.linkedin, label: "LinkedIn" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-cosmic/5 bg-cream/40">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <DeviMark size={26} />
            <p className="mt-4 max-w-xs text-sm text-ink/60">
              {SITE.description}
            </p>
            <div className="mt-6 flex items-center gap-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink/50 transition-colors hover:bg-cosmic/5 hover:text-ink"
                  aria-label={s.label}
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Product
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/70">
              <li>
                <Link href="/#how" className="hover:text-ink">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/#checkins" className="hover:text-ink">
                  What she says
                </Link>
              </li>
              <li>
                <Link href="/demo" className="hover:text-ink">
                  Try the demo
                </Link>
              </li>
              <li>
                <Link href="/playground" className="hover:text-ink">
                  Playground
                </Link>
              </li>
              <li>
                <Link href="/#waitlist" className="hover:text-ink">
                  Join the waitlist
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              The build
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/70">
              <li>
                <Link href="/building" className="hover:text-ink">
                  Building log
                </Link>
              </li>
              <li>
                <Link href="/press" className="hover:text-ink">
                  Press kit
                </Link>
              </li>
              <li>
                <a
                  href={SITE.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink/50">
              Follow along
            </h4>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md border border-cosmic/10 bg-card px-3 py-2 text-sm text-ink transition-colors hover:border-cosmic/20"
            >
              <Instagram className="h-4 w-4" />
              <span>{SITE.founder.handle}</span>
            </a>
            <p className="mt-3 text-xs text-ink/50">
              Building in public. Real wins, real blockers, weekly.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cosmic/5 pt-6 text-xs text-ink/40 md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. Made for the lonely builders.</p>
          <p>
            Open source · <a href={SITE.social.github} className="hover:text-ink" target="_blank" rel="noreferrer">view on GitHub</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
