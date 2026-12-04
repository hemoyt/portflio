import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Check, TriangleAlert } from "lucide-react";
import { AUDIT_URL } from "../../config/site";
import { findWork, workInGroup, workPath, type Locale, type Work, type WorkGroup, type WorkImage } from "../../config/work";

/** Where a case study sits on the homepage, and how its page names that section. */
const GROUPS: Record<WorkGroup, Record<Locale, { eyebrow: string; back: string; backHref: string }>> = {
  system: {
    en: { eyebrow: "Systems & agents", back: "All systems and agents", backHref: "/#systems" },
    ar: { eyebrow: "الأنظمة والوكلاء", back: "كل الأنظمة والوكلاء", backHref: "/ar/#systems" },
  },
  product: {
    en: { eyebrow: "Products", back: "All products", backHref: "/#products" },
    ar: { eyebrow: "المنتجات", back: "كل المنتجات", backHref: "/ar/#products" },
  },
  client: {
    en: { eyebrow: "Client work", back: "All projects", backHref: "/#projects" },
    ar: { eyebrow: "أعمال للعملاء", back: "كل المشاريع", backHref: "/ar/#projects" },
  },
};

const host = (url: string) => new URL(url).host;

/**
 * One case study: the problem, a concrete use case, how it works, the
 * architecture, real screenshots and the limits, stated plainly.
 *
 * Shared by /work/<slug> and /ar/work/<slug>/ so the two languages cannot drift
 * apart in structure. Latin strings (names, repos, stack) sit in <bdi> so they
 * are not reordered inside Arabic text.
 */
const LABELS = {
  en: {
    source: "Read the source on GitHub",
    live: "Open the live app",
    glance: "At a glance",
    facts: { type: "What it is", status: "Status", stack: "Built with", source: "Source code", live: "Live app" },
    privateSource: "Private: the code belongs to the client",
    problem: "The problem",
    useCase: "Use case",
    example: "An example, step by step",
    how: "How it works",
    architecture: "Architecture",
    architectureBody: "The main parts and how a request moves through them, top to bottom.",
    screenshots: "Screenshots",
    limits: "Limits, stated plainly",
    serviceTitle: (name: string) => `Want ${name} running in your business?`,
    serviceBody: (name: string) =>
      `I install ${name} on accounts in your name and set it up around how you sell: fixed scope, fixed price, your data, no lock-in.`,
    serviceCta: "See what the setup includes",
    teardownTitle: "Have a process like this costing you time?",
    teardownBody:
      "Start with a Systems Teardown: a 20-minute call about one process, then a written map of where work leaks and a fixed quote for the fix.",
    teardownCta: "Start a Systems Teardown",
    productTitle: "Need a system like this built around your business?",
    productBody:
      "I build custom tools like this for businesses without a CTO. Start with a Systems Teardown: a 20-minute call about one process, then a written map and a fixed quote.",
    previous: "Previous",
    next: "Next",
  },
  ar: {
    source: "اقرأ الكود على GitHub",
    live: "افتح التطبيق",
    glance: "نظرة سريعة",
    facts: { type: "ما هو", status: "الحالة", stack: "مبني بـ", source: "الكود المصدري", live: "التطبيق" },
    privateSource: "خاص: الكود ملك للعميل",
    problem: "المشكلة",
    useCase: "مثال استخدام",
    example: "مثال، خطوة بخطوة",
    how: "كيف يعمل",
    architecture: "البنية",
    architectureBody: "الأجزاء الرئيسية وكيف يمر الطلب عبرها، من الأعلى إلى الأسفل.",
    screenshots: "لقطات الشاشة",
    limits: "الحدود، بوضوح",
    serviceTitle: (name: string) => `تريد ${name} يعمل في نشاطك؟`,
    serviceBody: (name: string) =>
      `أثبّت ${name} على حسابات باسمك وأُعدّه حول طريقة بيعك: نطاق ثابت، وسعر ثابت، وبياناتك لك، بلا ارتباط إجباري.`,
    serviceCta: "اطّلع على ما يشمله الإعداد",
    teardownTitle: "لديك عملية كهذه تكلفك وقتاً؟",
    teardownBody:
      "ابدأ بتفكيك الأنظمة: مكالمة مدتها عشرون دقيقة حول عملية واحدة، ثم خريطة مكتوبة لمواضع تسرّب العمل وسعر ثابت للإصلاح.",
    teardownCta: "ابدأ تفكيك الأنظمة",
    productTitle: "تحتاج نظاماً كهذا مبنياً حول نشاطك؟",
    productBody:
      "أبني أدوات مخصصة كهذه للشركات التي ليس لديها CTO. ابدأ بتفكيك الأنظمة: مكالمة مدتها عشرون دقيقة حول عملية واحدة، ثم خريطة مكتوبة وسعر ثابت.",
    previous: "السابق",
    next: "التالي",
  },
} as const;

