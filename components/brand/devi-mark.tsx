import { cn } from "@/lib/utils";

type DeviMarkProps = {
  className?: string;
  size?: number;
  withWordmark?: boolean;
  variant?: "default" | "compact" | "minimal";
};

export function DeviMark({
  className,
  size = 28,
  withWordmark = true,
  variant = "default",
}: DeviMarkProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div
        className="relative shrink-0"
        style={{ width: size, height: size }}
        aria-hidden
      >
        <div
          className="absolute inset-0 rounded-full bg-gold-gradient shadow-[0_2px_12px_-2px_rgba(212,165,116,0.6)]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, #F4E8D2 0%, #D4A574 50%, #8E6A3A 100%)",
          }}
        />
        <div className="absolute inset-[3px] rounded-full bg-cosmic" />
        <div
          className="absolute inset-[6px] rounded-full opacity-90"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #E9D0A4 0%, #B8884E 70%, #664B27 100%)",
          }}
        />
        {variant !== "minimal" && (
          <div className="absolute inset-[10px] rounded-full bg-ink/30 backdrop-blur-[1px]" />
        )}
        {variant === "default" && (
          <div
            className="absolute left-1/2 top-1/2 h-[2px] w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream/80"
            style={{ transform: "translate(-50%, -50%) rotate(8deg)" }}
          />
        )}
      </div>
      {withWordmark && (
        <span
          className="font-serif text-[1.6em] leading-none tracking-tight text-ink"
          style={{ fontSize: size * 0.62 }}
        >
          Devi
        </span>
      )}
    </div>
  );
}
