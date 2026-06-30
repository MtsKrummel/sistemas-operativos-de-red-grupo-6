import type { ComponentType } from "react";
import type { PresenterName } from "@/lib/presenters";

export type SlideKind = "divider" | "content";

export interface SlideDefinition {
  /** Unique key used by the deck controller. */
  id: string;
  /** Section grouping shown in the HUD (e.g. "Introducción"). */
  section: string;
  /** Optional presenter badge. */
  presenter?: PresenterName;
  /** Visual kind, used to apply different slide layouts. */
  kind?: SlideKind;
  /** React component that renders the slide body. */
  Component: ComponentType;
}

export const PRESENTER_COLORS: Record<PresenterName, string> = {
  Oris: "var(--c1)",
  Lolo: "var(--c2)",
  Juan: "var(--c3)",
  Vale: "var(--c4)",
  Mati: "var(--c5)",
};
