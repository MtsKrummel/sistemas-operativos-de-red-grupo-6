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

export function SistemasOperativosDivider() {
  return (
    <div className="relative">
      <DividerNumber num="04" />
      <div className="eyebrow">
        <span className="inline-block w-7 h-px bg-gradient-to-r from-accent to-transparent" />
        Sección 04 de 10
      </div>
      <SlideTitle size="clamp(2rem, 4.5vw, 3.2rem)">
        Sistemas Operativos Más Utilizados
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
          Windows Server
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Linux
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          UNIX
        </li>
        <li>
          <Icon
            name="check"
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          Comparación entre sistemas
        </li>
      </ul>
    </div>
  );
}

const OS_LOGOS = [
  { src: "img/Windows-Server.png", alt: "Windows Server" },
  { src: "img/image-80.webp", alt: "Ubuntu Server" },
  { src: "img/og-rhel-1200x675_3.png", alt: "Red Hat Enterprise Linux" },
  { src: "img/oracle-solaris.jpg", alt: "Solaris" },
];

export function SistemasOperativosComparativa() {
  return (
    <>
      <SectionEyebrow>Sistemas Operativos Más Utilizados</SectionEyebrow>
      <SlideTitle>Windows Server, Linux y UNIX</SlideTitle>
      <div className="flex items-center flex-wrap gap-5 mb-6">
        {OS_LOGOS.map(({ src, alt }) => (
          <div
            key={alt}
            className="card-target bg-[rgba(10,15,28,0.55)] border border-accent/10 h-[78px] w-[190px] flex items-center justify-center backdrop-blur-md transition-all duration-300 [clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)] hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_0_16px_rgba(0,224,255,0.2)]"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="max-h-[62px] max-w-[170px] object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        ))}
      </div>
      <MatrixTable
        head={{ label: "", cols: ["Windows Server", "Linux", "UNIX"] }}
        rows={[
          {
            label: "Origen",
            cells: [
              "Microsoft, ecosistema corporativo",
              "Núcleo de Linus Torvalds (1991), código abierto",
              "Bell Labs / AT&T, fines de los años 60",
            ],
          },
          {
            label: "Punto fuerte",
            cells: [
              "Active Directory, interfaz gráfica intuitiva",
              "Estabilidad, rendimiento, sin costo de licencia",
              "Arquitectura multiusuario y multitarea robusta",
            ],
          },
          {
            label: "Variantes",
            cells: [
              "Windows Server 2019 / 2022",
              "Ubuntu Server, CentOS, Debian, RHEL",
              "Solaris (Oracle), AIX (IBM), HP-UX",
            ],
          },
          {
            label: "Hoy",
            cells: [
              "Integración con Microsoft Azure",
              "Base de la mayoría de servidores web y la nube",
              "Variantes comerciales en organizaciones críticas",
            ],
          },
        ]}
      />
    </>
  );
}
