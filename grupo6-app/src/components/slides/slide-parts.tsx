import * as React from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/lib/icons";
import { PRESENTER_CLASS, type PresenterName } from "@/lib/presenters";

interface PlainListProps {
  items: Array<{ text: string; icon: IconName }>;
  className?: string;
}

export function PlainList({ items, className }: PlainListProps) {
  return (
    <ul className={cn("plainlist list-target", className)}>
      {items.map(({ text, icon }) => (
        <li key={text}>
          <Icon
            name={icon}
            className="h-[18px] w-[18px] text-accent drop-shadow-[0_0_4px_var(--accent-glow)] flex-shrink-0 mt-[0.15rem]"
          />
          {text}
        </li>
      ))}
    </ul>
  );
}

interface ChipListProps {
  items: string[];
  className?: string;
}

export function ChipList({ items, className }: ChipListProps) {
  return (
    <div className={cn("chips", className)}>
      {items.map((label) => (
        <span key={label} className="chip card-target">
          {label}
        </span>
      ))}
    </div>
  );
}

interface TocRowProps {
  num: string;
  title: string;
  presenter: PresenterName;
}

export function TocRow({ num, title, presenter }: TocRowProps) {
  return (
    <div
      className={cn(
        "card-target flex items-center gap-5 p-4 border border-accent/10",
        "bg-[rgba(10,15,28,0.55)] backdrop-blur-md transition-all duration-300 relative",
        "hover:bg-accent/5 hover:border-accent/40 hover:translate-x-1.5",
        "hover:shadow-[0_0_16px_rgba(0,224,255,0.15)]",
        "[clip-path:polygon(8px_0,100%_0,100%_calc(100%_-_8px),calc(100%_-_8px)_100%,0_100%,0_8px)]"
      )}
    >
      <span className="font-mono text-[0.72rem] text-accent w-7 flex-shrink-0 tracking-[0.08em] font-medium [font-variant-numeric:tabular-nums]">
        {num}
      </span>
      <span className="flex-1 font-display text-[0.96rem] text-[var(--text-bright)] font-medium tracking-[-0.01em]">
        {title}
      </span>
      <span
        className={cn(
          "font-mono text-[0.64rem] px-3 py-1 border border-current uppercase tracking-[0.14em] flex-shrink-0 font-medium",
          PRESENTER_CLASS[presenter]
        )}
      >
        {presenter}
      </span>
    </div>
  );
}

interface TimelineStepProps {
  n: string;
  actor: string;
  title: string;
  desc: string;
}

interface TimelineStepProps {
  n: string;
  actor: string;
  title: string;
  desc: string;
  /** Hide the trailing connector line (use on the final step of a list). */
  hideLine?: boolean;
}

export function TimelineStep({ n, actor, title, desc, hideLine }: TimelineStepProps) {
  return (
    <div className="t-step fragment relative pb-6">
      <div className="dot">{n}</div>
      {!hideLine && <span aria-hidden className="t-line" />}
      <div className="font-mono text-[0.66rem] text-accent uppercase tracking-[0.16em] mb-1.5 font-medium">
        {actor}
      </div>
      <h4 className="font-display text-[var(--text-bright)] text-[1.05rem] font-semibold mb-1.5 tracking-[-0.015em]">
        {title}
      </h4>
      <p className="text-[0.9rem] text-muted leading-[1.62] max-w-[640px]">
        {desc}
      </p>
    </div>
  );
}

interface MatrixProps {
  head: { label: string; cols: string[] };
  rows: Array<{ label: string; cells: string[] }>;
}

export function MatrixTable({ head, rows }: MatrixProps) {
  const cols = head.cols.length + 1;
  return (
    <div
      className={cn(
        "border border-accent/10 overflow-hidden max-w-[1140px] backdrop-blur-md",
        "bg-[rgba(10,15,28,0.5)]",
        "[clip-path:polygon(14px_0,100%_0,100%_calc(100%_-_14px),calc(100%_-_14px)_100%,0_100%,0_14px)]"
      )}
    >
      <div
        className={cn(
          "row-head grid bg-[linear-gradient(180deg,rgba(0,224,255,0.08),rgba(0,224,255,0.02))]",
          "border-b border-accent/20 relative"
        )}
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        <span
          aria-hidden
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-40"
        />
        <div className="font-display font-semibold text-[0.95rem] text-[var(--text-bright)] tracking-[-0.01em] px-5 py-4 border-r border-accent/10 font-mono text-[0.7rem] tracking-[0.14em] uppercase text-accent flex items-center">
          {head.label}
        </div>
        {head.cols.map((c, i) => (
          <div
            key={c}
            className={cn(
              "px-5 py-4 border-r border-accent/10 last:border-r-0 font-display font-semibold text-[0.95rem] text-[var(--text-bright)] tracking-[-0.01em]",
              "flex items-center gap-2"
            )}
          >
            <span
              aria-hidden
              className={cn(
                "h-1.5 w-1.5",
                i === 0
                  ? "bg-accent [box-shadow:0_0_6px_var(--accent-glow)]"
                  : i === 1
                  ? "bg-[hsl(var(--warn))] [box-shadow:0_0_6px_rgba(255,181,71,0.45)]"
                  : "bg-[hsl(var(--c2))] [box-shadow:0_0_6px_rgba(183,148,244,0.45)]"
              )}
            />
            {c}
          </div>
        ))}
      </div>
      {rows.map((row, idx) => (
        <div
          key={row.label}
          className={cn(
            "fragment grid border-t border-accent/10",
            idx % 2 === 1 && "bg-[rgba(0,224,255,0.015)]"
          )}
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
        >
          <div className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-accent font-medium px-5 py-4 border-r border-accent/10 flex items-center">
            {row.label}
          </div>
          {row.cells.map((cell, i) => (
            <div
              key={i}
              className={cn(
                "px-5 py-4 text-[0.9rem] text-[var(--text)] leading-[1.55] border-r border-accent/10 last:border-r-0"
              )}
            >
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function SectionEyebrow({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return id ? (
    <div className="eyebrow" data-id={id}>
      {children}
    </div>
  ) : (
    <div className="eyebrow">{children}</div>
  );
}

export function SlideTitle({
  children,
  size,
}: {
  children: React.ReactNode;
  size?: string;
}) {
  return (
    <h2 className="title" style={size ? { fontSize: size } : undefined}>
      {children}
    </h2>
  );
}

export function SlideLead({ children }: { children: React.ReactNode }) {
  return <p className="lead">{children}</p>;
}

export function PresenterBadge({ name }: { name: PresenterName }) {
  return (
    <div className={`presenter-badge relative z-[1] ${PRESENTER_CLASS[name]}`}>
      Presenta {name}
    </div>
  );
}
