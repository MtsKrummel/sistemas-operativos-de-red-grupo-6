"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface FragHintProps {
  fragHintRef?: React.Ref<HTMLDivElement>;
}

/**
 * Footer indicator for the fragment-by-fragment build state.
 * The deck controller renders the actual dots and label into the underlying node.
 */
export const FragHint = React.forwardRef<HTMLDivElement, FragHintProps>(
  function FragHint(_props, ref) {
    return (
      <div
        ref={ref}
        id="fragHint"
        className={cn(
          "hidden fixed bottom-4 left-0 right-0 z-40 items-center justify-center gap-2",
          "font-mono text-[0.66rem] tracking-[0.14em] text-[var(--muted-2)]",
          "pointer-events-none uppercase"
        )}
      />
    );
  }
);

/**
 * The deck controller writes fragments into this node. It's exposed via the
 * fragment container ref. Individual fdots are rendered here.
 */
export function Fdot({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "inline-block h-[5px] w-[5px]",
        on
          ? "bg-accent [box-shadow:0_0_6px_var(--accent-glow)]"
          : "bg-accent/20"
      )}
    />
  );
}