const Shot = ({ image, locale, eager = false }: { image: WorkImage; locale: Locale; eager?: boolean }) => (
  <figure className="overflow-hidden rounded-xl border border-border bg-surface">
    <img
      src={image.file}
      width={image.width}
      height={image.height}
      alt={image[locale]}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-auto w-full bg-[var(--background)]"
    />
    <figcaption className={`border-t border-border px-5 py-4 text-[14px] text-muted ${locale === "ar" ? "leading-[1.9]" : "leading-relaxed"}`}>
      {image[locale]}
    </figcaption>
  </figure>
);

const Architecture = ({ work, locale }: { work: Work; locale: Locale }) => {
  const { layers, notes } = work[locale].architecture;
  return (
    <div className="mt-10">
      <ol className="space-y-0" aria-label={LABELS[locale].architecture}>
        {layers.map((layer, index) => (
          <li key={layer.label}>
            <div className="grid gap-3 rounded-xl border border-border bg-surface p-4 md:grid-cols-[9rem_1fr] md:items-center md:gap-6 md:p-5">
              <p className="eyebrow">{layer.label}</p>
              <ul className={`grid gap-3 ${layer.nodes.length > 1 ? "sm:grid-cols-2" : ""} ${layer.nodes.length > 2 ? "lg:grid-cols-3" : ""}`}>
                {layer.nodes.map((node) => (
                  <li key={node.name} className="rounded-lg border border-border bg-[var(--background)] px-4 py-3">
                    <p className="font-mono text-[13px] font-medium text-ink">
                      <bdi>{node.name}</bdi>
                    </p>
                    <p className={`mt-1 text-[13px] text-muted ${locale === "ar" ? "leading-[1.8]" : "leading-snug"}`}>
                      {node.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            {index < layers.length - 1 && (
              <div className="flex justify-center py-1.5 text-muted" aria-hidden="true">
                <ArrowDown size={16} />
              </div>
            )}
          </li>
        ))}
      </ol>
      <ul className="mt-6 space-y-2.5">
        {notes.map((note) => (
          <li key={note} className={`flex items-start gap-2 text-[14px] text-ink ${locale === "ar" ? "leading-[1.9]" : "leading-relaxed"}`}>
            <Check size={15} className="mt-[4px] shrink-0 text-[var(--success)]" aria-hidden="true" />
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
};

/**
 * Plain, quotable facts near the top of the page: the same values the
 * structured data declares, in words a person (or an answer engine) can cite.
 */
const Facts = ({ work, locale }: { work: Work; locale: Locale }) => {
  const t = LABELS[locale];
  const rtl = locale === "ar";
  // Three columns on wide screens: the status line takes two, and the last
  // row fills whatever is left, so the grid never shows an empty cell.
  const rows: { label: string; value: React.ReactNode; span?: string }[] = [
    { label: t.facts.type, value: work[locale].kind },
    { label: t.facts.status, value: work[locale].status, span: "lg:col-span-2" },
    { label: t.facts.stack, value: <bdi>{work.stack.join(", ")}</bdi> },
    {
      label: t.facts.source,
      value:
        work.href && work.repo ? (
          <a href={work.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[13px] text-[var(--primary)] underline-offset-4 hover:underline" dir="ltr">
            {/* <wbr> lets the path wrap at its slashes on a phone, not mid-word. */}
            github.com/
            <wbr />
            {work.repo.split("/")[0]}/
            <wbr />
            {work.repo.split("/")[1]}
          </a>
        ) : (
          t.privateSource
        ),
    },
  ];
  if (work.live) {
    rows.push({
      label: t.facts.live,
      value: (
        <a href={work.live} target="_blank" rel="noopener noreferrer" className="font-mono text-[13px] text-[var(--primary)] underline-offset-4 hover:underline" dir="ltr">
          {host(work.live)}
        </a>
      ),
    });
  }
  return (
    <section className="border-b border-border" aria-labelledby="glance">
      <div className="shell py-10 md:py-12">
        <h2 id="glance" className="eyebrow">
          {t.glance}
        </h2>
        <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`bg-surface p-4 md:p-5 ${row.span ?? ""} ${
                i === rows.length - 1 ? (rows.length % 2 ? "sm:col-span-2 lg:col-span-1" : "lg:col-span-2") : ""
              }`}
            >
              <dt className="text-[12px] font-medium text-muted">{row.label}</dt>
              <dd className={`mt-1.5 text-[14px] text-ink ${rtl ? "leading-[1.85]" : "leading-snug"}`}>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export const CaseStudy = ({ slug, locale }: { slug: string; locale: Locale }) => {
  const work = findWork(slug);
  if (!work) return null;

  // Previous and next stay inside the same homepage section.
  const siblings = workInGroup(work.group);
  const index = siblings.indexOf(work);
  const copy = work[locale];
  const t = { ...LABELS[locale], ...GROUPS[work.group][locale] };
  const rtl = locale === "ar";
  const Forward = rtl ? ArrowLeft : ArrowRight;
  const Back = rtl ? ArrowRight : ArrowLeft;
  const External = rtl ? ArrowUpLeft : ArrowUpRight;
  const prose = rtl ? "leading-[1.9]" : "leading-relaxed";
  const heading = rtl ? "leading-[1.35]" : "";
  const [cover, ...gallery] = work.images;
  const previous = siblings[(index - 1 + siblings.length) % siblings.length];
  const next = siblings[(index + 1) % siblings.length];
  const home = rtl ? "/ar/" : "/";

  return (
    <article>
      <header className="border-b border-border">
        <div className="shell pb-12 pt-10 md:pb-16 md:pt-14">
          <a href={t.backHref} className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-[var(--primary)]">
            <Back size={15} aria-hidden="true" />
            {t.back}
          </a>
          <p className="eyebrow mt-8">{t.eyebrow}</p>
          <h1 className={`h-display mt-4 max-w-[20ch] ${heading}`}>
            <bdi>{work.name}</bdi>
          </h1>
          <p className="mt-3 text-[15px] font-medium text-[var(--primary-strong)]">{copy.kind}</p>
          <p className={`lede mt-6 max-w-prose text-pretty ${rtl ? "leading-[1.9]" : ""}`}>{copy.summary}</p>

          {(work.live || work.href) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {work.live && (
                <a href={work.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {t.live}
                  <External size={16} aria-hidden="true" />
                </a>
              )}
              {work.href && (
                <a href={work.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  {t.source}
                  <External size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          <div className="mt-12">
            <Shot image={cover} locale={locale} eager />
          </div>
        </div>
      </header>

      <Facts work={work} locale={locale} />

      <section className="section border-b border-border" aria-labelledby="problem">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="problem" className={`h-section ${heading}`}>
              {t.problem}
            </h2>
            <div className={`mt-6 max-w-prose space-y-4 text-[16px] text-muted ${prose}`}>
              {copy.problem.map((paragraph, i) => (
                <p key={paragraph.slice(0, 24)} className={i === 0 ? "text-ink" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div>
            <h2 className={`h-section ${heading}`}>{t.useCase}</h2>
            <p className={`mt-6 max-w-prose text-[16px] text-ink ${prose}`}>{copy.useCase.who}</p>
            <h3 className="eyebrow mt-8">{t.example}</h3>
            <ol className="mt-4 grid gap-px overflow-hidden rounded-xl border border-border bg-[var(--border)]">
              {copy.useCase.steps.map((step, i) => (
                <li key={step} className="flex gap-4 bg-surface p-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--primary-soft)] font-mono text-[12px] font-medium text-[var(--primary-strong)]">
                    {i + 1}
                  </span>
                  <span className={`text-[14px] text-ink ${prose}`}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section border-b border-border bg-surface" aria-labelledby="how">
        <div className="shell">
          <h2 id="how" className={`h-section ${heading}`}>
            {t.how}
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {copy.how.map((step, i) => (
              <li key={step.title} className="card flex flex-col bg-[var(--background)] p-6">
                <span className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h-card mt-3">{step.title}</h3>
                <p className={`mt-3 text-[14px] text-muted ${prose}`}>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-b border-border" aria-labelledby="architecture">
        <div className="shell">
          <h2 id="architecture" className={`h-section ${heading}`}>
            {t.architecture}
          </h2>
          <p className={`lede mt-4 max-w-prose ${rtl ? "leading-[1.9]" : ""}`}>{t.architectureBody}</p>
          <Architecture work={work} locale={locale} />
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section border-b border-border bg-surface" aria-labelledby="screenshots">
          <div className="shell">
            <h2 id="screenshots" className={`h-section ${heading}`}>
              {t.screenshots}
            </h2>
            <p className={`mt-4 max-w-prose text-[14px] text-muted ${prose}`}>{work.imageSource[locale]}</p>
            <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
              {gallery.map((image) => (
                <Shot key={image.file} image={image} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section border-b border-border" aria-labelledby="limits">
        <div className="shell">
          <div className="max-w-[46rem] rounded-xl border border-border bg-surface p-6 md:p-8">
            <h2 id="limits" className={`h-card flex items-center gap-2 ${heading}`}>
              <TriangleAlert size={18} className="shrink-0 text-muted" aria-hidden="true" />
              {t.limits}
            </h2>
            <p className={`mt-4 text-[15px] text-ink ${prose}`}>{copy.limits}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="panel-accent overflow-hidden rounded-xl p-8 md:p-12">
            <h2 className={`h-section max-w-[24ch] ${heading}`}>
              {work.service ? t.serviceTitle(work.name) : work.group !== "system" ? t.productTitle : t.teardownTitle}
            </h2>
            <p className={`mt-4 max-w-prose text-[1.0625rem] text-ink/80 ${prose}`}>
              {work.service ? t.serviceBody(work.name) : work.group !== "system" ? t.productBody : t.teardownBody}
            </p>
            <a href={work.service ? `${home}#${work.service}` : AUDIT_URL} className="btn btn-primary mt-8">
              {work.service ? t.serviceCta : t.teardownCta}
              <Forward size={17} aria-hidden="true" />
            </a>
          </div>

          <nav className="mt-10 grid gap-4 sm:grid-cols-2" aria-label={t.eyebrow}>
            {[
              { item: previous, label: t.previous, Icon: Back },
              { item: next, label: t.next, Icon: Forward },
            ].map(({ item, label, Icon }) => (
              <a
                key={label}
                href={workPath(item.slug, locale)}
                className="card group flex items-center justify-between gap-4 p-5 transition hover:border-[var(--primary)]"
              >
                <span>
                  <span className="eyebrow block">{label}</span>
                  <span className="h-card mt-1 block group-hover:text-[var(--primary)]">
                    <bdi>{item.name}</bdi>
                  </span>
                  <span className="mt-1 block text-[13px] text-muted">{item[locale].kind}</span>
                </span>
                <Icon size={18} className="shrink-0 text-muted group-hover:text-[var(--primary)]" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </section>
    </article>
  );
};
