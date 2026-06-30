import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/lib/icons";
import {
  PlainList,
  ChipList,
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

export function ComponentesDivider() {
  return (
    <div className="relative">
      <DividerNumber num="02" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 02 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">
        Componentes de una Red
      </SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Oris" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Servidores, clientes, switches y routers
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Medios de transmisión y tarjetas de red
        </li>
      </ul>
    </div>
  );
}

interface TopologyNodeProps {
  icon: IconName;
  label: string;
}

function TopologyNode({ icon, label }: TopologyNodeProps) {
  return (
    <div className="card-target flex flex-col items-center gap-2 bg-[rgba(10,15,28,0.7)] border border-accent/10 p-4 min-w-[130px] text-center relative backdrop-blur-md transition-all duration-300 [clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)] hover:border-accent hover:shadow-[0_0_16px_rgba(0,224,255,0.25)]">
      <Icon
        name={icon}
        className="h-[26px] w-[26px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)]"
      />
      <span className="font-mono text-[0.7rem] text-[var(--text-bright)] tracking-[0.08em] font-medium uppercase">
        {label}
      </span>
    </div>
  );
}

function Vline() {
  return (
    <div className="w-[1.5px] h-8 bg-gradient-to-b from-accent/20 to-transparent" />
  );
}

export function ComponentesTopologia() {
  return (
    <>
      <SectionEyebrow>Componentes de una Red</SectionEyebrow>
      <SlideTitle>Cómo se conecta todo</SlideTitle>
      <div className="flex flex-col items-center gap-0 my-4">
        <TopologyNode icon="globe" label="Internet" />
        <div className="fragment flex flex-col items-center">
          <Vline />
          <TopologyNode icon="router" label="Router" />
        </div>
        <div className="fragment flex flex-col items-center">
          <Vline />
          <TopologyNode icon="router" label="Switch" />
        </div>
        <div
          className={cn(
            "fragment flex justify-center gap-10 pt-7 border-t-[1.5px] border-accent/20 w-4/5 mx-auto relative mt-2"
          )}
        >
          <TopologyNode icon="server" label="Servidor" />
          <TopologyNode icon="client" label="Cliente" />
          <TopologyNode icon="client" label="Cliente" />
        </div>
      </div>
      <p className="text-center text-[0.78rem] text-[var(--muted-2)] max-w-[660px] mx-auto font-mono tracking-[0.04em] mt-2">
        El router conecta la red a Internet; el switch dirige el tráfico
        interno solo al destinatario correspondiente.
      </p>
    </>
  );
}

interface ImgCardProps {
  src: string;
  label: string;
  desc: string;
}

function ImgCard({ src, label, desc }: ImgCardProps) {
  return (
    <div className="card-target bg-[rgba(10,15,28,0.55)] border border-accent/10 overflow-hidden flex flex-col transition-all duration-300 backdrop-blur-md [clip-path:polygon(10px_0,100%_0,100%_calc(100%_-_10px),calc(100%_-_10px)_100%,0_100%,0_10px)] hover:border-accent hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,224,255,0.15)]">
      <img
        src={src}
        alt={label}
        loading="lazy"
        className="w-full h-[260px] object-cover block transition-transform duration-500 ease-out"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />
      <div className="font-display text-[1.05rem] font-semibold text-[var(--text-bright)] tracking-[-0.01em] uppercase px-[1.15rem] pt-[0.95rem] pb-[0.4rem]">
        {label}
      </div>
      <div className="text-[0.9rem] text-muted leading-[1.6] px-[1.15rem] pb-5">
        {desc}
      </div>
    </div>
  );
}

export function ComponentesPiezas() {
  return (
    <>
      <SectionEyebrow>Componentes de una Red</SectionEyebrow>
      <SlideTitle>Qué hace cada pieza</SlideTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 max-w-[1280px]">
        <ImgCard
          src="img/servidor-rack-2.jpeg"
          label="Servidor"
          desc="Centraliza recursos y servicios para toda la red. Procesa las solicitudes de los clientes."
        />
        <ImgCard
          src="img/Asus-RT-BE58U-Wi-Fi-Router-(front)-Reviewer-Photo-SOURCE-Simon-Hill.png"
          label="Router"
          desc="Conecta redes distintas y elige la mejor ruta usando direcciones IP para llegar a Internet."
        />
        <ImgCard
          src="img/D-Link-DGS-108.webp"
          label="Switch"
          desc="Conecta dispositivos en una red local y dirige datos de forma inteligente al destino correcto."
        />
        <ImgCard
          src="img/dd6bdeb863b6b7dbcd2d8ad477f2fbff.jpg"
          label="Placa de red (NIC)"
          desc="Identifica cada equipo con una dirección MAC única y gestiona la conexión física o inalámbrica."
        />
        <ImgCard
          src="img/ClienteServidor.jpg"
          label="Clientes"
          desc="Equipos que consumen los servicios y recursos proporcionados por los servidores de la red."
        />
      </div>
      <ChipList
        items={[
          "Servidores — centralizan recursos",
          "Clientes — consumen servicios",
          "Fibra óptica — alta velocidad",
          "Par trenzado — Ethernet",
        ]}
      />
    </>
  );
}
