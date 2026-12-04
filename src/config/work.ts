import registry from "./work.json";

/**
 * Case studies for the systems and agents, one page each in English and
 * Arabic: /work/<slug> and /ar/work/<slug>/.
 *
 * The JSON file beside this one is the single source of truth. This module
 * types it for the pages; scripts/seo-data.mjs reads the same file for the
 * route table, the structured data and the image sitemap, so a case study
 * cannot be published without also being declared to search engines.
 *
 * Every claim in the JSON comes from the project's own repository: its README,
 * its code, or the app running locally. Screenshots are real; where they show
 * demo or synthetic data, imageSource says so on the page.
 */
export type Locale = "en" | "ar";

export type WorkImage = { file: string; width: number; height: number; en: string; ar: string };

export type ArchitectureNode = { name: string; detail: string };
export type ArchitectureLayer = { label: string; nodes: ArchitectureNode[] };

export type WorkCopy = {
  kind: string;
  summary: string;
  problem: string[];
  useCase: { who: string; steps: string[] };
  how: { title: string; body: string }[];
  architecture: { layers: ArchitectureLayer[]; notes: string[] };
  limits: string;
};

export type Work = {
  slug: string;
  name: string;
  repo: string;
  href: string;
  stack: string[];
  /** Id of the ready-built service in content.ts that installs this system, if any. */
  service?: string;
  images: WorkImage[];
  imageSource: Record<Locale, string>;
  en: WorkCopy;
  ar: WorkCopy;
};

export const WORK: Work[] = registry;

export const workPath = (slug: string, locale: Locale = "en") =>
  locale === "ar" ? `/ar/work/${slug}/` : `/work/${slug}`;

export const findWork = (slug: string) => WORK.find((item) => item.slug === slug);
