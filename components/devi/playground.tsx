"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Settings,
  Sparkles,
  AlertCircle,
  Copy,
  RotateCcw,
  KeyRound,
  Zap,
} from "lucide-react";

import { DeviOrb } from "@/components/devi/devi-orb";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SAMPLE_CONTEXT } from "@/lib/context-presets";
import { cn } from "@/lib/utils";

type Msg = {
  id: string;
  role: "devi" | "user";
  content: string;
  model?: string;
  tier?: "cheap" | "strong";
  error?: boolean;
};

const STORAGE_KEY_API = "devi:openrouter-key";
const STORAGE_KEY_CTX = "devi:context";

const STARTER_PROMPTS = [
  "What should I ship this week?",
  "Am I going too slow?",
  "What am I avoiding?",
  "Should I kill any of these features?",
  "Help me write the Q2 roadmap",
];

export function Playground() {
  const [apiKey, setApiKey] = useState("");
  const [context, setContext] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [forceStrong, setForceStrong] = useState(false);
  const [lastUsed, setLastUsed] = useState<{ model: string; tier: string } | null>(
    null
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const k = localStorage.getItem(STORAGE_KEY_API);
      const c = localStorage.getItem(STORAGE_KEY_CTX);
      if (k) setApiKey(k);
      if (c) setContext(c);
      if (!k) setShowSettings(true);
    } catch {
      // ignore
    }
  }, []);

  // Persist context
  useEffect(() => {
    try {
      if (context) localStorage.setItem(STORAGE_KEY_CTX, context);
    } catch {}
  }, [context]);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const saveKey = (k: string) => {
    setApiKey(k);
    try {
      if (k) localStorage.setItem(STORAGE_KEY_API, k);
      else localStorage.removeItem(STORAGE_KEY_API);
    } catch {}
  };

  const send = async (text?: string) => {
    const value = (text ?? input).trim();
    if (!value || loading) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }

    const userMsg: Msg = { id: `u-${Date.now()}`, role: "user", content: value };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/devi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey,
          context,
          history: messages.map(({ role, content }) => ({ role, content })),
          message: value,
          forceStrong,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      const deviMsg: Msg = {
        id: `d-${Date.now()}`,
        role: "devi",
        content: data.reply,
        model: data.model,
        tier: data.tier,
      };
      setMessages((m) => [...m, deviMsg]);
      setLastUsed({ model: data.model, tier: data.tier });
    } catch (err) {
      const errMsg: Msg = {
        id: `e-${Date.now()}`,
        role: "devi",
        content: err instanceof Error ? err.message : "Something went wrong",
        error: true,
      };
      setMessages((m) => [...m, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    if (messages.length === 0) return;
    if (!confirm("Clear this conversation? Context and API key stay saved.")) return;
    setMessages([]);
    setLastUsed(null);
  };

  const copyTranscript = () => {
    const text = messages
      .map((m) =>
        m.role === "user" ? `Me: ${m.content}` : `Devi: ${m.content}`
      )
      .join("\n\n");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  return (
    <div className="grid h-full min-h-0 grid-cols-1 overflow-hidden md:grid-cols-[1.05fr_1.4fr]">
      {/* Left: context + settings */}
      <aside className="flex min-h-0 flex-col overflow-y-auto border-b border-cosmic/5 bg-cream/50 md:border-b-0 md:border-r">
        {/* Orb + status */}
        <div className="relative flex shrink-0 flex-col items-center justify-center overflow-hidden border-b border-cosmic/5 bg-cosmic p-6 text-cream">
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
            aria-hidden
          />
          <DeviOrb size={160} speaking={false} listening={!loading} />
          <p className="mt-4 font-serif text-xl">Devi</p>
          <p className="mt-1 text-xs text-cream/60">
            {loading
              ? "Thinking..."
              : apiKey
              ? "Listening. Paste your context, then ask."
              : "Add your OpenRouter key to start."}
          </p>
        </div>

        {/* Context editor */}
        <div className="flex min-h-0 flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
              Your project context
            </h2>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setContext(SAMPLE_CONTEXT)}
                className="rounded-md px-2 py-1 text-[11px] text-ink/55 transition-colors hover:bg-cosmic/5 hover:text-ink"
              >
                Load sample
              </button>
              {context && (
                <button
                  onClick={() => setContext("")}
                  className="rounded-md px-2 py-1 text-[11px] text-ink/55 transition-colors hover:bg-cosmic/5 hover:text-ink"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <p className="mb-3 text-xs text-ink/50">
            Paste anything: Notion pages, journal entries, recent commits,
            what you&apos;re avoiding. The more specific, the better Devi
            gets.
          </p>
          <Textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Paste your Notion, GitHub activity, journal entry, anything. The real Devi will scan this."
            className="min-h-[200px] flex-1 resize-none font-mono text-[12.5px] leading-relaxed"
          />
          <p className="mt-2 text-[11px] text-ink/40">
            Saved to your browser only. We never see it.
          </p>

          <div className="mt-5 rounded-xl border border-cosmic/8 bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="h-3.5 w-3.5 text-gold-600" />
                <span className="text-xs font-medium text-ink">
                  OpenRouter API key
                </span>
              </div>
              <button
                onClick={() => setShowSettings((s) => !s)}
                className="rounded-md p-1 text-ink/50 transition-colors hover:bg-cosmic/5 hover:text-ink"
                aria-label="Edit key"
              >
                <Settings className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-2 text-[11px] text-ink/55">
              {apiKey
                ? `Saved · ending in ...${apiKey.slice(-4)}`
                : "Not set. Get one at openrouter.ai."}
            </p>
            {showSettings && (
              <div className="mt-3 space-y-2">
                <Input
                  type="password"
                  value={apiKey}
                  onChange={(e) => saveKey(e.target.value)}
                  placeholder="sk-or-..."
                />
                <p className="text-[10.5px] text-ink/45">
                  Stored in your browser&apos;s localStorage. Cleared when
                  you clear site data.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 rounded-xl border border-cosmic/8 bg-card p-4">
            <div className="flex items-center gap-2">
              <Zap className="h-3.5 w-3.5 text-gold-600" />
              <span className="text-xs font-medium text-ink">
                Model routing
              </span>
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink/60">
              Daily chat uses a cheap OSS model (~$0). Strategy questions
              auto-escalate to Claude (~3¢/reply). Force-strong below.
            </p>
            <label className="mt-3 flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={forceStrong}
                onChange={(e) => setForceStrong(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-cosmic/20 accent-cosmic"
              />
              <span className="text-xs text-ink/70">
                Force strong model for next message
              </span>
            </label>
          </div>
        </div>
      </aside>

      {/* Right: conversation */}
      <section className="flex min-h-0 flex-col bg-cream/30">
        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-10 md:py-8"
        >
          <div className="mx-auto max-w-2xl">
            {messages.length === 0 && !loading && (
              <div className="rounded-2xl border border-dashed border-cosmic/15 bg-card/40 p-6 text-center">
                <p className="font-serif text-xl text-ink">
                  What&apos;s on your mind this week?
                </p>
                <p className="mt-2 text-sm text-ink/55">
                  Or try one of these:
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {STARTER_PROMPTS.map((p) => (
                    <button
                      key={p}
                      onClick={() => send(p)}
                      disabled={!apiKey}
                      className="rounded-full border border-cosmic/10 bg-card px-3 py-1.5 text-xs text-ink/65 transition-all hover:border-cosmic/30 hover:text-ink disabled:opacity-50"
                    >
                      {p}
                    </button>
                  ))}
                </div>
                {!apiKey && (
                  <p className="mt-4 text-xs text-gold-700">
                    Add your OpenRouter key in the panel on the left to start.
                  </p>
                )}
              </div>
            )}

            <div className="space-y-6">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    "flex animate-fade-up",
                    m.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div className="max-w-[88%]">
                    <div
                      className={cn(
                        "rounded-2xl px-5 py-3.5 shadow-sm",
                        m.role === "user"
                          ? "bg-cosmic text-cream"
                          : m.error
                          ? "border border-destructive/30 bg-destructive/5 text-ink"
                          : "border border-cosmic/8 bg-card text-ink"
                      )}
                    >
                      {m.error && (
                        <div className="mb-2 flex items-center gap-2 text-xs text-destructive">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>Error</span>
                        </div>
                      )}
                      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-pretty">
                        {m.content}
                      </p>
                    </div>
                    {m.tier && !m.error && (
                      <p className="mt-1.5 px-2 text-[10.5px] text-ink/40">
                        {m.tier === "strong" ? "Strong model" : "Cheap model"}{" "}
                        · {m.model?.split("/").pop()}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              <AnimatePresence>
                {loading && (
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
        </div>

        {/* Input area */}
        <div className="shrink-0 border-t border-cosmic/5 bg-cream/60 px-5 py-3 backdrop-blur md:px-10 md:py-4">
          <div className="mx-auto max-w-2xl">
            {lastUsed && (
              <div className="mb-2 flex items-center justify-between text-[11px] text-ink/45">
                <span>
                  Last used: {lastUsed.tier} model · {lastUsed.model.split("/").pop()}
                </span>
                {messages.length > 0 && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={copyTranscript}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-cosmic/5"
                    >
                      <Copy className="h-3 w-3" /> Copy
                    </button>
                    <button
                      onClick={reset}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-cosmic/5"
                    >
                      <RotateCcw className="h-3 w-3" /> Reset
                    </button>
                  </div>
                )}
              </div>
            )}
            <div className="flex items-end gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={
                  apiKey
                    ? "Ask Devi anything..."
                    : "Add your OpenRouter key first →"
                }
                disabled={!apiKey}
                className="min-h-[52px] resize-none"
                rows={1}
              />
              <Button
                onClick={() => send()}
                disabled={!input.trim() || loading || !apiKey}
                size="icon"
                className="h-[52px] w-[52px] shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            {forceStrong && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-gold-700">
                <Sparkles className="h-3 w-3" />
                Next message will use the strong model
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Input({ ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "flex h-9 w-full rounded-md border border-input bg-background/60 px-3 py-1 text-xs ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
        props.className
      )}
    />
  );
}
