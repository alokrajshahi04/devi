"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2 } from "lucide-react";

import { DeviOrb } from "@/components/devi/devi-orb";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// A short line Devi would actually say. In production this is a
// streaming TTS from ElevenLabs using the user's voice ID. For the
// landing page demo we use the browser's Web Speech API so the page
// works without any backend / API keys.

const VOICE_LINE =
  "Morning. You shipped three things on web this week, but Q2 roadmap hasn't been touched in eleven days. Want to spend ten minutes updating it — or should we cut what's not happening?";

export function VoiceMoment() {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    setSupported("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
  }, []);

  const handlePlay = () => {
    if (!supported) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(VOICE_LINE);
    utter.rate = 0.95;
    utter.pitch = 0.95;

    // try to pick a warm, female-coded voice
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) =>
        /female|samantha|karen|moira|tessa|allison|ava|fiona|veena/i.test(
          v.name
        )
    );
    if (preferred) utter.voice = preferred;

    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
  };

  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <div className="grid items-center gap-14 md:grid-cols-[1fr_1.1fr]">
          <div className="flex justify-center">
            <motion.div
              animate={speaking ? { scale: [1, 1.02, 1] } : { scale: 1 }}
              transition={{ duration: 1.2, repeat: speaking ? Infinity : 0 }}
            >
              <DeviOrb size={320} speaking={speaking} listening={!speaking} />
            </motion.div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
              Hear her
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-5xl text-balance">
              A real voice. Not a chatbot.
            </h2>
            <p className="mt-5 text-pretty text-lg text-ink/65">
              She speaks in the morning, on your schedule. Not a chime, not a
              ping. A voice that knows what you shipped this week and asks
              the one question you&apos;ve been avoiding.
            </p>

            <div className="mt-7 rounded-2xl border border-cosmic/8 bg-card/70 p-5 backdrop-blur">
              <p className="font-serif text-lg leading-snug text-ink md:text-xl text-pretty">
                &ldquo;{VOICE_LINE}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Button
                  onClick={handlePlay}
                  disabled={!supported}
                  size="lg"
                  variant={speaking ? "gold" : "default"}
                  className="rounded-full px-6"
                >
                  {speaking ? (
                    <>
                      <Pause className="h-4 w-4" /> Stop
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" /> Hear Devi
                    </>
                  )}
                </Button>
                <span className="text-xs text-ink/50">
                  {supported
                    ? "Sample voice — your Devi sounds like whoever you choose."
                    : "Voice not supported in this browser."}
                </span>
              </div>
              {speaking && (
                <div className="mt-4 flex items-center gap-1">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-3 w-1 rounded-full bg-cosmic/40",
                        "animate-pulse-soft"
                      )}
                      style={{ animationDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>
              )}
              <div className="mt-5 flex items-center gap-2 border-t border-cosmic/5 pt-4 text-xs text-ink/50">
                <Volume2 className="h-3.5 w-3.5" />
                <span>
                  This demo uses your browser’s speech synthesizer to read a scripted check-in.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
