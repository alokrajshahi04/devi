"use client";

import { Copy } from "lucide-react";

import { cn } from "@/lib/utils";

type CopyButtonProps = {
  text: string;
  label?: string;
  className?: string;
  variant?: "icon" | "pill";
};

export function CopyButton({
  text,
  label = "Copy",
  className,
  variant = "icon",
}: CopyButtonProps) {
  const handle = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  if (variant === "pill") {
    return (
      <button
        onClick={handle}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md border border-cosmic/10 bg-card px-3 py-1.5 text-xs text-ink hover:border-cosmic/20",
          className
        )}
      >
        <Copy className="h-3 w-3" />
        {label}
      </button>
    );
  }

  return (
    <button
      onClick={handle}
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-md text-ink/40 transition-colors hover:bg-cosmic/5 hover:text-ink",
        className
      )}
      aria-label={label}
    >
      <Copy className="h-3.5 w-3.5" />
    </button>
  );
}
