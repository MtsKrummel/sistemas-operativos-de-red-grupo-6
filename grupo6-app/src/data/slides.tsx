import * as React from "react";
import type { SlideDefinition } from "@/types/slide";

import { PortadaSlide } from "@/components/slides/portada-slide";
import { IndiceSlide } from "@/components/slides/indice-slide";
import {
  IntroduccionDivider,
  IntroduccionProblema,
  IntroduccionQueEs,
  IntroduccionObjetivos,
  IntroduccionDiferencia,
  IntroduccionImportancia,
} from "@/components/slides/introduccion-slides";
import {
  ComponentesDivider,
  ComponentesTopologia,
  ComponentesPiezas,
} from "@/components/slides/componentes-slides";
import {
  OrganizacionDivider,
  ClienteServidorSlide,
  P2pSlide,
  OrganizacionComparativa,
} from "@/components/slides/organizacion-slides";
import {
  SistemasOperativosDivider,
  SistemasOperativosComparativa,
} from "@/components/slides/sistemas-operativos-slides";
import {
  ProtocolosDivider,
  ProtocolosPilares,
  ProtocolosDhcp,
} from "@/components/slides/protocolos-slides";
import {
  FuncionesNosDivider,
  FuncionesNosTareas,
  FuncionesKerberos,
  FuncionesSmb,
  FuncionesSnmp,
} from "@/components/slides/funciones-slides";
import {
  SeguridadDivider,
  SeguridadFrentes,
  SeguridadPasivosVsActivos,
  SeguridadCifrado,
  SeguridadTls,
  SeguridadPerimetral,
  SeguridadAntivirus,
} from "@/components/slides/seguridad-slides";
import {
  VentajasDivider,
  VentajasBalance,
} from "@/components/slides/ventajas-slides";
import {
  AplicacionesDivider,
  AplicacionesEmpresas,
  AplicacionesBancos,
  AplicacionesEducacion,
  AplicacionesDataCenters,
} from "@/components/slides/aplicaciones-slides";
import {
  ConclusionDivider,
  ConclusionResumen,
  ReferenciasSlide,
} from "@/components/slides/conclusion-slides";

/**
 * Ordered list of every slide in the presentation. The deck controller walks
 * this array; the HUD and trace bar pull their state from its position.
 */
