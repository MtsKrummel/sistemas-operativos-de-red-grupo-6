import * as React from "react";

/**
 * Slide 00 · Portada.
 */
export function PortadaSlide() {
  return (
    <>
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Trabajo práctico · Redes y Sistemas Operativos
      </div>
      <h1
        className="title font-display font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--text-bright)] mb-4 max-w-[940px] [text-shadow:0_0_30px_rgba(0,224,255,0.08)]"
        style={{ fontSize: "clamp(2.2rem, 5.5vw, 4rem)" }}
      >
        Sistemas Operativos
        <br />
        <b className="text-accent [text-shadow:0_0_24px_rgba(0,224,255,0.4)]">
          de Red
        </b>
      </h1>
      <p
        className="lead text-muted max-w-[720px] mb-8 leading-[1.7]"
        style={{ fontSize: "1.1rem" }}
      >
        Cómo un conjunto de protocolos y servicios coordina, comparte y
        protege los recursos de una infraestructura conectada.
      </p>
      <div
        className="flex flex-wrap gap-3 mt-8 max-w-[780px]"
        data-testid="authors"
      >
        {[
          ["de Figueroa, Oriana", "Oris"],
          ["Navarro Yapur, Gonzalo", "Lolo"],
          ["Pantano Córdoba, Juan Manuel", "Juan"],
          ["Lezcano, Valentino", "Vale"],
          ["Krummel, Matías", "Mati"],
        ].map(([name, nick]) => (
          <span
            key={nick}
            className="font-mono text-[0.78rem] text-muted border border-accent/10 bg-[rgba(10,15,28,0.6)] px-4 py-2 tracking-[0.04em] transition-all duration-200 hover:text-[var(--text-bright)] hover:border-accent/30 hover:shadow-[0_0_12px_rgba(0,224,255,0.2)]"
          >
            {name} — <b className="text-accent">{nick}</b>
          </span>
        ))}
      </div>
      <div className="font-mono text-[0.82rem] text-[var(--muted-2)] mt-12 tracking-[0.12em] uppercase flex items-center gap-2.5">
        <span className="text-accent">{">"}</span>
        usá las flechas del teclado o hacé clic para avanzar
      </div>
    </>
  );
}
