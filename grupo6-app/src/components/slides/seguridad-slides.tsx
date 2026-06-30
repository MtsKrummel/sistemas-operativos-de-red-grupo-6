import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/lib/icons";
import {
  MatrixTable,
  SectionEyebrow,
  SlideTitle,
  SlideLead,
  PresenterBadge,
} from "@/components/slides/slide-parts";
import {
  HudCard,
  HudCardLine,
  HudCardCorner,
} from "@/components/slides/hud-card";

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

export function SeguridadDivider() {
  return (
    <div className="relative">
      <DividerNumber num="07" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 07 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">Seguridad en Redes</SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Vale" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Autenticación, firewalls y cifrado de datos
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Antivirus, copias de seguridad y control de accesos
        </li>
      </ul>
    </div>
  );
}

const FRENTES = [
  {
    title: "Autenticación",
    desc: "Verificar que cada usuario o equipo es realmente quien dice ser.",
    icon: "key" as IconName,
  },
  {
    title: "Firewalls",
    desc: "Filtran el tráfico que entra y sale de la red según reglas definidas.",
    icon: "shield" as IconName,
  },
  {
    title: "Cifrado de datos",
    desc: "Vuelven ilegible la información para quien no tenga la clave correcta.",
    icon: "lock" as IconName,
  },
  {
    title: "Antivirus",
    desc: "Detectan, bloquean y eliminan software malicioso.",
    icon: "shieldcheck" as IconName,
  },
  {
    title: "Copias de seguridad",
    desc: "Permiten recuperar la información ante un fallo, ataque o error humano.",
    icon: "backup" as IconName,
  },
  {
    title: "Control de accesos",
    desc: "Limitan qué puede entrar, salir o moverse dentro de la red.",
    icon: "users" as IconName,
  },
];

export function SeguridadFrentes() {
  return (
    <>
      <SectionEyebrow>Seguridad en Redes</SectionEyebrow>
      <SlideTitle>Seis frentes para defender la red</SlideTitle>
      <SlideLead>
        La seguridad en redes busca garantizar privacidad, integridad,
        disponibilidad y autenticidad de la información. Estas son las
        herramientas que la hacen posible:
      </SlideLead>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FRENTES.map((f) => (
          <HudCard key={f.title}>
            <Icon
              name={f.icon}
              className="h-8 w-8 text-accent mb-4 drop-shadow-[0_0_6px_rgba(0,224,255,0.4)]"
            />
            <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-1.5 tracking-[-0.015em]">
              {f.title}
            </h3>
            <p className="text-[0.9rem] text-muted leading-[1.62]">
              {f.desc}
            </p>
          </HudCard>
        ))}
      </div>
    </>
  );
}

