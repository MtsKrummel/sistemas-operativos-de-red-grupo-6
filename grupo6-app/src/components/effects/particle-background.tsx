"use client";

import * as React from "react";
import { useThreeBackground } from "@/hooks/use-three-background";

/**
 * Full-bleed Three.js particle network, fixed behind the deck.
 * The canvas is created empty; the hook attaches the renderer to it.
 */
export function ParticleBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  useThreeBackground(canvasRef);
  return (
    <canvas
      ref={canvasRef}
      id="three-bg"
      className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none opacity-55 [mix-blend-mode:screen]"
    />
  );
}
