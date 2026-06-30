import * as React from "react";
import { Icon } from "@/lib/icons";
import {
  MatrixTable,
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

export function OrganizacionDivider() {
  return (
    <div className="relative">
      <DividerNumber num="03" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 03 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">
        Organización Arquitectónica
      </SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Lolo" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Cliente-Servidor — características, ventajas y desventajas
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Peer-to-Peer (P2P) — características, ventajas y desventajas
        </li>
      </ul>
    </div>
  );
}

function ProConList({
  pros,
  cons,
}: {
  pros: string[];
  cons: string[];
}) {
  return (
    <div className="grid grid-cols-1 gap-3">
      <div
        className="procon pro fragment"
        style={{ gridTemplateColumns: "1fr" }}
      >
        <h4 style={{ color: "hsl(var(--accent))" }}>Ventajas</h4>
        <ul>
          {pros.map((p) => (
            <li key={p}>
              <Icon
                name="check"
                className="ic h-4 w-4 text-[hsl(var(--success))] [filter:drop-shadow(0_0_4px_rgba(0,255,157,0.5))] flex-shrink-0 mt-1"
              />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div
        className="procon con fragment"
        style={{ gridTemplateColumns: "1fr" }}
      >
        <h4 style={{ color: "hsl(var(--warn))" }}>Desventajas</h4>
        <ul>
          {cons.map((c) => (
            <li key={c}>
              <Icon
                name="x"
                className="ic h-4 w-4 text-[hsl(var(--warn))] [filter:drop-shadow(0_0_4px_rgba(255,181,71,0.45))] flex-shrink-0 mt-1"
              />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function DiagramFrame({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <div className="flex-1 min-h-[420px] flex flex-col gap-3">
      <div
        className="relative flex-1 bg-[rgba(10,15,28,0.55)] border border-accent/10 backdrop-blur-md flex items-center justify-center overflow-hidden [clip-path:polygon(14px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%,0_14px)] group"
        style={{
          boxShadow: "inset 0 0 30px rgba(0, 0, 0, 0.25)",
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 w-[30px] h-px bg-accent [box-shadow:0_0_6px_var(--accent-glow)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-0 w-[30px] h-px bg-accent [box-shadow:0_0_6px_var(--accent-glow)]"
        />
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--muted-2)] text-center">
        {label}
      </p>
    </div>
  );
}

export function ClienteServidorSlide() {
  return (
    <>
      <SectionEyebrow>Organización Arquitectónica</SectionEyebrow>
      <SlideTitle>Cliente-Servidor</SlideTitle>
      <div className="flex gap-8 items-center max-w-[1240px]">
        <div className="flex-1 min-w-[300px]">
          <p
            className="lead"
            style={{
              fontSize: "0.95rem",
              marginBottom: "1rem",
              color: "hsl(var(--muted))",
              lineHeight: 1.55,
            }}
          >
            Existe una clara distinción de roles: uno o más servidores
            centralizados ofrecen recursos y servicios; los clientes realizan
            solicitudes y consumen esos servicios. La administración de
            usuarios, permisos y seguridad se gestiona de forma centralizada.
          </p>
          <ProConList
            pros={[
              "Seguridad centralizada y eficiente",
              "Mejor rendimiento con muchos usuarios",
            ]}
            cons={[
              "Si el servidor falla, afecta a toda la red",
              "Costo elevado (hardware y licencias)",
            ]}
          />
        </div>
        <DiagramFrame
          src="img/client-server.gif"
          alt="Animación cliente-servidor"
          label="Diagrama animado · Cliente → Servidor → Cliente"
        />
      </div>
    </>
  );
}

export function P2pSlide() {
  return (
    <>
      <SectionEyebrow>Organización Arquitectónica</SectionEyebrow>
      <SlideTitle>Peer-to-Peer (P2P)</SlideTitle>
      <div className="flex gap-8 items-center max-w-[1240px]">
        <div className="flex-1 min-w-[300px]">
          <p
            className="lead"
            style={{
              fontSize: "0.95rem",
              marginBottom: "1rem",
              color: "hsl(var(--muted))",
              lineHeight: 1.55,
            }}
          >
            No existe un servidor central: cada dispositivo actúa
            simultáneamente como cliente y servidor, compartiendo sus propios
            recursos directamente con los demás. Todos los nodos tienen igual
            jerarquía dentro de la red.
          </p>
          <ProConList
            pros={[
              "Costo de implementación muy bajo",
              "Si un nodo falla, los demás siguen operando",
            ]}
            cons={[
              "Difícil de administrar y asegurar",
              "El rendimiento se degrada con más nodos",
            ]}
          />
        </div>
        <DiagramFrame
          src="img/https___dev-to-uploads.s3.amazonaws.com_uploads_articles_2r66adm6ewigb9g79vpc.webp"
          alt="Diagrama peer-to-peer"
          label="Diagrama · Cada nodo par intercambia recursos con todos"
        />
      </div>
    </>
  );
}

export function OrganizacionComparativa() {
  return (
    <>
      <SectionEyebrow>Organización Arquitectónica</SectionEyebrow>
      <SlideTitle>Resumen comparativo</SlideTitle>
      <MatrixTable
        head={{
          label: "Criterio",
          cols: ["Cliente-Servidor", "Peer-to-Peer (P2P)"],
        }}
        rows={[
          {
            label: "Estructura",
            cells: [
              "Roles diferenciados: servidor centralizado + clientes",
              "Todos los nodos son iguales: cliente y servidor a la vez",
            ],
          },
          {
            label: "Administración",
            cells: [
              "Centralizada en el servidor",
              "Cada nodo administra sus propios recursos",
            ],
          },
          {
            label: "Escalabilidad",
            cells: [
              "Alta: soporta muchos usuarios simultáneos",
              "Baja: el rendimiento se degrada con más nodos",
            ],
          },
          {
            label: "Costo",
            cells: [
              "Hardware especializado y licencias",
              "Muy bajo, sin servidor dedicado",
            ],
          },
          {
            label: "Punto único de falla",
            cells: [
              "Sí: si cae el servidor, afecta a toda la red",
              "No: los demás nodos siguen operando",
            ],
          },
          {
            label: "Casos de uso",
            cells: [
              "Empresas, universidades, bancos",
              "Redes domésticas, oficinas chicas, BitTorrent",
            ],
          },
        ]}
      />
    </>
  );
}
