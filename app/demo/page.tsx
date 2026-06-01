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
            <span className="ml-1.5 text-ink/40">/ live demo</span>
          </p>
          <Button asChild size="sm" variant="default">
            <Link href="/#waitlist">Join waitlist</Link>
          </Button>
        </div>
      </header>
      <div className="min-h-0 flex-1">
        <ChatDemo />
      </div>
    </div>
  );
}
