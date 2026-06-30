"use client";

import * as React from "react";
import { gsap } from "gsap";

/**
 * Animates the fragment reveal sequence: every `.fragment` starts hidden
 * (via the `.fragment` CSS rule in globals.css) and transitions to visible
 * when its `.revealed` class is added by the deck controller. GSAP is only
 * used as a one-shot boost for the *first* reveal of each fragment.
 *
 * Re-renders triggered by other state changes (e.g. counts in the HUD) do
 * not re-run the animation: the controller mutates the DOM directly.
 */
export function useFragments(
  containerRef: React.RefObject<HTMLElement>,
  revealed: number
) {
  const lastRevealedRef = React.useRef(0);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const frags = Array.from(
      container.querySelectorAll<HTMLElement>(".fragment")
    );
    if (!frags.length) {
      lastRevealedRef.current = revealed;
      return;
    }

    const ctx = gsap.context(() => {
      frags.forEach((f, idx) => {
        const shouldReveal = idx < revealed;
        const wasRevealed = idx < lastRevealedRef.current;
        f.classList.toggle("revealed", shouldReveal);
        if (shouldReveal && !wasRevealed) {
          gsap.fromTo(
            f,
            { autoAlpha: 0, y: 8, scale: 0.99 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.35,
              ease: "power3.out",
            }
          );
        }
      });
    }, container);

    lastRevealedRef.current = revealed;
    return () => ctx.revert();
  }, [revealed, containerRef]);
}
