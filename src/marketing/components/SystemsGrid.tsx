import { ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import type { BuiltSystem } from "../../config/content";

/** Monospace letter-spacing breaks Arabic letter joining, so only Latin tags get it. */
const LATIN = /^[\x20-\x7E]+$/;

type Props = {
  systems: BuiltSystem[];
  /** Arabic page: arrows point the other way and Latin strings keep LTR order. */
  rtl?: boolean;
  sourceLabel: string;
};

/**
 * Systems & agents. The first two entries get a wide card each, the rest sit
 * three to a row, so the strongest work leads without a separate "featured"
 * flag to keep in sync across languages.
 */
export const SystemsGrid = ({ systems, rtl = false, sourceLabel }: Props) => {
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;
  const lead = systems.slice(0, 2);
  const rest = systems.slice(2);
  const bodyLeading = rtl ? "leading-[1.9]" : "leading-relaxed";

  const card = (system: BuiltSystem, index: number, wide: boolean) => (
    <a
      key={system.name}
      href={system.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`card group flex flex-col transition hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-lg ${wide ? "p-7 md:p-8" : "p-6"}`}
      data-reveal
      style={{ "--reveal-delay": `${(index % 3) * 0.05}s` } as React.CSSProperties}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[12px] text-muted" dir="ltr">
          {system.repo}
        </span>
        <Arrow
          size={16}
          className="shrink-0 text-muted transition-colors group-hover:text-[var(--primary)]"
          aria-hidden="true"
        />
      </div>
      <h3 className={`h-card mt-3 group-hover:text-[var(--primary)] ${wide ? "!text-[1.375rem]" : ""}`}>
        <bdi>{system.name}</bdi>
      </h3>
      <p className="mt-1.5 text-[13px] font-medium text-[var(--primary-strong)]">{system.kind}</p>
      <p className={`mt-3 text-[14px] text-muted ${bodyLeading}`}>{system.body}</p>

      <ul className="mt-5 space-y-2 border-t border-border pt-5">
        {system.highlights.map((item) => (
          <li key={item} className={`flex items-start gap-2 text-[13.5px] text-ink ${rtl ? "leading-[1.8]" : "leading-snug"}`}>
            <Check size={14} className="mt-[3px] shrink-0 text-[var(--success)]" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {system.stack.map((tag) => (
          <span
            key={tag}
            className={`rounded-md border border-border bg-[var(--background)] px-2 py-1 text-[11px] text-muted ${LATIN.test(tag) ? "font-mono" : ""}`}
            dir="auto"
          >
            {tag}
          </span>
        ))}
        <span className={`text-[12px] font-medium text-[var(--primary-strong)] ms-auto`}>
          {sourceLabel}
        </span>
      </div>
    </a>
  );

  return (
    <>
      <div className="mt-12 grid gap-5 lg:grid-cols-2">{lead.map((system, index) => card(system, index, true))}</div>
      {rest.length > 0 && (
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((system, index) => card(system, index, false))}
        </div>
      )}
    </>
  );
};
