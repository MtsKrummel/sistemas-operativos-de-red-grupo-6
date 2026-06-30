"use client";

import * as React from "react";
import { gsap } from "gsap";
import { pad2 } from "@/lib/utils";
import type { SlideDefinition } from "@/types/slide";
import { PRESENTER_COLORS } from "@/types/slide";

interface UseSlideNavigationArgs {
  slides: SlideDefinition[];
  hudRefs: {
    section: React.RefObject<HTMLSpanElement>;
    count: React.RefObject<HTMLSpanElement>;
    presenter: React.RefObject<HTMLSpanElement>;
  };
  traceRefs: {
    fill: React.RefObject<HTMLDivElement>;
    dot: React.RefObject<HTMLDivElement>;
  };
  fragHintRef: React.RefObject<HTMLDivElement>;
  activeIdx: number;
  setActiveIdx: (i: number) => void;
}

interface UseSlideNavigationApi {
  next: () => void;
  prev: () => void;
  goTo: (i: number) => void;
  toggleFullscreen: () => void;
}

const CLICK_NAV_GUARD_MS = 350;

/**
 * Encapsulates the original deck controller. Each slide owns its fragment
 * count derived from its DOM; the hook only tracks current position and
 * the per-slide reveal counter.
 */
export function useSlideNavigation({
  slides,
  hudRefs,
  traceRefs,
  fragHintRef,
  activeIdx,
  setActiveIdx,
}: UseSlideNavigationArgs): UseSlideNavigationApi {
  const fragStateRef = React.useRef<Record<string, number>>({});
  const currentRef = React.useRef(activeIdx);
  currentRef.current = activeIdx;

  const applyFragments = React.useCallback(
    (idx: number) => {
      const slide = slides[idx];
      if (!slide) return;
      const root = document.querySelector<HTMLElement>(
        `[data-slide-id="${slide.id}"]`
      );
      if (!root) return;
      const frags = Array.from(
        root.querySelectorAll<HTMLElement>(".fragment")
      );
      const revealed = fragStateRef.current[slide.id] ?? 0;

      frags.forEach((f, fidx) => {
        const should = fidx < revealed;
        const was = f.classList.contains("revealed");
        f.classList.toggle("revealed", should);
        if (should && !was) {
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
    },
    [slides]
  );

  const updateFragHint = React.useCallback(
    (idx: number) => {
      const slide = slides[idx];
      if (!slide) return;
      const root = document.querySelector<HTMLElement>(
        `[data-slide-id="${slide.id}"]`
      );
      const node = fragHintRef.current;
      if (!root || !node) return;
      const frags = Array.from(
        root.querySelectorAll<HTMLElement>(".fragment")
      );
      if (!frags.length) {
        node.style.display = "none";
        node.innerHTML = "";
        return;
      }
      const revealed = fragStateRef.current[slide.id] ?? 0;
      node.style.display = "flex";
      node.innerHTML =
        frags
          .map(
            (_, fidx) =>
              `<span class="fdot ${fidx < revealed ? "on" : ""}"></span>`
          )
          .join("") +
        `<span class="flabel">${
          revealed < frags.length
            ? "clic para revelar el siguiente paso"
            : "paso a paso completo"
        }</span>`;
    },
    [slides, fragHintRef]
  );

  const refreshHud = React.useCallback(
    (idx: number) => {
      const total = slides.length;
      const slide = slides[idx];
      if (!slide) return;
      const sectionEl = hudRefs.section.current;
      if (sectionEl) sectionEl.textContent = slide.section;
      const countEl = hudRefs.count.current;
      if (countEl)
        countEl.textContent = `${pad2(idx + 1)} / ${String(total).padStart(
          2,
          "0"
        )}`;
      const presenterEl = hudRefs.presenter.current;
      if (presenterEl) {
        if (slide.presenter) {
          presenterEl.style.display = "inline-flex";
          presenterEl.textContent = slide.presenter;
          const c = PRESENTER_COLORS[slide.presenter] ?? "var(--muted)";
          presenterEl.style.color = c;
          presenterEl.style.borderColor = c;
        } else {
          presenterEl.style.display = "none";
        }
      }
      const pct = total > 1 ? (idx / (total - 1)) * 100 : 0;
      const fill = traceRefs.fill.current;
      const dot = traceRefs.dot.current;
      if (fill)
        gsap.to(fill, { width: pct + "%", duration: 0.6, ease: "power3.out" });
      if (dot)
        gsap.to(dot, { left: pct + "%", duration: 0.6, ease: "power3.out" });
    },
    [slides, hudRefs, traceRefs]
  );

  const renderActive = React.useCallback(
    (idx: number) => {
      applyFragments(idx);
      updateFragHint(idx);
      refreshHud(idx);
    },
    [applyFragments, updateFragHint, refreshHud]
  );

  const next = React.useCallback(() => {
    const idx = currentRef.current;
    const slide = slides[idx];
    if (!slide) return;
    const root = document.querySelector<HTMLElement>(
      `[data-slide-id="${slide.id}"]`
    );
    const frags = root
      ? Array.from(root.querySelectorAll<HTMLElement>(".fragment"))
      : [];
    const revealed = fragStateRef.current[slide.id] ?? 0;
    if (revealed < frags.length) {
      fragStateRef.current[slide.id] = revealed + 1;
      applyFragments(idx);
      updateFragHint(idx);
      return;
    }
    if (idx < slides.length - 1) {
      const nextIdx = idx + 1;
      fragStateRef.current[slides[nextIdx].id] = 0;
      setActiveIdx(nextIdx);
    }
  }, [slides, setActiveIdx, applyFragments, updateFragHint]);

  const prev = React.useCallback(() => {
    const idx = currentRef.current;
    const slide = slides[idx];
    if (!slide) return;
    const revealed = fragStateRef.current[slide.id] ?? 0;
    if (revealed > 0) {
      fragStateRef.current[slide.id] = revealed - 1;
      applyFragments(idx);
      updateFragHint(idx);
      return;
    }
    if (idx > 0) {
      const prevIdx = idx - 1;
      const target = slides[prevIdx];
      const root = document.querySelector<HTMLElement>(
        `[data-slide-id="${target.id}"]`
      );
      const total = root
        ? root.querySelectorAll<HTMLElement>(".fragment").length
        : 0;
      fragStateRef.current[target.id] = total;
      setActiveIdx(prevIdx);
    }
  }, [slides, setActiveIdx, applyFragments, updateFragHint]);

  const goTo = React.useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, i));
      const target = slides[clamped];
      const root = document.querySelector<HTMLElement>(
        `[data-slide-id="${target.id}"]`
      );
      const total = root
        ? root.querySelectorAll<HTMLElement>(".fragment").length
        : 0;
      fragStateRef.current[target.id] = total;
      setActiveIdx(clamped);
    },
    [slides, setActiveIdx]
  );

  const toggleFullscreen = React.useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Apply HUD/trace updates whenever the active index changes.
  React.useEffect(() => {
    renderActive(activeIdx);
  }, [activeIdx, renderActive]);

  // Mouse + keyboard navigation. A small debounce prevents accidental
  // double-clicks from skipping slides.
  React.useEffect(() => {
    let lastNavAt = 0;

    const canNavigate = () => {
      const now = Date.now();
      if (now - lastNavAt < CLICK_NAV_GUARD_MS) return false;
      lastNavAt = now;
      return true;
    };

    const onKey = (e: KeyboardEvent) => {
      if (
        ["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)
      ) {
        e.preventDefault();
        next();
      } else if (
        ["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)
      ) {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        goTo(0);
      } else if (e.key === "End") {
        goTo(slides.length - 1);
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      }
    };
    document.addEventListener("keydown", onKey);

    const onBodyClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("[data-no-deck-nav]") ||
        target?.closest("#prevBtn") ||
        target?.closest("#nextBtn") ||
        target?.closest("#fsBtn")
      ) {
        return;
      }
      // Mirror the original HTML: clicking anywhere outside the controls and
      // outside the deck container still navigates by half (left half = prev,
      // right half = next). Marking every interactive slide with the
      // data-no-deck-nav attribute so cards/timelines don't swallow the click.
      if (!canNavigate()) return;
      const x = e.clientX;
      const w = window.innerWidth;
      if (x > w / 2) next();
      else prev();
    };
    document.body.addEventListener("click", onBodyClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.removeEventListener("click", onBodyClick);
    };
  }, [next, prev, goTo, slides.length, toggleFullscreen]);

  return { next, prev, goTo, toggleFullscreen };
}
