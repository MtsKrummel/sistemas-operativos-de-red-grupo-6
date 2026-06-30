import * as React from "react";
import { cn } from "@/lib/utils";
import { PRESENTER_CLASS } from "@/lib/presenters";

const SECTIONS = [
  { num: "01", title: "Introducción", presenter: "Oris" as const },
  { num: "02", title: "Componentes de una Red", presenter: "Oris" as const },
  { num: "03", title: "Organización Arquitectónica", presenter: "Lolo" as const },
  { num: "04", title: "Sistemas Operativos Más Utilizados", presenter: "Lolo" as const },
  { num: "05", title: "Protocolos de Red", presenter: "Juan" as const },
  { num: "06", title: "Funciones del Sistema Operativo de Red", presenter: "Juan" as const },
  { num: "07", title: "Seguridad en Redes", presenter: "Vale" as const },
  { num: "08", title: "Ventajas y Desventajas", presenter: "Vale" as const },
  { num: "09", title: "Aplicaciones en la Vida Real", presenter: "Mati" as const },
  { num: "10", title: "Conclusión", presenter: "Mati" as const },
];

/**
 * Slide 01 · Temario / Indice.
 */
export function IndiceSlide() {
  return (
    <>
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Temario
      </div>
      <h2 className="title">Cómo vamos a exponer</h2>
      <div className="flex flex-col gap-2 max-w-[820px]">
        {SECTIONS.map(({ num, title, presenter }) => (
          <div
            key={num}
            className={cn(
              "flex items-center gap-5 p-4 border border-accent/10",
              "bg-[rgba(10,15,28,0.55)] backdrop-blur-md transition-all duration-300 relative",
              "hover:bg-accent/5 hover:border-accent/40 hover:translate-x-1.5",
              "hover:shadow-[0_0_16px_rgba(0,224,255,0.15)]",
              "[clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)]"
            )}
          >
            <span className="absolute top-0 left-0 h-full w-[2px] bg-accent/20 transition-colors group-hover:bg-accent" />
            <span className="font-mono text-[0.72rem] text-accent w-7 flex-shrink-0 tracking-[0.08em] font-medium [font-variant-numeric:tabular-nums]">
              {num}
            </span>
            <span className="flex-1 font-display text-[0.94rem] text-[var(--text-bright)] font-medium tracking-[-0.01em]">
              {title}
            </span>
            <span
              className={cn(
                "font-mono text-[0.64rem] px-3 py-1 border border-current uppercase tracking-[0.14em] flex-shrink-0 font-medium",
                PRESENTER_CLASS[presenter]
              )}
            >
              {presenter}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
