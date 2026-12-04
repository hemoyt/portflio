import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "../../config/content";
import type { ProductAr } from "../../config/content.ar";
import { findWork, workPath } from "../../config/work";

type Props = {
  products: (Product | ProductAr)[];
  /** Arabic page: arrows point the other way and Latin strings keep LTR order. */
  rtl?: boolean;
  /** Heading over the smaller list of products that are not featured. */
  alsoLabel: string;
  /** Label on each card for its case-study page, e.g. "How it works". */
  caseLabel: string;
};

/**
 * My own products. Each card opens the product's case study, which carries the
 * live link (where there is one) and the source, so a visitor reads what it is
 * and how it works before leaving the site.
 */
export const ProductGrid = ({ products, rtl = false, alsoLabel, caseLabel }: Props) => {
  const locale = rtl ? "ar" : "en";
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const featured = products.filter((item) => item.featured);
  const other = products.filter((item) => !item.featured);
  const body = rtl ? "leading-[1.9]" : "leading-relaxed";

  return (
    <>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((item, index) => {
          const cover = findWork(item.slug)?.images[0];
          return (
            <a
              key={item.slug}
              href={workPath(item.slug, locale)}
              className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-[var(--primary)] hover:shadow-lg"
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 0.05}s` } as React.CSSProperties}
            >
              {cover && (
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
              )}
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[12px] text-muted" dir="ltr">
                  {item.domain}
                </span>
                <h3 className="h-card mt-3 group-hover:text-[var(--primary)]">
                  <bdi>{item.name}</bdi>
                </h3>
                <p className="mt-1.5 text-[13px] font-medium text-[var(--primary-strong)]">{item.kind}</p>
                <p className={`mt-3 text-[14px] text-muted ${body}`}>{item.body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-medium text-[var(--primary-strong)]">
                  {caseLabel}
                  <Arrow size={14} aria-hidden="true" />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {other.length > 0 && (
        <div className="mt-10" data-reveal>
          <h3 className="eyebrow">{alsoLabel}</h3>
          <ul
            className={`mt-4 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] ${other.length > 1 ? "sm:grid-cols-2" : "sm:max-w-md"}`}
          >
            {other.map((item) => (
              <li key={item.slug}>
                <a
                  href={workPath(item.slug, locale)}
                  className="group flex h-full flex-col bg-[var(--background)] p-6 transition-colors hover:bg-[var(--primary-soft)]"
                >
                  <span className="font-mono text-[12px] text-muted" dir="ltr">
                    {item.domain}
                  </span>
                  <span className="h-card mt-2 group-hover:text-[var(--primary)]">
                    <bdi>{item.name}</bdi>
                  </span>
                  <span className="mt-1 text-[13px] text-muted">{item.kind}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--primary-strong)]">
                    {caseLabel}
                    <Arrow size={14} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
