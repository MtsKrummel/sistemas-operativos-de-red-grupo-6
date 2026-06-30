import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Card with the corner-clipped HUD aesthetic used throughout the deck.
 * Replaces the `.card` styles in the legacy HTML.
 */
export const HudCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    size?: "sm" | "md" | "lg";
  }
>(function HudCard({ className, size = "md", ...rest }, ref) {
  const clip =
    size === "sm"
      ? "clip-path-card-sm"
      : size === "lg"
      ? "clip-path-card-lg"
      : "clip-path-card-md";
  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden border border-accent/10",
        "bg-[linear-gradient(180deg,rgba(0,224,255,0.025),rgba(0,224,255,0.005)),rgba(10,15,28,0.55)]",
        "backdrop-blur-md p-7 transition-all duration-300",
        "hover:border-accent/30 hover:-translate-y-1",
        "hover:shadow-[0_16px_40px_rgba(0,0,0,0.25),0_0_0_1px_rgba(0,224,255,0.15)]",
        clip,
        size === "lg" && "p-8",
        className
      )}
      {...rest}
    />
  );
});

/** Top accent line used inside HudCard. */
export function HudCardLine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-25 transition-opacity duration-300"
    />
  );
}

/** Tiny corner indicator. */
export function HudCardCorner() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-1.5 top-1.5 h-1 w-1 bg-accent"
      style={{ boxShadow: "0 0 6px var(--accent-glow)" }}
    />
  );
}