function ExampleCallout({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mt-3 text-[0.8rem] text-muted py-2 px-3"
      style={{
        background: "rgba(0, 0, 0, 0.35)",
        borderLeft: "2px solid rgba(0, 224, 255, 0.18)",
        fontFamily: "var(--font-mono)",
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </p>
  );
}

export function SeguridadPasivosVsActivos() {
  return (
    <>
      <SectionEyebrow>Seguridad en Redes · Amenazas</SectionEyebrow>
      <SlideTitle>Ataques pasivos vs. activos</SlideTitle>
      <div
        className={cn(
          "grid grid-cols-1 md:grid-cols-2 border border-accent/10 overflow-hidden max-w-[1140px]",
          "backdrop-blur-md [clip-path:polygon(14px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%,0_14px)]"
        )}
      >
        <div className="fragment p-8 relative bg-[linear-gradient(180deg,rgba(0,224,255,0.04),transparent)] md:border-r border-accent/10">
          <h4 className="font-display text-[1.08rem] font-semibold mb-4 flex items-center gap-2 tracking-[-0.01em] text-[var(--text-bright)]">
            <span className="h-1.5 w-1.5 bg-accent [box-shadow:0_0_8px_var(--accent-glow)]" />
            Pasivos — observan sin alterar
          </h4>
          <ul className="flex flex-col gap-2 list-none">
            <Bullet>Divulgación del contenido de mensajes</Bullet>
            <Bullet>
              Análisis de tráfico, aún con mensajes cifrados
            </Bullet>
            <Bullet>
              Difíciles de detectar: la prevención es la clave
            </Bullet>
          </ul>
          <ExampleCallout>
            {"Ej: interceptar tráfico en una red Wi-Fi pública."}
          </ExampleCallout>
        </div>
        <div className="fragment p-8 relative bg-[linear-gradient(180deg,rgba(255,181,71,0.03),transparent)]">
          <h4 className="font-display text-[1.08rem] font-semibold mb-4 flex items-center gap-2 tracking-[-0.01em] text-[var(--text-bright)]">
            <span className="h-1.5 w-1.5 bg-[hsl(var(--warn))] [box-shadow:0_0_8px_rgba(255,181,71,0.45)]" />
            Activos — modifican el funcionamiento
          </h4>
          <ul className="flex flex-col gap-2 list-none">
            <Bullet>Enmascaramiento: suplantación de identidad</Bullet>
            <Bullet>Retransmisión de mensajes válidos</Bullet>
            <Bullet>Modificación de mensajes en tránsito</Bullet>
            <Bullet>Denegación de servicio (DoS)</Bullet>
          </ul>
          <ExampleCallout>
            {"Ej: saturar un servidor con miles de solicitudes."}
          </ExampleCallout>
        </div>
      </div>
    </>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="text-[0.92rem] text-[var(--text)] leading-[1.55] relative pl-4 before:content-['▸'] before:absolute before:left-0 before:text-[var(--muted-2)] before:text-[0.8rem] before:top-[0.15rem]">
      {children}
    </li>
  );
}

export function SeguridadCifrado() {
  return (
    <>
      <SectionEyebrow>Seguridad en Redes · Cifrado</SectionEyebrow>
      <SlideTitle>Simétrico vs. clave pública</SlideTitle>
      <div className="mb-5">
        <MatrixTable
          head={{
            label: "Criterio",
            cols: ["Cifrado simétrico", "Cifrado de clave pública"],
          }}
          rows={[
            {
              label: "Claves",
              cells: ["Una sola clave compartida", "Un par: pública y privada"],
            },
            { label: "Velocidad", cells: ["Más rápido", "Más lento"] },
            {
              label: "Resuelve",
              cells: [
                "Confidencialidad del mensaje",
                "Distribución segura de claves",
              ],
            },
            { label: "Ejemplo", cells: ["AES", "HTTPS, firmas digitales, certificados"] },
          ]}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <HudCard>
          <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
            Función hash
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.62]">
            Convierte un mensaje en un valor de longitud fija; cualquier cambio
            mínimo altera todo el resultado, lo que permite detectar
            alteraciones.
          </p>
        </HudCard>
        <HudCard>
          <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
            Firma digital
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.62]">
            Combina clave privada + hash para garantizar identidad e
            integridad del remitente. Ej: firma electrónica de contratos.
          </p>
        </HudCard>
      </div>
    </>
  );
}

export function SeguridadTls() {
  return (
    <>
      <SectionEyebrow>Seguridad en Redes</SectionEyebrow>
      <SlideTitle>TLS / HTTPS en la práctica</SlideTitle>
      <SlideLead>
        TLS cifra la comunicación entre navegador y servidor, y usa
        certificados digitales para verificar la identidad de los servidores,
        reduciendo el riesgo de suplantación. Ejemplo: el candado del
        navegador en una página bancaria.
      </SlideLead>
      <div className="procon">
        <ProConSection kind="pro" title="Ventajas">
          <PCItem>Protege la confidencialidad de la información</PCItem>
          <PCItem>Verifica la identidad de usuarios y sistemas</PCItem>
          <PCItem>Previene accesos no autorizados</PCItem>
          <PCItem>Aumenta la confianza en servicios digitales</PCItem>
        </ProConSection>
        <ProConSection kind="con" title="Desventajas">
          <PCItem>Aumenta costos de infraestructura</PCItem>
          <PCItem>Puede afectar el rendimiento</PCItem>
          <PCItem>Requiere administrar claves y certificados</PCItem>
          <PCItem>Ningún sistema es completamente seguro</PCItem>
        </ProConSection>
      </div>
    </>
  );
}

function ProConSection({
  kind,
  title,
  children,
}: {
  kind: "pro" | "con";
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`fragment procon ${kind}`} style={{ gridTemplateColumns: "1fr" }}>
      <h4 style={{ color: kind === "pro" ? "hsl(var(--accent))" : "hsl(var(--warn))" }}>
        {title}
      </h4>
      <ul>{children}</ul>
    </div>
  );
}

function PCItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="text-[0.88rem] text-[var(--text)] flex gap-2 items-start leading-[1.55]">
      <Icon
        name="check"
        className="ic h-4 w-4 text-[hsl(var(--success))] [filter:drop-shadow(0_0_4px_rgba(0,255,157,0.5))] flex-shrink-0 mt-1"
      />
      {children}
    </li>
  );
}

function FlowStep({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="card-target bg-[rgba(10,15,28,0.7)] border border-accent/10 p-4 min-w-[130px] text-center backdrop-blur-md transition-all duration-300 [clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)] hover:border-accent hover:shadow-[0_0_16px_rgba(0,224,255,0.2)]">
      <Icon
        name={icon}
        className="h-6 w-6 text-accent mx-auto mb-1.5 drop-shadow-[0_0_4px_var(--accent-glow)]"
      />
      <span className="block font-mono text-[0.7rem] text-[var(--text-bright)] tracking-[0.08em] font-medium uppercase">
        {label}
      </span>
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="font-mono text-accent text-[1.2rem] font-light px-2 text-glow-cyan">
      →
    </div>
  );
}

export function SeguridadPerimetral() {
  return (
    <>
      <SectionEyebrow>Seguridad en Redes · Control de accesos</SectionEyebrow>
      <SlideTitle>La primera línea de defensa</SlideTitle>
      <div className="flex items-center justify-center flex-wrap gap-1 my-4">
        <FlowStep icon="globe" label="Internet" />
        <div className="fragment flex items-center">
          <FlowArrow />
          <div className="ml-2">
            <FlowStep icon="router" label="Router Fronterizo" />
          </div>
        </div>
        <div className="fragment flex items-center">
          <FlowArrow />
          <div className="ml-2">
            <FlowStep icon="shield" label="Firewall" />
          </div>
        </div>
        <div className="fragment flex items-center">
          <FlowArrow />
          <div className="ml-2">
            <FlowStep icon="server" label="DMZ" />
          </div>
        </div>
        <div className="fragment flex items-center">
          <FlowArrow />
          <div className="ml-2">
            <FlowStep icon="lock" label="Red Interna" />
          </div>
        </div>
      </div>
      <div className="fragment grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
        <HudCard>
          <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
            VPN
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.62]">
            Conexiones cifradas para el acceso remoto seguro a los recursos
            de la organización.
          </p>
        </HudCard>
        <HudCard>
          <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
            IDS / IPS
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.62]">
            El IDS detecta tráfico sospechoso y genera alertas; el IPS además
            puede bloquearlo automáticamente.
          </p>
        </HudCard>
      </div>
    </>
  );
}

function BigCard({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <HudCard size="lg" className="big">
      <HudCardLine />
      <HudCardCorner />
      <Icon
        name={icon}
        className="h-8 w-8 text-accent mb-4 drop-shadow-[0_0_6px_rgba(0,224,255,0.4)]"
      />
      <h3 className="font-display text-[1.02rem] font-semibold text-[var(--text-bright)] mb-3 tracking-[-0.015em]">
        {title}
      </h3>
      <div>{children}</div>
    </HudCard>
  );
}

export function SeguridadAntivirus() {
  return (
    <>
      <SectionEyebrow>Seguridad en Redes</SectionEyebrow>
      <SlideTitle>Antivirus y copias de seguridad</SlideTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <BigCard icon="shieldcheck" title="Antivirus">
          <p className="text-[0.9rem] text-muted leading-[1.65]">
            Software que detecta y elimina virus, troyanos y otro malware.
            Combina firmas conocidas con análisis heurístico para detectar
            amenazas nuevas, y actúa en tiempo real mientras se usan los
            equipos.
          </p>
        </BigCard>
        <BigCard icon="backup" title="Copias de seguridad">
          <p className="text-[0.9rem] text-muted leading-[1.65]">
            Copias completas, incrementales o diferenciales de la información,
            siguiendo la regla 3-2-1 (3 copias, 2 soportes distintos, 1 fuera
            del sitio). Son la última línea de defensa ante un ataque de
            ransomware o una falla de hardware.
          </p>
        </BigCard>
      </div>
    </>
  );
}
