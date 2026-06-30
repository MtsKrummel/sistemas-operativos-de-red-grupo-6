import * as React from "react";
import { Icon, type IconName } from "@/lib/icons";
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

export function FuncionesNosDivider() {
  return (
    <div className="relative">
      <DividerNumber num="06" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 06 de 10
      </div>
      <SlideTitle size="clamp(1.7rem, 4.2vw, 3rem)">
        Funciones del Sistema Operativo de Red
      </SlideTitle>
      <div className="relative z-[1]">
        <PresenterBadge name="Juan" />
      </div>
      <ul className="plainlist list-target relative z-[1] mt-7">
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Administración de usuarios y gestión de permisos
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Compartición de archivos e impresoras
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Seguridad de la red y monitoreo de recursos
        </li>
      </ul>
    </div>
  );
}

const FUNCIONES = [
  {
    title: "Administración de usuarios",
    desc: "Crear, modificar y eliminar las cuentas de cada persona que usa la red.",
    icon: "users" as IconName,
  },
  {
    title: "Gestión de permisos",
    desc: "Definir qué puede ver, modificar o ejecutar cada usuario.",
    icon: "key" as IconName,
  },
  {
    title: "Compartición de archivos",
    desc: "Poner documentos, plantillas y bases de datos al alcance de toda la red.",
    icon: "fileshare" as IconName,
  },
  {
    title: "Administración de impresoras",
    desc: "Centralizar el acceso a impresoras de red para todo el equipo.",
    icon: "printer" as IconName,
  },
  {
    title: "Seguridad de la red",
    desc: "Proteger la información y las comunicaciones frente a accesos indebidos.",
    icon: "shield" as IconName,
  },
  {
    title: "Monitoreo de recursos",
    desc: "Vigilar el estado, el rendimiento y la disponibilidad de cada equipo.",
    icon: "radio" as IconName,
  },
];

