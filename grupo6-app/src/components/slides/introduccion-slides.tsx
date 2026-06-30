import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/lib/icons";
import { HudCard } from "@/components/slides/hud-card";
import {
  PlainList,
  ChipList,
  SectionEyebrow,
  SlideTitle,
  SlideLead,
  PresenterBadge,
} from "@/components/slides/slide-parts";

const PROBLEMAS: Array<{ text: string; icon: IconName }> = [
  { text: "No permitían compartir recursos entre equipos", icon: "x" },
  {
    text: "La comunicación entre computadoras era limitada o inexistente",
    icon: "x",
  },
  { text: "La administración de usuarios era puramente local", icon: "x" },
  { text: "La seguridad era básica y poco eficiente", icon: "x" },
  {
    text: "Las redes crecían más rápido de lo que se podían gestionar",
    icon: "x",
  },
];

const OBJETIVOS: Array<{ title: string; desc: string; icon: IconName }> = [
  {
    title: "Compartir recursos",
    desc: "Entre todos los usuarios de la red.",
    icon: "fileshare",
  },
  {
    title: "Administrar usuarios",
    desc: "Y sus permisos de acceso.",
    icon: "users",
  },
  {
    title: "Garantizar seguridad",
    desc: "De la información que circula.",
    icon: "shield",
  },
  {
    title: "Facilitar comunicación",
    desc: "Entre dispositivos conectados.",
    icon: "cable",
  },
  {
    title: "Centralizar administración",
    desc: "De toda la red.",
    icon: "server",
  },
  {
    title: "Mejorar disponibilidad",
    desc: "Y confiabilidad de los servicios.",
    icon: "clock",
  },
  {
    title: "Optimizar recursos",
    desc: "Informáticos disponibles.",
    icon: "layers",
  },
];

const POR_QUE_IMPORTA: Array<{ text: string; icon: IconName }> = [
  { text: "Compartir información de manera rápida y segura", icon: "check" },
  {
    text: "Administrar grandes cantidades de usuarios y dispositivos",
    icon: "check",
  },
  {
    text: "Mantener servicios web, correo electrónico y bases de datos",
    icon: "check",
  },
  { text: "Facilitar el trabajo colaborativo", icon: "check" },
  {
    text: "Garantizar la continuidad de los servicios empresariales",
    icon: "check",
  },
];

function DividerNumber({ num }: { num: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none select-none absolute top-[8vh] right-[9vw]",
        "font-display font-bold leading-none z-0",
        "[font-size:clamp(5rem,13vw,10rem)] [letter-spacing:-0.05em]",
        "[color:transparent] [-webkit-text-stroke:1px_rgba(0,224,255,0.18)]",
        "[font-variant-numeric:tabular-nums]"
      )}
    >
      {num}
    </div>
  );
}

export function IntroduccionDivider() {
  return (
    <div className="relative">
      <DividerNumber num="01" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 01 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">Introducción</SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Oris" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Problemas con los primeros sistemas operativos
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          ¿Qué es un sistema operativo de red?
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Objetivos principales
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Diferencia con un sistema operativo tradicional
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Importancia en la actualidad
        </li>
      </ul>
    </div>
  );
}

export function IntroduccionProblema() {
  return (
    <>
      <SectionEyebrow>Introducción</SectionEyebrow>
      <SlideTitle>El problema de partida</SlideTitle>
      <SlideLead>
        Los primeros sistemas operativos se diseñaron para una única
        computadora. Cuando empezaron a conectarse entre sí, sus límites se
        hicieron evidentes:
      </SlideLead>
      <PlainList items={PROBLEMAS} />
      <p className="slide-closing">
        Estas limitaciones impulsaron el desarrollo de sistemas operativos
        capaces de administrar entornos de red completos.
      </p>
    </>
  );
}

export function IntroduccionQueEs() {
  return (
    <>
      <SectionEyebrow>Introducción</SectionEyebrow>
      <SlideTitle>¿Qué es un Sistema Operativo de Red?</SlideTitle>
      <SlideLead>
        Un{" "}
        <b className="text-[var(--text-bright)] font-semibold">
          Network Operating System (NOS)
        </b>{" "}
        es un software que administra los recursos y servicios de una red
        informática. Su función principal es permitir la comunicación entre
        dispositivos y facilitar el acceso compartido a archivos, impresoras,
        bases de datos y aplicaciones.
      </SlideLead>
      <ChipList
        items={["Windows Server", "Ubuntu Server", "Red Hat Enterprise Linux"]}
      />
    </>
  );
}

