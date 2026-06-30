"use client";

import * as React from "react";

import { SLIDES } from "@/data/slides";
import { SlideWrapper } from "@/components/slides/slide-wrapper";
import { ParticleBackground } from "@/components/effects/particle-background";
import { Hud, TraceProgress } from "@/components/layout/hud";
import { FragHint } from "@/components/layout/frag-hint";
import { NavigationButtons } from "@/components/layout/navigation-buttons";
import { useSlideNavigation } from "@/hooks/use-slide-navigation";

export function DeckClient() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const total = SLIDES.length;

  const sectionRef = React.useRef<HTMLSpanElement>(null);
  const countRef = React.useRef<HTMLSpanElement>(null);
  const presenterRef = React.useRef<HTMLSpanElement>(null);
  const fillRef = React.useRef<HTMLDivElement>(null);
  const dotRef = React.useRef<HTMLDivElement>(null);
  const fragHintRef = React.useRef<HTMLDivElement>(null);

  const { next, prev, toggleFullscreen } = useSlideNavigation({
    slides: SLIDES,
    hudRefs: {
      section: sectionRef,
      count: countRef,
      presenter: presenterRef,
    },
    traceRefs: { fill: fillRef, dot: dotRef },
    fragHintRef,
    activeIdx,
    setActiveIdx,
  });

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-background text-foreground">
      <ParticleBackground />
      <TraceProgress fillRef={fillRef} dotRef={dotRef} />
      <Hud
        total={total}
        sectionRef={sectionRef}
        countRef={countRef}
        presenterRef={presenterRef}
      />

      <div
        id="deck"
        data-no-deck-nav
        className="absolute inset-0 z-[5]"
      >
        {SLIDES.map((slide, idx) => {
          const SlideCmp = slide.Component;
          return (
            <SlideWrapper
              key={slide.id}
              id={slide.id}
              active={activeIdx === idx}
              divider={slide.kind === "divider"}
            >
              <SlideCmp />
            </SlideWrapper>
          );
        })}
      </div>

      <FragHint ref={fragHintRef} />
      <NavigationButtons
        onPrev={prev}
        onNext={next}
        onFullscreen={toggleFullscreen}
      />
    </main>
  );
}
