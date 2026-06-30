import * as React from "react";
import { Icon } from "@/lib/icons";
import { HudCard } from "@/components/slides/hud-card";
import {
  TimelineStep,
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

export function ProtocolosDivider() {
  return (
    <div className="relative">
      <DividerNumber num="05" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 05 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">Protocolos de Red</SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Juan" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[12px] w-[12px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          TCP/IP — la base de toda comunicación en Internet
        </li>
        <li>
          <Icon
            name="check"
            className="h-[12px] w-[12px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          DNS — traducción de nombres a direcciones IP
        </li>
        <li>
          <Icon
            name="check"
            className="h-[12px] w-[12px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          DHCP — asignación automática de configuración de red
        </li>
      </ul>
    </div>
  );
}

function ProtoCard({
  src,
  alt,
  title,
  desc,
}: {
  src: string;
  alt: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="fragment flex flex-col gap-4">
      <div className="bg-[linear-gradient(180deg,rgba(10,15,28,0.7),rgba(7,10,20,0.5))] border border-accent/10 p-5 h-[560px] w-full flex items-center justify-center backdrop-blur-md overflow-hidden [clip-path:polygon(12px_0,100%_0,100%_calc(100%_-_12px),calc(100%_-_12px)_100%,0_100%,0_12px)]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-[600px] object-contain"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
      <div className="font-display text-[1.15rem] font-semibold text-[var(--text-bright)] text-center tracking-[-0.01em] uppercase">
        {title}
      </div>
      <div className="text-[0.92rem] text-muted leading-[1.6] text-center">
        {desc}
      </div>
    </div>
  );
}

export function ProtocolosPilares() {
  return (
    <>
      <SectionEyebrow>Protocolos de Red</SectionEyebrow>
      <SlideTitle>Los tres pilares de la comunicación en red</SlideTitle>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <ProtoCard
          src="img/image-19-1024x577.webp"
          alt="TCP/IP"
          title="TCP/IP"
          desc="La base de Internet: IP identifica cada dispositivo y TCP garantiza que los datos lleguen completos y en orden."
        />
        <ProtoCard
          src="img/que-es-dns-1024x512.png"
          alt="DNS"
          title="DNS"
          desc="Traduce nombres de dominio (como google.com) a direcciones IP, para no memorizar números."
        />
        <ProtoCard
          src="img/dhcp-process.jpg"
          alt="DHCP"
          title="DHCP"
          desc="Asigna automáticamente direcciones IP a los dispositivos que se conectan a la red."
        />
      </div>
    </>
  );
}

export function ProtocolosDhcp() {
  return (
    <>
      <SectionEyebrow>Protocolos de Red · DHCP a fondo</SectionEyebrow>
      <SlideTitle>Direccionamiento automático: DHCP</SlideTitle>
      <div className="relative pl-[3.4rem] max-w-[760px]">
        <TimelineStep
          n="1"
          actor="Discover"
          title="Descubrimiento"
          desc="El cliente emite un paquete en difusión (broadcast) buscando servidores DHCP activos en la red."
        />
        <TimelineStep
          n="2"
          actor="Offer"
          title="Oferta"
          desc="Los servidores responden con una IP disponible, máscara de subred, gateway y servidores DNS."
        />
        <TimelineStep
          n="3"
          actor="Request"
          title="Solicitud"
          desc="El cliente acepta los parámetros mediante una nueva difusión, notificando a los demás servidores que liberen su oferta."
        />
        <TimelineStep
          n="4"
          actor="Acknowledge"
          title="Confirmación"
          desc="El servidor seleccionado confirma la asignación y fija un tiempo límite de concesión (lease time)."
          hideLine
        />
      </div>
      <HudCard className="fragment mt-7 max-w-[680px]">
        <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
          DNS, en este mismo proceso
        </h3>
        <p className="text-[0.9rem] text-muted leading-[1.62]">
          Antes de autenticar o acceder a un recurso, el equipo consulta
          registros SRV que resuelven la IP de los controladores de dominio
          que ejecutan LDAP y Kerberos.
        </p>
      </HudCard>
    </>
  );
}
