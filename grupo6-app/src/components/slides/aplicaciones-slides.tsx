import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/lib/icons";
import {
  HudCard,
  HudCardLine,
  HudCardCorner,
} from "@/components/slides/hud-card";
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

export function AplicacionesDivider() {
  return (
    <div className="relative">
      <DividerNumber num="09" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 09 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">
        Aplicaciones en la Vida Real
      </SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Mati" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Empresas y bancos
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Escuelas y universidades
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Centros de datos y servicios en la nube
        </li>
      </ul>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Reusable building blocks                                                   */
/* -------------------------------------------------------------------------- */

interface Tool {
  name: string;
  src: string;
  tag: string;
  desc: string;
  icon: IconName;
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <HudCard className="card-target flex flex-col gap-4 overflow-hidden p-0">
      <div className="relative overflow-hidden border-b border-accent/10 bg-[rgba(7,10,20,0.6)]">
        <img
          src={tool.src}
          alt={tool.name}
          loading="lazy"
          className="w-full h-[260px] block object-cover transition-transform duration-500"
          style={{
            filter: "brightness(.95) saturate(.9) contrast(1.05)",
          }}
        />
        <div className="absolute top-2 left-2 inline-flex items-center gap-1.5 bg-[rgba(4,6,13,0.7)] backdrop-blur-md px-2.5 py-1 border border-accent/20 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-accent">
          <Icon name={tool.icon} className="h-3 w-3" />
          {tool.tag}
        </div>
      </div>
      <div className="flex flex-col gap-2 p-6 pt-4">
        <h3 className="font-display text-[1.18rem] font-semibold text-[var(--text-bright)] tracking-[-0.015em]">
          {tool.name}
        </h3>
        <p className="text-[0.95rem] text-muted leading-[1.6]">{tool.desc}</p>
      </div>
    </HudCard>
  );
}

function ApplicationSlide({
  title,
  subtitle,
  sectionEyebrow,
  tools,
}: {
  title: string;
  subtitle: string;
  sectionEyebrow: string;
  tools: Tool[];
}) {
  return (
    <>
      <SectionEyebrow>{sectionEyebrow}</SectionEyebrow>
      <SlideTitle>{title}</SlideTitle>
      <p
        className="lead"
        style={{
          fontSize: "1.02rem",
          color: "hsl(var(--muted))",
          marginBottom: "1.4rem",
          lineHeight: 1.6,
          maxWidth: "820px",
        }}
      >
        {subtitle}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1320px]">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Empresas                                                                   */
/* -------------------------------------------------------------------------- */

export function AplicacionesEmpresas() {
  return (
    <ApplicationSlide
      sectionEyebrow="Aplicaciones en la vida real · Empresas"
      title="Empresas"
      subtitle="Las empresas modernas dependen críticamente de los NOS para coordinar usuarios, compartir archivos y centralizar la comunicación interna."
      tools={[
        {
          name: "Active Directory",
          tag: "Active Directory · AD DS",
          icon: "users",
          src: "img/Active-Directory-paso-05.webp",
          desc: "Organiza dominios, unidades organizativas y políticas de grupo. Permite forzar el cambio de contraseña cada 90 días o instalar actualizaciones en toda la empresa durante la noche.",
        },
        {
          name: "Samba",
          tag: "Samba · SMB/CIFS",
          icon: "fileshare",
          src: "img/samba-ficheros-compartidos.png",
          desc: "Implementa SMB/CIFS sobre Linux para que los servidores compartan archivos e impresoras con clientes Windows, configurado vía smb.conf.",
        },
        {
          name: "Exchange Server",
          tag: "Exchange · Mail & Calendar",
          icon: "mail",
          src: "img/exchange-server.png",
          desc: "Correo corporativo, calendarios compartidos, contactos y tareas integrados con Active Directory como única fuente de identidad.",
        },
      ]}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Bancos                                                                     */
/* -------------------------------------------------------------------------- */

export function AplicacionesBancos() {
  return (
    <ApplicationSlide
      sectionEyebrow="Aplicaciones en la vida real · Sector Bancario"
      title="Bancos"
      subtitle="El sector financiero exige disponibilidad continua y cumplimiento normativo estricto: dos pilares sostenidos por el NOS."
      tools={[
        {
          name: "Alta disponibilidad",
          tag: "Cinco nueves · Failover",
          icon: "server",
          src: "img/alta-disponibilidad.svg",
          desc: "Disponibilidad del 99,999% mediante fuentes redundantes, RAID, tarjetas de red múltiples y clústeres con failover automático entre sitios.",
        },
        {
          name: "PCI-DSS",
          tag: "Cumplimiento · auditd",
          icon: "shield",
          src: "img/auditd.png",
          desc: "Estándar que exige firewalls, cifrado y auditorías. El demonio auditd registra cada inicio de sesión, acceso a archivos y comandos privilegiados.",
        },
      ]}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Escuelas y universidades                                                  */
/* -------------------------------------------------------------------------- */

export function AplicacionesEducacion() {
  return (
    <ApplicationSlide
      sectionEyebrow="Aplicaciones en la vida real · Educación"
      title="Escuelas y universidades"
      subtitle="Los campus dependen de los NOS para administrar laboratorios, plataformas e-learning, bibliotecas digitales y los servicios para miles de dispositivos simultáneos."
      tools={[
        {
          name: "DHCP & DNS",
          tag: "BIND9 · isc-dhcp",
          icon: "radio",
          src: "img/dhcp-process.jpg",
          desc: "El servidor central asigna direcciones IP automáticamente y traduce nombres como moodle.universidad.edu a sus direcciones IP internas.",
        },
        {
          name: "Moodle",
          tag: "LMS · SSO · LDAP",
          icon: "cloud",
          src: "img/moodle.svg",
          desc: "Plataforma e-learning sobre Apache/Nginx con autenticación LDAP, permitiendo Single Sign-On entre el LMS, el correo y los laboratorios del campus.",
        },
        {
          name: "Ansible",
          tag: "Automatización · Playbooks",
          icon: "terminal",
          src: "img/ansible-portada-03.jpg",
          desc: "Automatiza configuraciones en decenas de equipos: instalar un compilador o aplicar parches de seguridad en 50 máquinas con un solo comando.",
        },
      ]}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Centros de datos                                                           */
/* -------------------------------------------------------------------------- */

export function AplicacionesDataCenters() {
  return (
    <ApplicationSlide
      sectionEyebrow="Aplicaciones en la vida real · Centros de datos"
      title="Centros de datos y nube"
      subtitle="Donde antes cada servicio requería un servidor físico dedicado, hoy corren múltiples NOS virtualizados, contenerizados y entregados como servicio en la nube."
      tools={[
        {
          name: "Virtualización",
          tag: "KVM · Hypervisor",
          icon: "box",
          src: "img/virtualizacion.svg",
          desc: "Un único servidor físico ejecuta múltiples NOS virtualizados: un Ubuntu Server como DHCP/DNS, otro con Samba, otro con Apache, todos sobre el mismo hardware.",
        },
        {
          name: "Kubernetes",
          tag: "Contenedores · Orquestación",
          icon: "layers",
          src: "img/kubernetes.svg",
          desc: "Distribuye servicios contenerizados entre servidores, los reinicia si fallan y los escala según demanda — la base de la nube moderna.",
        },
        {
          name: "Servicios en la nube",
          tag: "AWS · Azure · GCP",
          icon: "globe",
          src: "img/cloud-providers.svg",
          desc: "La nube es la forma moderna de consumir un NOS. AWS opera millones de instancias de Linux en sus data centers, ya preconfiguradas.",
        },
      ]}
    />
  );
}
