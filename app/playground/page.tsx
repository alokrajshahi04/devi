import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Github, KeyRound } from "lucide-react";

import { Playground } from "@/components/devi/playground";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Devi Playground — real Devi, your keys",
  description:
    "Paste your project context, talk to a real Devi powered by your own LLM. BYO keys. We never see your data.",
};

export default function PlaygroundPage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-cream">
      <header className="z-10 h-16 shrink-0 border-b border-cosmic/5 bg-cream/85 backdrop-blur-xl">
        <div className="container flex h-full items-center justify-between">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </Button>
          <p className="text-sm text-ink/60">
            <span className="font-serif text-lg text-ink">Devi</span>{" "}
            <span className="ml-1.5 text-ink/40">/ playground</span>
          </p>
          <Button asChild size="sm" variant="default">
            <Link href="/#waitlist">Join waitlist</Link>
          </Button>
        </div>
      </header>
      <div className="min-h-0 flex-1">
        <Playground />
      </div>
    </div>
  );
}
