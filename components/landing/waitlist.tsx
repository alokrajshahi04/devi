"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type State = "idle" | "loading" | "success" | "error";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [count, setCount] = useState<number | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setState("error");
      setErrorMsg("Please enter a valid email.");
      return;
    }
    setState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setCount(data.count);
      setState("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  };

  return (
    <section id="waitlist" className="py-24 md:py-32">
      <div className="container">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-cosmic/10 bg-cosmic p-8 text-cream md:p-14">
          <div className="absolute inset-0 bg-cosmic-gradient opacity-60" aria-hidden />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
            aria-hidden
          />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Private beta
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-cream md:text-5xl text-balance">
              Stop building alone.
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-lg text-cream/75">
              Join 487 solo founders in line. Private beta invites roll out
              weekly. We&apos;ll never spam — and we&apos;ll never share your
              email.
            </p>

            <AnimatePresence mode="wait">
              {state === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-8 flex items-center gap-3 rounded-xl border border-gold/30 bg-gold/10 p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-300">
                    <Check className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-cream">
                      You&apos;re in.
                    </p>
                    <p className="mt-0.5 text-sm text-cream/70">
                      You&apos;re #{count ?? "—"} on the list. Check your
                      inbox for a note from Devi.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  onSubmit={submit}
                  className="mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <Input
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="you@yourstartup.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") setState("idle");
                    }}
                    disabled={state === "loading"}
                    className="h-14 flex-1 border-cream/15 bg-cream/5 px-5 text-base text-cream placeholder:text-cream/40 focus-visible:ring-gold"
                  />
                  <Button
                    type="submit"
                    size="xl"
                    variant="gold"
                    disabled={state === "loading"}
                    className="h-14 sm:px-7"
                  >
                    {state === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Joining...
                      </>
                    ) : (
                      <>
                        Join the waitlist
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>

            {state === "error" && errorMsg && (
              <p className="mt-3 text-sm text-gold-300">{errorMsg}</p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-cream/50">
              <span>· No credit card</span>
              <span>· Open source from day one</span>
              <span>· Built by solo founders, for solo founders</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