export function FuncionesNosTareas() {
  return (
    <>
      <SectionEyebrow>Funciones del Sistema Operativo de Red</SectionEyebrow>
      <SlideTitle>Seis tareas que un NOS no deja de hacer</SlideTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FUNCIONES.map((f) => (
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

export function FuncionesKerberos() {
  return (
    <>
      <SectionEyebrow>
        Funciones del NOS · Cómo funciona por dentro
      </SectionEyebrow>
      <SlideTitle>Administración de usuarios: Kerberos</SlideTitle>
      <p
        className="lead"
        style={{ marginBottom: "1.2rem", fontSize: "1rem" }}
      >
        Usa un Tercero de Confianza (KDC) y elimina el envío de contraseñas en
        texto plano.
      </p>
      <div className="relative pl-[3.4rem] max-w-[760px]">
        <TimelineStep
          n="1"
          actor="Cliente → AS"
          title="Intercambio del Servidor de Autenticación"
          desc="El cliente se identifica ante el AS, que devuelve un Ticket de Concesión (TGT) cifrado con la clave del TGS."
        />
        <TimelineStep
          n="2"
          actor="Cliente → TGS"
          title="Intercambio del Servidor de Concesión de Tickets"
          desc="El cliente presenta el TGT junto a un autenticador con marca de tiempo para pedir acceso a un servicio."
        />
        <TimelineStep
          n="3"
          actor="Cliente → Servidor"
          title="Intercambio del Servidor de Aplicación"
          desc="El TGS valida y entrega un ticket de servicio; el cliente lo presenta al servidor final sin transferir credenciales maestras."
          hideLine
        />
      </div>
      <div className="fragment grid grid-cols-1 md:grid-cols-2 gap-5 mt-7 max-w-[780px]">
        <HudCard>
          <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
            LDAP, para la gestión de permisos
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.62]">
            Organiza los recursos de la red en un árbol jerárquico (DIT) y
            asigna un Nombre Distinguido (DN) único a cada usuario,
            optimizando búsquedas masivas — la base de Active Directory.
          </p>
        </HudCard>
      </div>
    </>
  );
}

export function FuncionesSmb() {
  return (
    <>
      <SectionEyebrow>
        Funciones del NOS · Cómo funciona por dentro
      </SectionEyebrow>
      <SlideTitle>Compartición de archivos: SMB</SlideTitle>
      <div className="flex gap-8 items-start max-w-[1240px]">
        <div className="flex-1 min-w-[300px] relative pl-[3.4rem]">
          <TimelineStep
            n="1"
            actor="Negotiate"
            title="Negociación de dialecto"
            desc="Cliente y servidor acuerdan la versión más alta del protocolo y las capacidades criptográficas de la sesión."
          />
          <TimelineStep
            n="2"
            actor="Session setup"
            title="Establecimiento de sesión"
            desc="El cliente envía credenciales (Kerberos o NTLM); el servidor valida privilegios y cifra el canal (AES-GCM)."
          />
          <TimelineStep
            n="3"
            actor="Tree connect"
            title="Conexión de árbol"
            desc="El cliente solicita montar el recurso compartido; el servidor verifica las ACL y devuelve un identificador de conexión."
          />
          <TimelineStep
            n="4"
            actor="Create / Read / Write"
            title="Acceso y concurrencia"
            desc="El NOS procesa las peticiones a nivel de bloque y aplica bloqueos lógicos (oplocks) para evitar colisiones."
            hideLine
          />
        </div>
        <div className="w-[420px] flex-shrink-0 flex flex-col gap-3">
          <div className="bg-[rgba(10,15,28,0.55)] border border-accent/10 overflow-hidden flex flex-col backdrop-blur-md [clip-path:polygon(10px_0,100%_0,100%_calc(100%_-_10px),calc(100%_-_10px)_100%,0_100%,0_10px)]">

            <div className="font-display text-[0.94rem] font-semibold text-[var(--text-bright)] tracking-[-0.01em] uppercase px-[1.1rem] pt-[0.9rem] pb-[0.3rem]">
              Samba · SMB/CIFS
            </div>
            <div className="text-[0.82rem] text-muted leading-[1.55] px-[1.1rem] pb-4">
              Comparte archivos e impresoras entre clientes Windows y
              servidores Linux.
            </div>
          </div>
        </div>
      </div>
      <HudCard className="fragment mt-7 max-w-[680px]">
        <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
          NFS y administración de impresoras
        </h3>
        <p className="text-[0.9rem] text-muted leading-[1.62]">
          NFS hace lo mismo en entornos UNIX/Linux mediante RPC. Samba,
          además, comparte impresoras junto con los archivos en redes mixtas
          Windows/Linux.
        </p>
      </HudCard>
    </>
  );
}

export function FuncionesSnmp() {
  return (
    <>
      <SectionEyebrow>
        Funciones del NOS · Cómo funciona por dentro
      </SectionEyebrow>
      <SlideTitle>Monitoreo de recursos: SNMP</SlideTitle>
      <div className="relative pl-[3.4rem] max-w-[760px]">
        <TimelineStep
          n="1"
          actor="Polling"
          title="Sondeo activo"
          desc="La estación de gestión (NMS) envía una solicitud (GetRequest) con el identificador (OID) de la métrica."
        />
        <TimelineStep
          n="2"
          actor="MIB"
          title="Procesamiento"
          desc="El agente valida credenciales, consulta su base de información local y responde con un GetResponse."
        />
        <TimelineStep
          n="3"
          actor="Trap"
          title="Notificación asíncrona"
          desc="Ante un fallo crítico, el agente emite de forma autónoma e inmediata un aviso para alertar en tiempo real."
          hideLine
        />
      </div>
      <div className="fragment grid grid-cols-1 md:grid-cols-2 gap-5 mt-7 max-w-[680px]">
        <HudCard>
          <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
            SSH
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.62]">
            Canal cifrado de línea de comandos con criptografía asimétrica;
            protege contra ataques Man-in-the-Middle.
          </p>
        </HudCard>
        <HudCard>
          <h3 className="font-display text-[1.08rem] font-semibold text-[var(--text-bright)] mb-2 tracking-[-0.015em]">
            NTP
          </h3>
          <p className="text-[0.9rem] text-muted leading-[1.62]">
            Sincroniza relojes por estratos — requisito para que Kerberos
            valide accesos y los logs tengan validez forense.
          </p>
        </HudCard>
      </div>
    </>
  );
}
