/**
 * All customer-facing marketing copy. Kept out of components so the wording can
 * be reviewed as prose, and so the same strings feed the prerendered HTML, the
 * structured data and the llms.txt without drifting apart.
 */

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export const HERO = {
  headline: "The technical partner you don't have on staff.",
  body: "I plan, build and run the internal systems — custom CRMs, client portals, workflow automation, internal tools — for 5–50 person businesses with no CTO and no engineers of their own. One person who owns the technical side properly, the way an in-house hire would, without you having to make that hire.",
  trust:
    "You deal directly with the person writing the code. Your accounts. Your data. Clear documentation. No lock-in.",
} as const;

/* -------------------------------------------------------------------------- */
/* Problem recognition — owner language, left exactly as an owner would say it */
/* -------------------------------------------------------------------------- */

export const PROBLEM_QUOTES = [
  "My team is copying the same information between three different tools.",
  "We lose leads because nobody answers fast enough.",
  "I don't know what's happening in my business without asking someone.",
  "Our client onboarding is 14 emails and a PDF.",
  "We pay for software that does 20% of what we need.",
  "Only one person knows how this works and they're on holiday.",
] as const;

/* -------------------------------------------------------------------------- */
/* Experience — verified facts only. No invented work history.                 */
/* -------------------------------------------------------------------------- */

export const EXPERIENCE_INTRO = [
  "I'm Ibrahem Ahmed, founder of KanyouAI. I'm the one who actually writes the code for everything on this page — no account manager, no team assembled behind the scenes.",
  "Most businesses between 5 and 50 people run on a set of tools that were each added to solve one problem, and never designed to work together. A spreadsheet here, an inbox there, a booking tool that does part of the job, and a person who remembers the rest.",
  "It works, until it does not. A lead sits unanswered. An invoice never gets raised. The one person who knows how a process runs takes a week off. Nobody set out to build it this way — it accumulated.",
  "I take on the technical side of that the way an in-house hire would: a custom CRM, a client portal, a job or booking system, an internal dashboard, or the automation that connects what you already pay for. Built around a process you already run, deployed on accounts in your name, documented so your team can use it without me.",
  "I work on a fixed scope, a fixed price and a fixed date, quoted after I have seen the process. If I do not think I can fix the problem, I say so and we stop.",
] as const;

export type FitList = { title: string; items: string[] };

export const GOOD_FIT: FitList = {
  title: "A good fit",
  items: [
    "Roughly 5 to 50 people, with no internal technical team",
    "An owner, founder or operations manager who can make the decision",
    "One process you can point at that is costing time or losing work",
    "Trades and home services, clinics and allied health, professional services, real estate, logistics, education providers",
  ],
};

export const NOT_A_FIT: FitList = {
  title: "Not a fit",
  items: [
    "You want a marketing website rather than an operational system",
    "You want the cheapest possible quote rather than the right fix",
    "You already have an internal development team who own this work",
    "Nobody on your side can describe how the process currently runs",
  ],
};

/* -------------------------------------------------------------------------- */
/* How I work                                                                 */
/* -------------------------------------------------------------------------- */

export type ProcessStep = { step: string; title: string; quote: string; detail: string };

export const PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Map",
    quote: "I spend 20 minutes on what you actually do, not what you want built.",
    detail:
      "We walk through one process end to end: who touches it, where it stops, what gets re-typed, and what falls through. You get a written map of where work leaks and what is worth fixing first.",
  },
  {
    step: "02",
    title: "Quote",
    quote: "Fixed scope, fixed price, fixed date. If I can't fix it, I tell you and we stop.",
    detail:
      "One priority, written down in plain language, with what is included and what is not. You approve a defined piece of work, not an open-ended engagement.",
  },
  {
    step: "03",
    title: "Build",
    quote: "You see it working in week one, not at the end.",
    detail:
      "You get something you can open and click early, and it keeps getting closer to how your team works. No long silence followed by a reveal.",
  },
  {
    step: "04",
    title: "Hand over",
    quote: "Your data, your accounts, your documentation. No lock-in.",
    detail:
      "The system runs on accounts in your name. You get written documentation and your team gets trained on it. If you stop working with me, nothing breaks and nothing is held hostage.",
  },
];