export function IntroduccionObjetivos() {
  return (
    <>
      <SectionEyebrow>Introducción</SectionEyebrow>
      <SlideTitle>Objetivos principales</SlideTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-[1240px]">
        {OBJETIVOS.map((o) => (
          <HudCard key={o.title} className="card-target">
            <Icon
              name={o.icon}
              className="h-8 w-8 text-accent mb-4 drop-shadow-[0_0_6px_rgba(0,224,255,0.4)]"
            />
            <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-1.5 tracking-[-0.015em]">
              {o.title}
            </h3>
            <p className="text-[0.9rem] text-muted leading-[1.62]">
              {o.desc}
            </p>
          </HudCard>
        ))}
      </div>
    </>
  );
}

export function IntroduccionDiferencia() {
  return (
    <>
      <SectionEyebrow>Introducción</SectionEyebrow>
      <SlideTitle>¿En qué se diferencia de un SO tradicional?</SlideTitle>
      <div
        className={cn(
          "grid grid-cols-1 md:grid-cols-2 border border-accent/10 overflow-hidden max-w-[1140px]",
          "backdrop-blur-md [clip-path:polygon(14px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%,0_14px)]"
        )}
      >
        <div className="fragment p-8 relative bg-[linear-gradient(180deg,rgba(0,224,255,0.04),transparent)] md:border-r border-accent/10">
          <h4 className="font-display text-[1.08rem] font-semibold mb-4 flex items-center gap-2 tracking-[-0.01em] text-[var(--text-bright)]">
            <span className="h-1.5 w-1.5 bg-accent [box-shadow:0_0_8px_var(--accent-glow)]" />
            SO tradicional
          </h4>
          <ul className="flex flex-col gap-2 list-none">
            {[
              "Administra los recursos de una sola computadora",
              "Pensado para un usuario (o pocos) a la vez",
              "Gestiona recursos locales: CPU, memoria, disco",
              "No depende de una red para funcionar",
            ].map((item) => (
              <li
                key={item}
                className="text-[0.92rem] text-[var(--text)] leading-[1.55] relative pl-4 before:content-['▸'] before:absolute before:left-0 before:text-[var(--muted-2)] before:text-[0.8rem] before:top-[0.15rem]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="fragment p-8 relative bg-[linear-gradient(180deg,rgba(255,181,71,0.03),transparent)]">
          <h4 className="font-display text-[1.08rem] font-semibold mb-4 flex items-center gap-2 tracking-[-0.01em] text-[var(--text-bright)]">
            <span className="h-1.5 w-1.5 bg-[hsl(var(--warn))] [box-shadow:0_0_8px_rgba(255,181,71,0.45)]" />
            Sistema operativo de red
          </h4>
          <ul className="flex flex-col gap-2 list-none">
            {[
              "Coordina múltiples equipos conectados entre sí",
              "Administra usuarios y permisos de forma centralizada",
              "Comparte recursos entre toda la red",
              "Se apoya en protocolos de comunicación",
            ].map((item) => (
              <li
                key={item}
                className="text-[0.92rem] text-[var(--text)] leading-[1.55] relative pl-4 before:content-['▸'] before:absolute before:left-0 before:text-[var(--muted-2)] before:text-[0.8rem] before:top-[0.15rem]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export function IntroduccionImportancia() {
  return (
    <>
      <SectionEyebrow>Introducción</SectionEyebrow>
      <SlideTitle>Por qué importa hoy</SlideTitle>
      <SlideLead>
        El crecimiento de Internet, la nube y las organizaciones conectadas
        hicieron a los NOS esenciales para:
      </SlideLead>
      <PlainList items={POR_QUE_IMPORTA} />
      <p className="slide-closing">
        Sin ellos sería muy difícil gestionar la infraestructura que usan
        empresas, universidades, organismos gubernamentales y servicios en
        línea.
      </p>
    </>
  );
}
