"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface NavigationButtonsProps {
  onPrev: () => void;
  onNext: () => void;
  onFullscreen: () => void;
}

export function NavigationButtons({
  onPrev,
  onNext,
  onFullscreen,
}: NavigationButtonsProps) {
  return (
    <>
      <Button
        id="prevBtn"
        aria-label="Anterior"
        variant="outline"
        size="icon"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className={cn(
          "fixed top-1/2 -translate-y-1/2 left-[18px] z-[45]",
          "w-12 h-12 text-xl font-light bg-[rgba(4,6,13,0.7)]",
          "border-accent/20 text-accent backdrop-blur-md",
          "hover:bg-accent/10 hover:border-accent hover:text-[#66f5ff]",
          "hover:shadow-[0_0_20px_rgba(0,224,255,0.35),inset_0_0_12px_rgba(0,224,255,0.1)]",
          "[clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)]",
          "rounded-none"
        )}
      >
        <Icon name="chevLeft" className="h-5 w-5" />
      </Button>
      <Button
        id="nextBtn"
        aria-label="Siguiente"
        variant="outline"
        size="icon"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className={cn(
          "fixed top-1/2 -translate-y-1/2 right-[18px] z-[45]",
          "w-12 h-12 text-xl font-light bg-[rgba(4,6,13,0.7)]",
          "border-accent/20 text-accent backdrop-blur-md",
          "hover:bg-accent/10 hover:border-accent hover:text-[#66f5ff]",
          "hover:shadow-[0_0_20px_rgba(0,224,255,0.35),inset_0_0_12px_rgba(0,224,255,0.1)]",
          "[clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)]",
          "rounded-none"
        )}
      >
        <Icon name="chevRight" className="h-5 w-5" />
      </Button>
      <Button
        id="fsBtn"
        aria-label="Pantalla completa"
        title="Pantalla completa"
        variant="outline"
        size="icon"
        onClick={(e) => {
          e.stopPropagation();
          onFullscreen();
        }}
        className={cn(
          "fixed bottom-4 right-[18px] z-[45]",
          "w-9 h-9 bg-[rgba(4,6,13,0.7)] text-[var(--muted-2)]",
          "border-accent/10 backdrop-blur-md",
          "hover:text-accent hover:border-accent hover:shadow-[0_0_14px_rgba(0,224,255,0.3)]",
          "[clip-path:polygon(6px_0,100%_0,100%_calc(100%_-_6px),calc(100%_-_6px)_100%,0_100%,0_6px)]",
          "rounded-none"
        )}
      >
        <Icon name="expand" className="h-4 w-4" />
      </Button>
    </>
  );
}