/* -------------------------------------------------------------------------- */
/* Services — exactly four offers, no pricing published                        */
/* -------------------------------------------------------------------------- */

export type Service = {
  id: string;
  name: string;
  tagline: string;
  body: string;
  forYouIf: string[];
  deliverables: string[];
  note?: string;
  primary?: boolean;
};

export const SERVICES: Service[] = [
  {
    id: "systems-teardown",
    name: "Systems Teardown",
    tagline: "Start here.",
    body: "A 20-minute call, then a written map showing where work leaks, what is worth fixing first, and a fixed quote for the highest-priority fix. The written map arrives within 48 hours of the call.",
    forYouIf: [
      "You know something is wasting time but not exactly what",
      "You want a plan before you commit to a build",
      "You want to know what a fix costs before you decide",
    ],
    deliverables: [
      "20-minute call on one real process",
      "Written map of where work leaks, within 48 hours",
      "The one fix worth doing first, and why",
      "A fixed quote for that fix",
    ],
    primary: true,
  },
  {
    id: "core-system-build",
    name: "Core System Build",
    tagline: "One system, built around a real process.",
    body: "A single operational system built around how your business already works — not a template you have to bend your process around.",
    forYouIf: [
      "A process is running on spreadsheets and inboxes",
      "Off-the-shelf software does part of the job but not the important part",
      "You need one place your team can actually work from",
    ],
    deliverables: [
      "The working system, built to the agreed scope",
      "Deployed on accounts in your name",
      "Your existing data migrated in",
      "Team training and written documentation",
    ],
    note: "Examples: custom CRM, client portal, job or booking system, internal dashboard, quoting system.",
  },
  {
    id: "automation-sprint",
    name: "Automation Sprint",
    tagline: "Stop the repeated copying.",
    body: "Connect the systems you already pay for so repetitive manual copying and follow-up work stops happening by hand.",
    forYouIf: [
      "The same information is typed into more than one tool",
      "Follow-up depends on someone remembering",
      "Reports are assembled manually every week",
    ],
    deliverables: [
      "Live automations, tested against real cases",
      "A runbook covering what runs, when, and what to do if it stops",
    ],
    note: "Examples: lead capture and response, missed-call follow-up, client onboarding, reporting, document handling.",
  },
  {
    id: "care-plan",
    name: "Care Plan",
    tagline: "After the build.",
    body: "Ongoing monitoring, fixes and small changes, plus one improvement each month. For businesses running a system I built.",
    forYouIf: [
      "You have a system running and want it looked after",
      "You want small changes handled without starting a new project",
    ],
    deliverables: [
      "Monitoring and fixes",
      "Small changes as your process changes",
      "One improvement per month",
    ],
    note: "Available after a build. Not a starting point.",
  },
];

/* -------------------------------------------------------------------------- */
/* Ready-built systems — two of my own systems, installed for one business.     */
/* Each links to its case study in src/config/work.json via the same id.        */
/* -------------------------------------------------------------------------- */

export type SystemService = {
  id: string;
  slug: string;
  name: string;
  system: string;
  body: string;
  forYouIf: string[];
  deliverables: string[];
  note?: string;
};

export const SYSTEM_SERVICES_INTRO =
  "Two systems I built and published are ready to run. Instead of building from scratch, I install one on accounts in your name and set it up around how you sell. Same rules as everything else: it starts with a Teardown, the scope and price are fixed, and the data is yours.";

export const SYSTEM_SERVICES: SystemService[] = [
  {
    id: "homing-setup",
    slug: "homing",
    name: "Outreach System",
    system: "Homing",
    body: "Your own email server with outreach built in: leads uploaded, each email written from your offer, follow-ups sent in the same thread, and every reply in one inbox.",
    forYouIf: [
      "You sell by email and follow-up depends on someone remembering",
      "You pay per contact or per seat for outreach tools",
      "You want leads, mail and replies on a server you own",
    ],
    deliverables: [
      "Homing installed on a server in your name, on your domain",
      "SPF, DKIM and DMARC records set up and checked",
      "Your offer and first sequence written with you",
      "Team walkthrough and a written runbook",
    ],
  },
  {
    id: "dm-agent-setup",
    slug: "dm-ai-chat",
    name: "DM Agent System",
    system: "DM AI Chat",
    body: "AI agents that answer enquiries from your own information, ask the qualifying questions, book the call into your calendar, and hand anything tricky to a person.",
    forYouIf: [
      "Enquiries arrive by message and wait until someone is free",
      "Out-of-hours messages go unanswered",
      "You want calls booked without someone watching the inbox",
    ],
    deliverables: [
      "DM AI Chat installed on a server in your name, with your own AI key",
      "Website chat live, with agents taught from your site and documents",
      "Qualifying questions, follow-ups and calendar booking set up",
      "Team walkthrough and a written runbook",
    ],
    note: "Instagram, Messenger and WhatsApp need a Meta developer app and a connector built for your account, scoped separately.",
  },
];

