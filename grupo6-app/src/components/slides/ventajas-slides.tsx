import * as React from "react";
import { Icon } from "@/lib/icons";
import {
  SectionEyebrow,
  SlideTitle,
  PresenterBadge,
} from "@/components/slides/slide-parts";

function DividerNumber({ num }: { num: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none select-none absolute top-[8vh] right-[9vw] font-display font-bold leading-none z-0 [font-size:clamp(5rem,13vw,10rem)] [letter-spacing:-0.05em] [color:transparent] [-webkit-text-stroke:1px_rgba(0,224,255,0.18)] [font-variant-numeric:tabular-nums]"
    >
      {num}
    </div>
  );
}

export function VentajasDivider() {
  return (
    <div className="relative">
      <DividerNumber num="08" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 08 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">
        Ventajas y Desventajas
      </SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Vale" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Centralización, seguridad, escalabilidad y compartición de recursos
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Costos, dependencia del servidor, complejidad y mantenimiento
        </li>
      </ul>
    </div>
  );
}

export function VentajasBalance() {
  return (
    <>
      <SectionEyebrow>Ventajas y Desventajas</SectionEyebrow>
      <SlideTitle>El balance de un sistema operativo de red</SlideTitle>
      <div className="procon">
        <div className="fragment pro">
          <h4 style={{ color: "hsl(var(--accent))" }}>Ventajas</h4>
          <ul>
            <ProItem>
              <b>Centralización</b> — administrar todo desde un mismo lugar
            </ProItem>
            <ProItem>
              <b>Seguridad</b> — políticas y permisos aplicados de forma
              uniforme
            </ProItem>
            <ProItem>
              <b>Escalabilidad</b> — incorporar equipos sin rehacer la red
            </ProItem>
            <ProItem>
              <b>Compartición de recursos</b> — archivos, impresoras y
              servicios para todos
            </ProItem>
          </ul>
        </div>
        <div className="fragment con">
          <h4 style={{ color: "hsl(var(--warn))" }}>Desventajas</h4>
          <ul>
            <ConItem>
              <b>Costos</b> — hardware, licencias y soporte especializado
            </ConItem>
            <ConItem>
              <b>Dependencia del servidor</b> — si falla, afecta a toda la red
            </ConItem>
            <ConItem>
              <b>Complejidad</b> — requiere planificación y personal capacitado
            </ConItem>
            <ConItem>
              <b>Mantenimiento constante</b> — actualizaciones y monitoreo
              permanentes
            </ConItem>
          </ul>
        </div>
      </div>
    </>
  );
}

function ProItem({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <Icon
        name="check"
        className="ic h-4 w-4 text-[hsl(var(--success))] [filter:drop-shadow(0_0_4px_rgba(0,255,157,0.5))] flex-shrink-0 mt-1"
      />
      {children}
    </li>
  );
}

function ConItem({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <Icon
        name="x"
        className="ic h-4 w-4 text-[hsl(var(--warn))] [filter:drop-shadow(0_0_4px_rgba(255,181,71,0.45))] flex-shrink-0 mt-1"
      />
      {children}
    </li>
  );
}