export const SLIDES: SlideDefinition[] = [
  { id: "portada", section: "Portada", Component: PortadaSlide },
  { id: "indice", section: "Temario", Component: IndiceSlide },

  {
    id: "intro-divider",
    section: "Introducción",
    presenter: "Oris",
    kind: "divider",
    Component: IntroduccionDivider,
  },
  {
    id: "intro-problema",
    section: "Introducción",
    presenter: "Oris",
    Component: IntroduccionProblema,
  },
  {
    id: "intro-que-es",
    section: "Introducción",
    presenter: "Oris",
    Component: IntroduccionQueEs,
  },
  {
    id: "intro-objetivos",
    section: "Introducción",
    presenter: "Oris",
    Component: IntroduccionObjetivos,
  },
  {
    id: "intro-diferencia",
    section: "Introducción",
    presenter: "Oris",
    Component: IntroduccionDiferencia,
  },
  {
    id: "intro-importancia",
    section: "Introducción",
    presenter: "Oris",
    Component: IntroduccionImportancia,
  },

  {
    id: "componentes-divider",
    section: "Componentes de una Red",
    presenter: "Oris",
    kind: "divider",
    Component: ComponentesDivider,
  },
  {
    id: "componentes-topologia",
    section: "Componentes de una Red",
    presenter: "Oris",
    Component: ComponentesTopologia,
  },
  {
    id: "componentes-piezas",
    section: "Componentes de una Red",
    presenter: "Oris",
    Component: ComponentesPiezas,
  },

  {
    id: "organizacion-divider",
    section: "Organización Arquitectónica",
    presenter: "Lolo",
    kind: "divider",
    Component: OrganizacionDivider,
  },
  {
    id: "cliente-servidor",
    section: "Organización Arquitectónica",
    presenter: "Lolo",
    Component: ClienteServidorSlide,
  },
  {
    id: "p2p",
    section: "Organización Arquitectónica",
    presenter: "Lolo",
    Component: P2pSlide,
  },
  {
    id: "organizacion-comparativa",
    section: "Organización Arquitectónica",
    presenter: "Lolo",
    Component: OrganizacionComparativa,
  },

  {
    id: "so-divider",
    section: "Sistemas Operativos Más Utilizados",
    presenter: "Lolo",
    kind: "divider",
    Component: SistemasOperativosDivider,
  },
  {
    id: "so-comparativa",
    section: "Sistemas Operativos Más Utilizados",
    presenter: "Lolo",
    Component: SistemasOperativosComparativa,
  },

  {
    id: "protocolos-divider",
    section: "Protocolos de Red",
    presenter: "Juan",
    kind: "divider",
    Component: ProtocolosDivider,
  },
  {
    id: "protocolos-pilares",
    section: "Protocolos de Red",
    presenter: "Juan",
    Component: ProtocolosPilares,
  },
  {
    id: "protocolos-dhcp",
    section: "Protocolos de Red",
    presenter: "Juan",
    Component: ProtocolosDhcp,
  },

  {
    id: "funciones-divider",
    section: "Funciones del Sistema Operativo de Red",
    presenter: "Juan",
    kind: "divider",
    Component: FuncionesNosDivider,
  },
  {
    id: "funciones-tareas",
    section: "Funciones del Sistema Operativo de Red",
    presenter: "Juan",
    Component: FuncionesNosTareas,
  },
  {
    id: "funciones-kerberos",
    section: "Funciones del Sistema Operativo de Red",
    presenter: "Juan",
    Component: FuncionesKerberos,
  },
  {
    id: "funciones-smb",
    section: "Funciones del Sistema Operativo de Red",
    presenter: "Juan",
    Component: FuncionesSmb,
  },
  {
    id: "funciones-snmp",
    section: "Funciones del Sistema Operativo de Red",
    presenter: "Juan",
    Component: FuncionesSnmp,
  },

  {
    id: "seguridad-divider",
    section: "Seguridad en Redes",
    presenter: "Vale",
    kind: "divider",
    Component: SeguridadDivider,
  },
  {
    id: "seguridad-frentes",
    section: "Seguridad en Redes",
    presenter: "Vale",
    Component: SeguridadFrentes,
  },
  {
    id: "seguridad-pasivos-vs-activos",
    section: "Seguridad en Redes",
    presenter: "Vale",
    Component: SeguridadPasivosVsActivos,
  },
  {
    id: "seguridad-cifrado",
    section: "Seguridad en Redes",
    presenter: "Vale",
    Component: SeguridadCifrado,
  },
  {
    id: "seguridad-tls",
    section: "Seguridad en Redes",
    presenter: "Vale",
    Component: SeguridadTls,
  },
  {
    id: "seguridad-perimetral",
    section: "Seguridad en Redes",
    presenter: "Vale",
    Component: SeguridadPerimetral,
  },
  {
    id: "seguridad-antivirus",
    section: "Seguridad en Redes",
    presenter: "Vale",
    Component: SeguridadAntivirus,
  },

  {
    id: "ventajas-divider",
    section: "Ventajas y Desventajas",
    presenter: "Vale",
    kind: "divider",
    Component: VentajasDivider,
  },
  {
    id: "ventajas-balance",
    section: "Ventajas y Desventajas",
    presenter: "Vale",
    Component: VentajasBalance,
  },

  {
    id: "aplicaciones-divider",
    section: "Aplicaciones en la Vida Real",
    presenter: "Mati",
    kind: "divider",
    Component: AplicacionesDivider,
  },
  {
    id: "aplicaciones-empresas",
    section: "Aplicaciones en la Vida Real",
    presenter: "Mati",
    Component: AplicacionesEmpresas,
  },
  {
    id: "aplicaciones-bancos",
    section: "Aplicaciones en la Vida Real",
    presenter: "Mati",
    Component: AplicacionesBancos,
  },
  {
    id: "aplicaciones-educacion",
    section: "Aplicaciones en la Vida Real",
    presenter: "Mati",
    Component: AplicacionesEducacion,
  },
  {
    id: "aplicaciones-datacenters",
    section: "Aplicaciones en la Vida Real",
    presenter: "Mati",
    Component: AplicacionesDataCenters,
  },

  {
    id: "conclusion-divider",
    section: "Conclusión",
    presenter: "Mati",
    kind: "divider",
    Component: ConclusionDivider,
  },
  {
    id: "conclusion-resumen",
    section: "Conclusión",
    presenter: "Mati",
    Component: ConclusionResumen,
  },
  {
    id: "referencias",
    section: "Referencias",
    Component: ReferenciasSlide,
  },
];