/** Pricing is deliberately not published anywhere on the site. */
export const PRICING_NOTE =
  "I don't publish prices for work I haven't scoped. You get a fixed price after the Teardown, once I know what the fix actually involves.";

/* -------------------------------------------------------------------------- */
/* Teardown explainer                                                          */
/* -------------------------------------------------------------------------- */

export const TEARDOWN_STEPS = [
  {
    title: "Answer a few questions",
    body: "A few minutes, online, about one process that is costing you time. No technical knowledge required.",
  },
  {
    title: "Get a preliminary Systems Report",
    body: "A written report showing what looks worth reviewing first, based on the answers you gave. It arrives on screen straight away.",
  },
  {
    title: "Book the 20-minute call",
    body: "If it looks like a fit, we go through the process properly together. That call is the actual Systems Teardown.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Proof — verifiable only. Every item here is a link a prospect can open.      */
/* -------------------------------------------------------------------------- */

export type ClientSystem = {
  name: string;
  href: string;
  domain: string;
  kind: string;
  body: string;
  featured: boolean;
};

export const CLIENT_SYSTEMS: ClientSystem[] = [
  {
    name: "Al Mujtahid",
    href: "https://almujtahidedu.com/",
    domain: "almujtahidedu.com",
    kind: "Student enquiry and admissions flow",
    body: "An Arabic-first platform that takes a prospective student from browsing programmes to a structured admissions enquiry, so enquiries arrive complete rather than as loose messages.",
    featured: true,
  },
  {
    name: "Al-Ghufran",
    href: "https://al-ghufran.com/",
    domain: "al-ghufran.com",
    kind: "Education consultancy website",
    body: "Arabic-first site presenting study services and a clear path to a consultation.",
    featured: true,
  },
  {
    name: "Abdul Hai Trading",
    href: "https://abdulhaitrading.com/",
    domain: "abdulhaitrading.com",
    kind: "International trade website",
    body: "Bilingual corporate and product site for an agricultural commodities business.",
    featured: true,
  },
];

export const OPEN_SOURCE_NOTE =
  "Public repositories on GitHub, including unit, API, end-to-end and multi-language test suites. You can read how I write and test software before you hire me.";

/* -------------------------------------------------------------------------- */
/* Products — SaaS tools built and shipped independently, not client work.     */
/* -------------------------------------------------------------------------- */

export type Product = ClientSystem & {
  /** Case study at /work/<slug>, defined in work.json. */
  slug: string;
};

export const PRODUCTS_INTRO =
  "Alongside client work, I build and ship my own products under KanyouAI. Same habit, aimed at my own ideas instead of someone else's process.";

export const PRODUCTS: Product[] = [
  {
    slug: "focusflow",
    name: "FocusFlow",
    href: "https://focusflowai.site/",
    domain: "focusflowai.site",
    kind: "AI task planning and focus app",
    body: "Breaks a vague goal down into actionable subtasks, then pairs the list with a Pomodoro focus timer and drag-and-drop organisation.",
    featured: true,
  },
  {
    slug: "ai-student",
    name: "AI Student",
    href: "https://ai-student-omega.vercel.app/",
    domain: "ai-student-omega.vercel.app",
    kind: "Arabic-first AI tutoring platform",
    body: "Built for middle school students in Sudan: pick your grade and textbook, and the AI answers only from that curriculum, grounded with retrieval rather than general knowledge.",
    featured: true,
  },
  {
    slug: "boltfy",
    name: "Boltfy",
    href: "https://boltfy-five.vercel.app/",
    domain: "boltfy-five.vercel.app",
    kind: "Form builder and email newsletter tool",
    body: "Build a signup form, embed it on any site, collect subscribers with their consent and send them email campaigns, with one-click unsubscribe in every email.",
    featured: true,
  },
  {
    slug: "truthcheck",
    name: "TruthCheck",
    href: "https://truth-check-eta.vercel.app/",
    domain: "truth-check-eta.vercel.app",
    kind: "Evidence-first fact-checking",
    body: "Paste a claim, a link, an image or a document and get a sourced verdict — true, false, misleading, partly true or unverified — with the evidence for and against it.",
    featured: true,
  },
  {
    slug: "carousel-studio",
    name: "Carousel Studio",
    href: "https://github.com/ibrahembuilds/carousel-studio",
    domain: "github.com/ibrahembuilds",
    kind: "AI social carousel builder, open source",
    body: "Turns a brief, a template or a chat with your AI assistant into editable carousels for Instagram, LinkedIn, X, TikTok and Pinterest, then exports to PNG, JPG, PDF or editable PowerPoint.",
    featured: true,
  },
  {
    slug: "ai-web-builder",
    name: "AI Web Builder",
    href: "https://github.com/ibrahembuilds/AI-web-builder-",
    domain: "github.com/ibrahembuilds",
    kind: "AI website generator, open source",
    body: "Generates a full site from a written brief, then edits its own HTML, CSS and JavaScript from further prompts.",
    featured: true,
  },
  {
    slug: "grabbox",
    name: "GrabBox",
    href: "https://github.com/ibrahembuilds/GrabBox",
    domain: "github.com/ibrahembuilds",
    kind: "Shared pages, HTML studio and encrypted key vault",
    body: "No account, no tracking, no dependencies. Keys are encrypted in the browser with AES-256-GCM.",
    featured: false,
  },
  {
    slug: "agencyos",
    name: "AgencyOS",
    href: "https://github.com/ibrahembuilds/agencyos-firebase",
    domain: "github.com/ibrahembuilds",
    kind: "Agency operating system, working MVP",
    body: "Client CRM, leads, public lead forms and projects for an agency, on Supabase with row-level security.",
    featured: false,
  },
];

/* -------------------------------------------------------------------------- */
/* Systems & agents — larger self-hosted systems and AI agents, all public     */
/* source. Every claim below is taken from the repository's own README.        */
/* -------------------------------------------------------------------------- */

export type BuiltSystem = {
  slug: string;
  name: string;
  href: string;
  repo: string;
  kind: string;
  body: string;
  highlights: string[];
  stack: string[];
};

export const SYSTEMS_INTRO =
  "Bigger builds: complete systems and AI agents, built end to end and published with their source code. They run on your own server or computer, so the data stays with you, and each one ships with its own automated tests. Open any of them for the problem, a real use case, how it works and the architecture.";

export const SYSTEMS: BuiltSystem[] = [
  {
    slug: "homing",
    name: "Homing",
    href: "https://github.com/ibrahembuilds/homing-mail",
    repo: "ibrahembuilds/homing-mail",
    kind: "Self-hosted email outreach system",
    body: "Your own email server with outreach built in. Upload leads, let AI write each email, follow up automatically, and answer every reply from one inbox. Contacts, mail and API keys never leave your server.",
    highlights: [
      "AI writes a personal email per lead, using only the facts it was given",
      "Follow-ups in the same thread, subject-line tests, warm-up and sending limits",
      "Replies sorted by AI in one inbox; an agent drafts and schedules, you approve before it sends",
    ],
    stack: ["Python", "Docker", "MIT"],
  },
  {
    slug: "dm-ai-chat",
    name: "DM AI Chat",
    href: "https://github.com/ibrahembuilds/DM-Chat-ai",
    repo: "ibrahembuilds/DM-Chat-ai",
    kind: "AI chat agents that answer, qualify and sell",
    body: "A setter that asks qualifying questions and books the call, a support agent that answers from your business information, and a sales agent that shares the checkout link. Bring your own AI key.",
    highlights: [
      "Website chat in one script tag; the engine is ready for Instagram, Messenger and WhatsApp connectors",
      "Drag-and-drop automation canvas with branches, follow-ups and hand-off to a person",
      "Knowledge library from your website, PDFs and text, with sources shown on every answer",
    ],
    stack: ["Next.js", "TypeScript", "Docker", "MIT"],
  },
  {
    slug: "crewbot",
    name: "CrewBot",
    href: "https://github.com/ibrahembuilds/CrewBot",
    repo: "ibrahembuilds/CrewBot",
    kind: "AI employee workspace for a business",
    body: "A Mentor learns your business, proposes a team of AI employees, and turns goals into tracked work — each task with an owner, a brief, a status and an output.",
    highlights: [
      "Studio produces logos, posters, social graphics, short videos and landing pages",
      "Messages to Slack and GitHub need your review before anything is sent",
      "Separate employees, keys, knowledge and tasks for each company",
    ],
    stack: ["Python", "No dependencies"],
  },
  {
    slug: "scrapex",
    name: "ScrapeX",
    href: "https://github.com/ibrahembuilds/ScrapeX",
    repo: "ibrahembuilds/ScrapeX",
    kind: "Research agent for the web and social media",
    body: "Ask a question and watch it search the live web and 10 social platforms, then answer with sources you can click. When a platform blocks access, it says so instead of inventing a result.",
    highlights: [
      "Streams every search and page it reads while it works",
      "Competitor discovery and mention tracking across platforms",
      "One API for Reddit, Hacker News, Bluesky, YouTube, X and more",
    ],
    stack: ["Python", "MIT"],
  },
  {
    slug: "arda",
    name: "ARDA",
    href: "https://github.com/ibrahembuilds/arda-agent",
    repo: "ibrahembuilds/arda-agent",
    kind: "Research and decision agent",
    body: "Gathers evidence, weighs sources against each other and settles conflicts, then gives a cited recommendation with a calibrated confidence — or refuses to recommend when the evidence does not support one.",
    highlights: [
      "One Python file, standard library only, no API keys required",
      "78 automated tests and a full evaluation suite",
      "An optional language model may only reword findings; it cannot change a decision",
    ],
    stack: ["Python", "No dependencies"],
  },
];

/* -------------------------------------------------------------------------- */
/* FAQ — kept in sync with the FAQPage structured data in scripts/seo-data.mjs  */
/* -------------------------------------------------------------------------- */

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "What is a Systems Teardown?",
    a: "A 20-minute call about one process in your business, followed by a written map of where work leaks, what is worth fixing first, and a fixed quote for that fix. You get the written map within 48 hours of the call.",
  },
  {
    q: "Do I need to know what I want built?",
    a: "No. Most owners know something is wasting time without knowing exactly where. That is what the Teardown is for. You describe how the work happens now, and I map where it leaks.",
  },
  {
    q: "Who actually does the work?",
    a: "I do. You deal directly with the person writing the code. There is no account manager in between and no team being assembled behind the scenes.",
  },
  {
    q: "What does it cost?",
    a: "Every build is quoted as fixed scope, fixed price, fixed date — after the Teardown, because the price depends on what the process actually needs. I don't publish price bands for work I haven't scoped.",
  },
  {
    q: "How long does a build take?",
    a: "You get a fixed date with your quote, once the scope is defined. Before that I would be guessing, and a guessed date is worth nothing to you.",
  },
  {
    q: "Do I have to replace the software we already use?",
    a: "Usually not. Often the faster fix is connecting what you already pay for so information stops being copied between tools. If something genuinely needs replacing, I tell you why.",
  },
  {
    q: "Who owns the system and the data?",
    a: "You do. It runs on accounts in your name, your data stays yours, and you get written documentation. If you stop working with me, nothing breaks and nothing is held hostage.",
  },
  {
    q: "What if you can't help?",
    a: "I tell you and we stop. If the problem is better solved by software you can buy, or by a change that needs no software at all, that is what I will say.",
  },
  {
    q: "Which businesses is this for?",
    a: "Owners, founders and operations managers of businesses with roughly 5 to 50 people that don't have an internal technical team. Most often trades and home services, clinics and allied health, professional services, real estate, logistics and education providers.",
  },
];
