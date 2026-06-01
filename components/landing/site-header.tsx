"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { DeviMark } from "@/components/brand/devi-mark";
import { Menu, X, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

const NAV = [
  { label: "How it works", href: "/#how" },
  { label: "See Devi", href: "/#checkins" },
  { label: "Demo", href: "/demo" },
  { label: "Playground", href: "/playground" },
  { label: "Build log", href: "/building" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-cosmic/5 bg-cream/75 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="group">
          <DeviMark size={26} />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-ink/70 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={SITE.social.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink/60 transition-colors hover:bg-cosmic/5 hover:text-ink"
            aria-label="Follow Devi on Instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <Button asChild variant="ghost" size="sm">
            <Link href="/playground">Playground</Link>
          </Button>
          <Button asChild variant="default" size="sm">
            <Link href="/#waitlist">Join waitlist</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-cosmic/5 bg-cream/95 backdrop-blur-xl md:hidden">
          <div className="container flex flex-col gap-1 py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-ink/80 hover:bg-cosmic/5"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-cosmic/5 pt-3">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-ink/80 hover:bg-cosmic/5"
              >
                <Instagram className="h-4 w-4" />
                Follow on Instagram
              </a>
              <Button asChild variant="outline" size="sm">
                <Link href="/playground" onClick={() => setOpen(false)}>
                  Playground
                </Link>
              </Button>
              <Button asChild variant="default" size="sm">
                <Link href="/#waitlist" onClick={() => setOpen(false)}>
                  Join waitlist
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
