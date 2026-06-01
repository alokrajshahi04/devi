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
  RefreshCw,
  X,
  Check,
  ExternalLink,
  BookOpen,
  Github,
  FileText,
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

type NotionStatus = {
  state: "idle" | "loading" | "connected" | "error";
  pageCount?: number;
  contextText?: string;
  error?: string;
};

type GitHubStatus = {
  state: "idle" | "loading" | "connected" | "error";
  repoCount?: number;
  commitCount?: number;
  contextText?: string;
  error?: string;
};

const STORAGE_KEYS = {
  orKey: "devi:openrouter-key",
  context: "devi:context",
  notionToken: "devi:notion-token",
  githubToken: "devi:github-token",
  notionCtx: "devi:notion-context",
  githubCtx: "devi:github-context",
};

const STARTER_PROMPTS = [
  "What should I ship this week?",
  "Am I going too slow?",
  "What am I avoiding?",
  "Help me plan my next reel",
  "Should I kill any of these features?",
];

export function Playground() {
  // Settings
  const [orKey, setOrKey] = useState("");
  const [context, setContext] = useState("");
  const [forceStrong, setForceStrong] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Connections
  const [notionToken, setNotionToken] = useState("");
  const [notion, setNotion] = useState<NotionStatus>({ state: "idle" });
  const [githubToken, setGithubToken] = useState("");
  const [github, setGithub] = useState<GitHubStatus>({ state: "idle" });

  // Conversation
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastUsed, setLastUsed] = useState<{
    model: string;
    tier: string;
  } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const k = localStorage.getItem(STORAGE_KEYS.orKey);
      const c = localStorage.getItem(STORAGE_KEYS.context);
      const nt = localStorage.getItem(STORAGE_KEYS.notionToken);
      const gt = localStorage.getItem(STORAGE_KEYS.githubToken);
      const nctx = localStorage.getItem(STORAGE_KEYS.notionCtx);
      const gctx = localStorage.getItem(STORAGE_KEYS.githubCtx);
      if (k) setOrKey(k);
      if (c) setContext(c);
      if (!k) setShowSettings(true);
      if (nt && nctx) {
        setNotionToken(nt);
        setNotion({ state: "connected", contextText: nctx });
      }
      if (gt && gctx) {
        setGithubToken(gt);
        setGithub({ state: "connected", contextText: gctx });
      }
    } catch {}
  }, []);

  // Persist context
  useEffect(() => {
    try {
      if (context) localStorage.setItem(STORAGE_KEYS.context, context);
    } catch {}
  }, [context]);

  // Auto-scroll on new messages
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Build the full context: connected data + pasted
  const buildContext = (): string => {
    const parts: string[] = [];
    if (notion.contextText) parts.push(notion.contextText);
    if (github.contextText) parts.push(github.contextText);
    if (context.trim()) {
      parts.push(`# Notes the founder pasted\n\n${context.trim()}`);
    }
    return parts.join("\n");
  };

  const persist = (key: string, value: string) => {
    try {
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
    } catch {}
  };

  const connectNotion = async () => {
    if (!notionToken) return;
    setNotion({ state: "loading" });
    try {
      const res = await fetch("/api/ingest/notion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: notionToken }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      persist(STORAGE_KEYS.notionToken, notionToken);
      persist(STORAGE_KEYS.notionCtx, data.contextText);
      setNotion({
        state: "connected",
        pageCount: data.pageCount,
        contextText: data.contextText,
      });
    } catch (err) {
      setNotion({
        state: "error",
        error: err instanceof Error ? err.message : "Failed",
      });
    }
  };

  const disconnectNotion = () => {
    persist(STORAGE_KEYS.notionToken, "");
    persist(STORAGE_KEYS.notionCtx, "");
    setNotionToken("");
    setNotion({ state: "idle" });
  };

  const connectGithub = async () => {
    if (!githubToken) return;
    setGithub({ state: "loading" });
    try {
      const res = await fetch("/api/ingest/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: githubToken }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      persist(STORAGE_KEYS.githubToken, githubToken);
      persist(STORAGE_KEYS.githubCtx, data.contextText);
      setGithub({
        state: "connected",
        repoCount: data.repoCount,
        commitCount: data.recentCommits?.length,
        contextText: data.contextText,
      });
    } catch (err) {
      setGithub({
        state: "error",
        error: err instanceof Error ? err.message : "Failed",
      });
    }
  };

  const disconnectGithub = () => {
    persist(STORAGE_KEYS.githubToken, "");
    persist(STORAGE_KEYS.githubCtx, "");
    setGithubToken("");
    setGithub({ state: "idle" });
  };

  const send = async (text?: string) => {
    const value = (text ?? input).trim();
    if (!value || loading) return;
    if (!orKey) {
      setShowSettings(true);
      return;
    }

    const userMsg: Msg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: value,
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/devi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: orKey,
          context: buildContext(),
          history: messages.map(({ role, content }) => ({ role, content })),
          message: value,
          forceStrong,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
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
      setMessages((m) => [
        ...m,
        {
          id: `e-${Date.now()}`,
          role: "devi",
          error: true,
          content:
            err instanceof Error ? err.message : "Something went wrong",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    if (messages.length === 0) return;
    if (!confirm("Clear this conversation? Context and connections stay."))
      return;
    setMessages([]);
    setLastUsed(null);
  };

  const copyTranscript = () => {
    const text = messages
      .map((m) => (m.role === "user" ? `Me: ${m.content}` : `Devi: ${m.content}`))
      .join("\n\n");
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
  };

  return (
    <div className="grid h-full min-h-0 grid-cols-1 overflow-hidden md:grid-cols-[1fr_1.3fr]">
      {/* Left: orb + connections + context */}
      <aside className="flex min-h-0 flex-col overflow-y-auto border-b border-cosmic/5 bg-cream/50 md:border-b-0 md:border-r">
        {/* Compact orb on mobile, larger on desktop */}
        <div className="relative flex shrink-0 items-center justify-center gap-4 overflow-hidden border-b border-cosmic/5 bg-cosmic px-5 py-4 text-cream md:flex-col md:gap-2 md:px-6 md:py-6">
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
            size={100}
            speaking={false}
            listening={!loading}
            className="md:!size-[140px]"
          />
          <div className="relative">
            <p className="font-serif text-xl leading-none md:mt-3 md:text-2xl">
              Devi
            </p>
            <p className="mt-0.5 text-[11px] text-cream/60 md:mt-1 md:text-xs">
              {loading
                ? "Thinking..."
                : orKey
                ? "Listening. Connect, then ask."
                : "Add your OpenRouter key to start."}
            </p>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 p-4 md:p-5">
          {/* Connections */}
          <ConnectionCard
            icon={FileText}
            label="Notion"
            status={notion.state}
            token={notionToken}
            setToken={setNotionToken}
            connect={connectNotion}
            disconnect={disconnectNotion}
            error={notion.error}
            summary={
              notion.pageCount != null
                ? `${notion.pageCount} pages loaded`
                : undefined
            }
            helpUrl="https://www.notion.so/my-integrations"
            helpText="Create an Internal Integration, copy the secret. Then in Notion, open any page → ••• menu → Connections → add your integration."
          />

          <ConnectionCard
            icon={Github}
            label="GitHub"
            status={github.state}
            token={githubToken}
            setToken={setGithubToken}
            connect={connectGithub}
            disconnect={disconnectGithub}
            error={github.error}
            summary={
              github.commitCount != null
                ? `${github.commitCount} commits · ${github.repoCount} repos`
                : undefined
            }
            helpUrl="https://github.com/settings/tokens?type=beta"
            helpText="Fine-grained token. Contents, Metadata, Pull requests: read-only. No need to grant anything else."
          />

          {/* Pinned context (notes) */}
          <div className="rounded-xl border border-cosmic/8 bg-card p-4">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-gold-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Notes
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setContext(SAMPLE_CONTEXT)}
                  className="rounded-md px-2 py-1 text-[10.5px] text-ink/55 hover:bg-cosmic/5"
                >
                  Sample
                </button>
                {context && (
                  <button
                    onClick={() => setContext("")}
                    className="rounded-md px-2 py-1 text-[10.5px] text-ink/55 hover:bg-cosmic/5"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
            <Textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Anything you want Devi to remember — what you're avoiding, your goals, decisions you're weighing."
              className="min-h-[90px] resize-none text-[12.5px]"
            />
            <p className="mt-1.5 text-[10.5px] text-ink/40">
              Combined with Notion + GitHub, this is what Devi sees.
            </p>
          </div>

          {/* OpenRouter key (collapsed by default) */}
          <div className="rounded-xl border border-cosmic/8 bg-card p-4">
            <button
              onClick={() => setShowSettings((s) => !s)}
              className="flex w-full items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <KeyRound className="h-3.5 w-3.5 text-gold-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  OpenRouter
                </span>
              </div>
              <span className="text-[10.5px] text-ink/55">
                {orKey ? `...${orKey.slice(-4)}` : "Not set"}{" "}
                <Settings className="ml-1 inline h-3 w-3" />
              </span>
            </button>
            {showSettings && (
              <div className="mt-3 space-y-2">
                <input
                  type="password"
                  value={orKey}
                  onChange={(e) => {
                    setOrKey(e.target.value);
                    persist(STORAGE_KEYS.orKey, e.target.value);
                  }}
                  placeholder="sk-or-..."
                  className="flex h-9 w-full rounded-md border border-input bg-background/60 px-3 py-1 text-xs"
                />
                <p className="text-[10.5px] text-ink/45">
                  Get a free key at{" "}
                  <a
                    href="https://openrouter.ai"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cosmic hover:underline"
                  >
                    openrouter.ai
                  </a>
                  . Stored in your browser only.
                </p>
                <label className="mt-2 flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={forceStrong}
                    onChange={(e) => setForceStrong(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-cosmic/20 accent-cosmic"
                  />
                  <span className="text-[11px] text-ink/70">
                    Force strong model for next message
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Active context summary */}
          <div className="rounded-xl border border-dashed border-cosmic/15 bg-cream/40 p-3 text-[10.5px] text-ink/50">
            <p className="font-semibold uppercase tracking-wider text-ink/60">
              What Devi sees
            </p>
            <ul className="mt-1.5 space-y-0.5">
              {notion.state === "connected" && (
                <li>· Notion: {notion.pageCount} pages</li>
              )}
              {github.state === "connected" && (
                <li>
                  · GitHub: {github.commitCount} commits · {github.repoCount} repos
                </li>
              )}
              {context.trim() && <li>· Your notes ({context.length} chars)</li>}
              {!notion.contextText &&
                !github.contextText &&
                !context.trim() && <li>· Nothing yet — paste or connect</li>}
            </ul>
          </div>
        </div>
      </aside>

      {/* Right: conversation */}
      <section className="flex min-h-0 flex-col bg-cream/30">
        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto px-4 py-5 md:px-10 md:py-8"
        >
          <div className="mx-auto max-w-2xl">
            {messages.length === 0 && !loading && (
              <div className="rounded-2xl border border-dashed border-cosmic/15 bg-card/40 p-5 text-center md:p-6">
                <p className="font-serif text-xl text-ink md:text-2xl">
                  What&apos;s on your mind this week?
                </p>
                <p className="mt-2 text-sm text-ink/55">Or try one of these:</p>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {STARTER_PROMPTS.map((p) => (
                    <button
                      key={p}
                      onClick={() => send(p)}
                      disabled={!orKey}
                      className="rounded-full border border-cosmic/10 bg-card px-3 py-1.5 text-xs text-ink/65 transition-all hover:border-cosmic/30 hover:text-ink disabled:opacity-50"
                    >
                      {p}
                    </button>
                  ))}
                </div>
                {!orKey && (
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
                  <div className="max-w-[92%] md:max-w-[88%]">
                    <div
                      className={cn(
                        "rounded-2xl px-4 py-3 shadow-sm md:px-5 md:py-3.5",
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
                      <p className="whitespace-pre-wrap text-[14.5px] leading-relaxed text-pretty md:text-[15px]">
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

        {/* Input — sticky, thumb-friendly on mobile */}
        <div className="shrink-0 border-t border-cosmic/5 bg-cream/60 px-3 py-3 backdrop-blur md:px-10 md:py-4">
          <div className="mx-auto max-w-2xl">
            {lastUsed && (
              <div className="mb-2 flex items-center justify-between text-[11px] text-ink/45">
                <span className="hidden sm:inline">
                  {lastUsed.tier} model · {lastUsed.model.split("/").pop()}
                </span>
                {messages.length > 0 && (
                  <div className="ml-auto flex items-center gap-1">
                    <button
                      onClick={copyTranscript}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-cosmic/5"
                    >
                      <Copy className="h-3 w-3" />
                      <span className="hidden sm:inline">Copy</span>
                    </button>
                    <button
                      onClick={reset}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-cosmic/5"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span className="hidden sm:inline">Reset</span>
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
                placeholder={orKey ? "Ask Devi anything..." : "Add OpenRouter key →"}
                disabled={!orKey}
                className="min-h-[48px] resize-none text-[15px] md:min-h-[52px]"
                rows={1}
              />
              <Button
                onClick={() => send()}
                disabled={!input.trim() || loading || !orKey}
                size="icon"
                className="h-[48px] w-[48px] shrink-0 md:h-[52px] md:w-[52px]"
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

// Connection card: Notion / GitHub
function ConnectionCard({
  icon: Icon,
  label,
  status,
  token,
  setToken,
  connect,
  disconnect,
  error,
  summary,
  helpUrl,
  helpText,
}: {
  icon: any;
  label: string;
  status: "idle" | "loading" | "connected" | "error";
  token: string;
  setToken: (s: string) => void;
  connect: () => void;
  disconnect: () => void;
  error?: string;
  summary?: string;
  helpUrl: string;
  helpText: string;
}) {
  const connected = status === "connected";
  const loading = status === "loading";

  return (
    <div className="rounded-xl border border-cosmic/8 bg-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-3.5 w-3.5 text-gold-600" />
          <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
            {label}
          </span>
        </div>
        {connected ? (
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[10.5px] text-emerald-700">
              <Check className="h-3 w-3" /> connected
            </span>
            <button
              onClick={connect}
              disabled={loading}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink/45 hover:bg-cosmic/5 hover:text-ink disabled:opacity-50"
              aria-label="Refresh"
              title="Refresh"
            >
              <RefreshCw className={cn("h-3 w-3", loading && "animate-spin")} />
            </button>
            <button
              onClick={disconnect}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-ink/45 hover:bg-cosmic/5 hover:text-ink"
              aria-label="Disconnect"
              title="Disconnect"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : null}
      </div>

      {connected ? (
        <p className="mt-2 text-[11.5px] text-ink/65">{summary}</p>
      ) : (
        <div className="mt-2 space-y-2">
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder={
              label === "Notion"
                ? "secret_... or ntn_..."
                : "ghp_... or github_pat_..."
            }
            className="flex h-9 w-full rounded-md border border-input bg-background/60 px-3 py-1 text-xs"
          />
          <div className="flex items-center gap-2">
            <Button
              onClick={connect}
              disabled={!token || loading}
              size="sm"
              variant="default"
              className="h-7 px-3 text-[11px]"
            >
              {loading ? "Connecting..." : "Connect"}
            </Button>
            <a
              href={helpUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[10.5px] text-ink/55 hover:text-ink"
            >
              Get a token <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
          <p className="text-[10.5px] leading-relaxed text-ink/50">{helpText}</p>
          {status === "error" && error && (
            <p className="text-[10.5px] text-destructive">{error}</p>
          )}
        </div>
      )}
    </div>
  );
}
