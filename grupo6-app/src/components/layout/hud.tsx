"use client";

import * as React from "react";
import { cn, pad2 } from "@/lib/utils";

interface TraceProgressProps {
  fillRef: React.RefObject<HTMLDivElement>;
  dotRef: React.RefObject<HTMLDivElement>;
}

/**
 * Top progress bar with the moving dot, replicated from the original HUD.
 * The fill/dot width is mutated directly by the deck controller for GSAP easing.
 */
export function TraceProgress({ fillRef, dotRef }: TraceProgressProps) {
  return (
    <div
      id="trace"
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent/10 z-50 shadow-[0_0_8px_rgba(0,224,255,0.2)]"
    >
      <div
        ref={fillRef}
        id="trace-fill"
        className="absolute top-0 left-0 h-full w-0 transition-[width] duration-500 ease-out"
        style={{
          background:
            "linear-gradient(90deg, var(--accent-2), var(--accent), var(--accent-strong))",
          boxShadow: "0 0 12px var(--accent-glow)",
        }}
      />
      <div
        ref={dotRef}
        id="trace-dot"
        className="absolute top-1/2 left-0 h-2 w-2 rounded-full bg-[#66f5ff] animate-pulseDot"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </div>
  );
}

interface HudProps {
  total: number;
  sectionRef: React.RefObject<HTMLSpanElement>;
  countRef: React.RefObject<HTMLSpanElement>;
  presenterRef: React.RefObject<HTMLSpanElement>;
}

export function Hud({ total, sectionRef, countRef, presenterRef }: HudProps) {
  return (
    <div
      id="hud"
      className={cn(
        "fixed top-3.5 left-0 right-0 z-40 flex justify-between items-center",
        "px-7 font-mono text-[0.68rem] tracking-[0.14em] uppercase text-[var(--muted-2)]",
        "pointer-events-none"
      )}
    >
      <div className="flex items-center gap-2 text-accent font-medium text-glow-cyan">
        <span className="h-1.5 w-1.5 bg-accent animate-blink [box-shadow:0_0_6px_var(--accent-glow)]" />
        <span ref={sectionRef} id="hud-section">
          Portada
        </span>
      </div>
      <span
        ref={presenterRef}
        id="hud-presenter"
        className="hidden text-[0.66rem] tracking-[0.16em] px-3 py-1 border border-current bg-[rgba(4,6,13,0.6)] backdrop-blur-md text-glow-cyan"
      />
      <span
        ref={countRef}
        id="hud-count"
        className="text-muted font-variant-numeric tracking-[0.18em]"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        01 / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}
