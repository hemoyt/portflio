import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { workInGroup, workPath } from "../../config/work";

type Props = {
  /** Arabic page: arrows point the other way and Latin strings keep LTR order. */
  rtl?: boolean;
  title: string;
  body: string;
  /** Small label on each card saying the work is private, e.g. "Private client system". */
  badge: string;
  caseLabel: string;
};

/**
 * Systems built for clients whose code and deployment belong to the client.
 * Each card opens a case study shown under a demo brand; the client is never
 * named. Cards come straight from work.json, so there is no second list to
 * keep in sync.
 */
export const ClientWorkGrid = ({ rtl = false, title, body, badge, caseLabel }: Props) => {
  const locale = rtl ? "ar" : "en";
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const items = workInGroup("client");
  if (items.length === 0) return null;
  const leading = rtl ? "leading-[1.9]" : "leading-relaxed";

  return (
    <div className="mt-14" data-reveal>
      <h3 className="h-card">{title}</h3>
      <p className={`mt-2 max-w-prose text-[14px] text-muted ${leading}`}>{body}</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {items.map((item, index) => {
          const cover = item.images[0];
          return (
            <a
              key={item.slug}
              href={workPath(item.slug, locale)}
              className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-lg"
              data-reveal
              style={{ "--reveal-delay": `${(index % 2) * 0.05}s` } as React.CSSProperties}
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-border bg-[var(--background)]">
                <img
                  src={cover.file}
                  alt={cover[locale]}
                  width={cover.width}
                  height={cover.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted">
                  <Lock size={12} aria-hidden="true" />
                  {badge}
                </span>
                <h4 className="h-card mt-3 group-hover:text-[var(--primary)]">
                  <bdi>{item.name}</bdi>
                </h4>
                <p className="mt-1.5 text-[13px] font-medium text-[var(--primary-strong)]">{item[locale].kind}</p>
                <p className={`mt-3 text-[14px] text-muted ${leading}`}>{item[locale].summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-medium text-[var(--primary-strong)]">
                  {caseLabel}
                  <Arrow size={14} aria-hidden="true" />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};
