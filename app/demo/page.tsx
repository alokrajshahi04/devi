import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ChatDemo } from "@/components/devi/chat-demo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Try Devi",
  description:
    "An interactive demo of the AI co-founder that actually knows your work. No signup, just talk.",
  openGraph: {
    title: "Try Devi — live demo",
    description:
      "No signup, no install. Just talk to the AI co-founder that reads your project.",
  },
};

export default function DemoPage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-cream">
      <header className="z-10 h-14 shrink-0 border-b border-cosmic/5 bg-cream/85 backdrop-blur-xl md:h-16">
        <div className="container flex h-full items-center justify-between gap-2">
          <Button asChild variant="ghost" size="sm" className="px-2 md:px-3">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to home</span>
            </Link>
          </Button>
          <p className="text-xs text-ink/60 sm:text-sm">
            <span className="font-serif text-base text-ink md:text-lg">Devi</span>{" "}
            <span className="ml-1 text-ink/40">/ demo</span>
          </p>
          <Button
            asChild
            size="sm"
            variant="default"
            className="px-3 md:px-4"
          >
            <Link href="/#waitlist">Join</Link>
          </Button>
        </div>
      </header>
      <div className="min-h-0 flex-1">
        <ChatDemo />
      </div>
    </div>
  );
}
