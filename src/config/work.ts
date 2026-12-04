import registry from "./work.json";

/**
 * Case studies for the systems, agents and products, one page each in English
 * and Arabic: /work/<slug> and /ar/work/<slug>/.
 *
 * The JSON file beside this one is the single source of truth. This module
 * types it for the pages; scripts/seo-data.mjs reads the same file for the
 * route table, the structured data and the image sitemap, so a case study
 * cannot be published without also being declared to search engines.
 *
 * Every claim in the JSON comes from the project's own repository: its README,
 * its code, or the app running locally. Screenshots are real; where they show
 * demo or synthetic data, imageSource says so on the page.
 *
 * "client" entries are systems built for a client whose code and deployment
 * belong to that client. They carry no repo or live link, appear under a demo
 * brand, and never name the client; imageSource says how they were shot.
 */
export type Locale = "en" | "ar";

export type WorkImage = { file: string; width: number; height: number; en: string; ar: string };

export type ArchitectureNode = { name: string; detail: string };
export type ArchitectureLayer = { label: string; nodes: ArchitectureNode[] };

export type WorkCopy = {
  kind: string;
  summary: string;
  /** One line on where it runs and under what licence, e.g. "Live at …. Open source under MIT." */
  status: string;
  problem: string[];
  useCase: { who: string; steps: string[] };
  how: { title: string; body: string }[];
  architecture: { layers: ArchitectureLayer[]; notes: string[] };
  limits: string;
};

/**
 * "system": self-hosted systems and agents (#systems). "product": my own products (#products).
 * "client": private systems built for a client, shown rebranded (#projects).
 */
export type WorkGroup = "system" | "product" | "client";

export type Work = {
  group: WorkGroup;
  slug: string;
  name: string;
  /** Public GitHub repository. Absent for client work, whose source is the client's. */
  repo?: string;
  href?: string;
  /** Public deployment, where there is one. Products without it say so in their status line. */
  live?: string;
  /** schema.org applicationCategory for products, e.g. "EducationalApplication". */
  category?: string;
  stack: string[];
  /** Id of the ready-built service in content.ts that installs this system, if any. */
  service?: string;
  images: WorkImage[];
  imageSource: Record<Locale, string>;
  en: WorkCopy;
  ar: WorkCopy;
};

export const WORK = registry as Work[];

export const workPath = (slug: string, locale: Locale = "en") =>
  locale === "ar" ? `/ar/work/${slug}/` : `/work/${slug}`;

export const findWork = (slug: string) => WORK.find((item) => item.slug === slug);

/** The entries of one group, in the order they appear on the homepage. */
export const workInGroup = (group: WorkGroup) => WORK.filter((item) => item.group === group);
