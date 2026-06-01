"use client";

import { cn } from "@/lib/utils";

type DeviOrbProps = {
  className?: string;
  size?: number;
  speaking?: boolean;
  listening?: boolean;
  intensity?: "calm" | "active";
};

export function DeviOrb({
  className,
  size = 240,
  speaking = false,
  listening = false,
  intensity = "calm",
}: DeviOrbProps) {
  const active = speaking || listening || intensity === "active";

  return (
    <div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
      aria-hidden
    >
      {/* outer halo */}
      <div
        className={cn(
          "absolute inset-0 rounded-full blur-3xl transition-opacity duration-700",
          active ? "opacity-80" : "opacity-50"
        )}
        style={{
          background:
            "radial-gradient(circle, rgba(212,165,116,0.45) 0%, rgba(126,91,174,0.25) 45%, transparent 70%)",
        }}
      />

      {/* mid ring */}
      <div
        className={cn(
          "absolute inset-[8%] rounded-full blur-2xl transition-opacity duration-700",
          active ? "opacity-90 animate-pulse-soft" : "opacity-60"
        )}
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #E9D0A4 0%, #D4A574 35%, #5E3D8F 80%)",
        }}
      />

      {/* core sphere */}
      <div
        className={cn(
          "absolute inset-[18%] rounded-full animate-breathe",
          active && "animate-pulse-soft"
        )}
        style={{
          background:
            "radial-gradient(circle at 28% 28%, #FBF6EE 0%, #D4A574 30%, #5E3D8F 75%, #1A1335 100%)",
          boxShadow:
            "inset -8px -12px 32px rgba(14,11,31,0.5), inset 8px 8px 24px rgba(251,246,238,0.18), 0 12px 48px -8px rgba(46,27,78,0.4)",
        }}
      />

      {/* light highlight */}
      <div
        className="absolute rounded-full opacity-70"
        style={{
          top: "26%",
          left: "30%",
          width: "16%",
          height: "16%",
          background:
            "radial-gradient(circle, rgba(251,246,238,0.9) 0%, transparent 70%)",
          filter: "blur(2px)",
        }}
      />

      {/* speaking pulse rings */}
      {speaking && (
        <>
          <div
            className="absolute inset-0 rounded-full border border-gold/40 animate-ping"
            style={{ animationDuration: "2.4s" }}
          />
          <div
            className="absolute inset-[6%] rounded-full border border-gold/30 animate-ping"
            style={{ animationDuration: "2.4s", animationDelay: "0.4s" }}
          />
        </>
      )}
    </div>
  );
}
