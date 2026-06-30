import * as React from "react";
import { Icon, type IconName } from "@/lib/icons";
import { HudCard } from "@/components/slides/hud-card";
import {
  SectionEyebrow,
  SlideTitle,
  PresenterBadge,
} from "@/components/slides/slide-parts";
import { cn } from "@/lib/utils";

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

export function ConclusionDivider() {
  return (
    <div className="relative">
      <DividerNumber num="10" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 10 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">Conclusión</SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Mati" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Importancia e impacto tecnológico
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Futuro de las redes y tendencias actuales
        </li>
      </ul>
    </div>
  );
}

const CONCLUSION_CARDS = [
  {
    title: "Importancia",
    desc: "Los NOS dejaron de ser simples gestores de archivos compartidos: hoy sostienen la infraestructura que usan empresas, bancos, escuelas y servicios en la nube.",
    icon: "check" as IconName,
  },
  {
    title: "Impacto tecnológico",
    desc: "Permitieron pasar de computadoras aisladas a una economía digital interconectada, donde la información se comparte y procesa en tiempo real.",
    icon: "layers" as IconName,
  },
  {
    title: "Futuro de las redes",
    desc: "Las redes definidas por software (SDN) centralizarán el control en controladores programables, y la computación en el borde acercará el procesamiento a los dispositivos finales.",
    icon: "globe" as IconName,
  },
  {
    title: "Tendencias actuales",
    desc: "Automatización con inteligencia artificial, arquitecturas Zero Trust y mayor adopción de IPv6 marcan el rumbo de las redes de los próximos años.",
    icon: "radio" as IconName,
  },
];

export function ConclusionResumen() {
  return (
    <>
      <SectionEyebrow>Cierre</SectionEyebrow>
      <SlideTitle>Lo que nos llevamos de este trabajo</SlideTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CONCLUSION_CARDS.map((c) => (
          <HudCard key={c.title}>
            <Icon
              name={c.icon}
              className="h-8 w-8 text-accent mb-4 drop-shadow-[0_0_6px_rgba(0,224,255,0.4)]"
            />
            <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-1.5 tracking-[-0.015em]">
              {c.title}
            </h3>
            <p className="text-[0.9rem] text-muted leading-[1.62]">
              {c.desc}
            </p>
          </HudCard>
        ))}
      </div>
      <p className="slide-closing">
        Las redes son invisibles para el usuario final — pero sin ellas, el
        mundo digital tal como lo conocemos simplemente dejaría de existir.
      </p>
    </>
  );
}

export function ReferenciasSlide() {
  return (
    <>
      <SectionEyebrow>Bonus</SectionEyebrow>
      <SlideTitle>Referencias</SlideTitle>
      <div className="flex flex-col gap-4 max-w-[820px]">
        {[
          {
            n: "[1]",
            title: "Academia.edu",
            desc: '"Introducción a los sistemas operativos en red", 2018.',
          },
          {
            n: "[2]",
            title: "ActiveDirectoryPro",
            desc: '"What is Active Directory and How Does It Work?"',
          },
          {
            n: "[3]",
            title: "Labsmac",
            desc: '"Introducción: ¿qué es Samba y algo de SMB/CIFS?"',
          },
          {
            n: "[4]",
            title: "Universitat Oberta de Catalunya",
            desc: '"Redes de computadores", alojado por la Universidad de León.',
          },
        ].map((ref) => (
          <div
            key={ref.n}
            className={cn(
              "flex gap-5 items-start p-4 bg-[rgba(10,15,28,0.55)] border border-accent/10 transition-colors duration-200",
              "[clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)]",
              "hover:border-accent hover:shadow-[0_0_14px_rgba(0,224,255,0.15)]"
            )}
          >
            <span
              className="font-mono text-accent text-[0.82rem] min-w-[1.8rem] font-semibold text-glow-cyan"
            >
              {ref.n}
            </span>
            <p className="text-[0.88rem] text-muted leading-[1.6]">
              <b className="text-[var(--text-bright)] font-semibold">
                {ref.title}
              </b>{" "}
              — {ref.desc}
            </p>
          </div>
        ))}
      </div>
      <footer className="mt-8 font-mono text-[0.7rem] text-[var(--muted-2)] tracking-[0.14em] uppercase flex items-center gap-2.5">
        <span className="text-accent">{">>"}</span>
        Fin de la presentación · Gracias
      </footer>
    </>
  );
}
