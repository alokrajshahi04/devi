"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MicOff, Volume2 } from "lucide-react";

import { DeviOrb } from "@/components/devi/devi-orb";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { DEMO_CONVERSATION, DEMO_QUICK_PROMPTS } from "@/lib/mock-data";

type Msg = {
  id: string;
  role: "devi" | "user";
  content: string;
  contextChips?: string[];
};

const SCRIPTED_REPLIES: Record<string, { content: string; chips: string[] }> = {
  "what am i avoiding?": {
    content:
      "I scanned your last 30 days. Three patterns: (1) you've opened the pricing doc 4 times and not edited it, (2) you have 2 customer calls you keep rescheduling, (3) you've started 'investor update' three times and never finished. Pick one and we'll do 15 minutes on it.",
    chips: [
      "Notion · Pricing doc (4 opens, 0 edits)",
      "Calendar · 2 calls rescheduled",
      "Notion · Investor update (3 drafts)",
    ],
  },
  "catch me up on my own project": {
    content:
      "Quick recap from this week: you shipped the new onboarding flow on Tuesday, fixed the OAuth bug on Wednesday, got blocked on the activation funnel Thursday, and today you haven't opened a doc since 9am. The funnel block is real — and I think you already know why. Want to talk about it?",
    chips: [
      "GitHub · 7 PRs merged",
      "GitHub · activation funnel #142",
      "Notion · last journal entry Mon",
    ],
  },
};

export function ChatDemo() {
  const [messages, setMessages] = useState<Msg[]>(DEMO_CONVERSATION);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking]);

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.96;
    utter.pitch = 0.95;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find((v) =>
      /female|samantha|karen|moira|tessa|allison|ava|fiona/i.test(v.name)
    );
    if (preferred) utter.voice = preferred;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  const handleSend = (text?: string) => {
    const value = (text ?? input).trim();
    if (!value || thinking) return;
    setInput("");

    const userMsg: Msg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: value,
    };
    setMessages((m) => [...m, userMsg]);
    setThinking(true);

    setTimeout(() => {
      const key = value.toLowerCase().trim();
      const reply =
        SCRIPTED_REPLIES[key] ?? {
          content:
            "I can see what you're working on, but I'm a demo — the real Devi pulls live data from your Notion and GitHub. In production this answer would reference your actual files, your last journal entry, and your most recent commits. The model routing kicks in here too: a real strategy question like this would escalate from Qwen to Claude automatically.",
          chips: [
            "Demo mode · scripted reply",
            "Notion · would scan here",
            "GitHub · would scan here",
          ],
        };

      const deviMsg: Msg = {
        id: `d-${Date.now()}`,
        role: "devi",
        content: reply.content,
        contextChips: reply.chips,
      };
      setMessages((m) => [...m, deviMsg]);
      setThinking(false);
    }, 900);
  };

  return (
    <div className="grid h-full min-h-0 grid-cols-1 overflow-hidden md:grid-cols-[1fr_1.4fr]">
      {/* Orb column */}
      <aside className="relative flex min-h-0 flex-col items-center justify-center overflow-hidden border-b border-cosmic/5 bg-cosmic p-6 text-cream md:border-b-0 md:border-r md:p-8">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden
        />
        <DeviOrb
          size={260}
          speaking={speaking}
          listening={!speaking && !thinking}
        />
        <div className="mt-6 text-center md:mt-8">
          <p className="font-serif text-2xl tracking-tight md:text-3xl">Devi</p>
          <p className="mt-1 text-xs text-cream/60 md:mt-1.5 md:text-sm">
            {speaking
              ? "Speaking..."
              : thinking
              ? "Thinking..."
              : "Listening. Ask me anything."}
          </p>
        </div>
        <div className="mt-5 flex items-center gap-2 md:mt-8">
          {speaking ? (
            <Button
              onClick={stopSpeaking}
              variant="gold"
              size="sm"
              className="rounded-full"
            >
              <MicOff className="h-4 w-4" /> Stop voice
            </Button>
          ) : (
            <Button
              onClick={() => {
                const lastDevi = [...messages]
                  .reverse()
                  .find((m) => m.role === "devi");
                if (lastDevi) speak(lastDevi.content);
              }}
              variant="outline"
              size="sm"
              className="rounded-full border-cream/20 bg-transparent text-cream hover:bg-cream/5"
              disabled={!messages.some((m) => m.role === "devi")}
            >
              <Volume2 className="h-4 w-4" /> Hear her speak
            </Button>
          )}
        </div>
      </aside>

      {/* Chat column */}
      <section className="flex min-h-0 flex-col bg-cream/30">
        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-10 md:py-8"
        >
          <div className="mx-auto max-w-2xl space-y-6">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex animate-fade-up",
                  m.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-5 py-3.5 shadow-sm",
                    m.role === "user"
                      ? "bg-cosmic text-cream"
                      : "border border-cosmic/8 bg-card text-ink"
                  )}
                >
                  <p className="text-[15px] leading-relaxed text-pretty">
                    {m.content}
                  </p>
                  {m.contextChips && m.contextChips.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-cosmic/5 pt-3">
                      {m.contextChips.map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center rounded-full bg-cosmic/5 px-2 py-0.5 text-[10.5px] text-ink/55"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            <AnimatePresence>
              {thinking && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-2 rounded-2xl border border-cosmic/8 bg-card px-5 py-4 text-sm text-ink/55 shadow-sm">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-cosmic/60" />
                      <span
                        className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-cosmic/60"
                        style={{ animationDelay: "0.15s" }}
                      />
                      <span
                        className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-cosmic/60"
                        style={{ animationDelay: "0.3s" }}
                      />
                    </span>
                    <span>Devi is reading your project...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Input area — always pinned to the bottom of the chat column */}
        <div className="shrink-0 border-t border-cosmic/5 bg-cream/60 px-5 py-3 backdrop-blur md:px-10 md:py-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-2 flex flex-wrap gap-1.5 md:mb-3">
              {DEMO_QUICK_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSend(p)}
                  disabled={thinking}
                  className="rounded-full border border-cosmic/10 bg-card px-3 py-1.5 text-xs text-ink/65 transition-all hover:border-cosmic/30 hover:text-ink disabled:opacity-50"
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex items-end gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask Devi anything about your project..."
                className="min-h-[48px] resize-none md:min-h-[52px]"
                rows={1}
              />
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || thinking}
                size="icon"
                className="h-[48px] w-[48px] shrink-0 md:h-[52px] md:w-[52px]"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-1.5 hidden text-[11px] text-ink/40 md:block">
              Demo mode · scripted replies. The real Devi pulls live data from your connected accounts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
