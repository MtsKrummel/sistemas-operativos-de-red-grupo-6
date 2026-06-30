"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SlideWrapperProps {
  id: string;
  active: boolean;
  children: React.ReactNode;
  divider?: boolean;
}

/**
 * Wraps a slide in the .slide container. The entrance animation now comes
 * from CSS keyframes driven by the `.slide.active` toggle (matches the
 * original HTML deck exactly). GSAP is reserved for the trace bar and
 * fragment reveals.
 */
export function SlideWrapper({
  id,
  active,
  children,
  divider,
}: SlideWrapperProps) {
  return (
    <section
      data-slide-id={id}
      data-active={active ? "true" : "false"}
      data-no-deck-nav={active ? undefined : true}
      className={cn("slide", active && "active", divider && "divider-slide")}
    >
      {children}
    </section>
  );
}
