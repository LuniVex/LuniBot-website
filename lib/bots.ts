import data from "@/data/bots.json";
import type { BotPhase } from "./moon";

export type BotStatus = "active" | "beta" | "archived";

/** One entry in data/bots.json. Add a bot by adding an object of this shape. */
export interface Bot {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  language: string;
  runtime: string;
  tags: string[];
  status: BotStatus;
  version: string;
  /** Logo name, drawn in components/AppIcon.tsx ("mail-bubble", "voice-notes"). Unknown names show the first letter. */
  icon: string;
  features: string[];
  commands: { name: string; description: string }[];
  requirements: string[];
  /** "none", or a sentence saying what leaves the user's machine. */
  telemetry: string;
  released: string;
  updated: string;
  license: string;
  /**
   * The bot's place in the lunar cycle, shown as its badge. Phases follow one rule: how much of the
   * bot's work stays on your own machine (full: all of it; new: not released yet). `reason` says why.
   */
  lunar: { phase: BotPhase; reason: string };
  /**
   * Screenshots, shown as framed plates. Put each file under public/ at the path given (PNG at 2x,
   * 1600×1000, 16:10). Until a file exists, its plate shows a drawing of what it will show.
   */
  shots: Shot[];
  download: {
    /** Path under public/, e.g. /downloads/my-bot/my-bot-1.0.0.zip */
    file: string;
    sourceDir: string;
    github: { repo: string; path: string; releases: string };
  };
}

export interface Shot { file: string; caption: string; kind: "chat" | "card" | "list" }

/**
 * A bot that is built but not released yet (data/bots.json `upcoming`). It gets a coming-soon card on the
 * hub and its own page, but no download, stats or votes. Its phase is always the new moon. To release it,
 * move it to `bots` with the fields a released bot needs (download, dates, shots, status).
 */
export interface UpcomingBot extends Pick<Bot, "name" | "slug" | "tagline" | "description" | "language" | "runtime" | "version" | "icon" | "features" | "commands" | "requirements" | "telemetry" | "license" | "lunar"> {
  /** Where it stands, one or two words ("In testing"). */
  stage: string;
  /** One or two sentences on what still has to happen before release. */
  note: string;
}

export const site = data.site;
export const bots = data.bots as unknown as Bot[];
export const upcoming = (data.upcoming ?? []) as unknown as UpcomingBot[];

/** Site news for the hub's Latest updates (data/bots.json `updates`), merged with the bots' own dates. */
export interface SiteUpdate { date: string; text: string; href?: string }
export const updates = (data.updates ?? []) as SiteUpdate[];

/** Planned work, shown on /roadmap in this order (data/bots.json `roadmap`). Bots in `upcoming` are listed there on their own. */
export interface RoadmapItem {
  name: string;
  /** A bot that doesn't exist yet, or a change to a released one. */
  kind: "new" | "update";
  /** "Next" or "Later". Never a date. */
  stage: string;
  text: string;
  /** The bot's page, for updates. */
  slug?: string;
}
export const roadmap = data.roadmap as RoadmapItem[];

export const getBot = (slug: string) => bots.find((b) => b.slug === slug);
export const getUpcoming = (slug: string) => upcoming.find((b) => b.slug === slug);
export const allTags = () => [...new Set(bots.flatMap((b) => b.tags))].sort();
// Folder names can contain spaces ("music bot"), so each path segment is URL-encoded.
export const sourceUrl = (b: Bot) =>
  `https://github.com/${b.download.github.repo}/tree/main/${b.download.github.path.split("/").map(encodeURIComponent).join("/")}`;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3001")
).replace(/\/$/, "");

/**
 * Full link-preview tags for a page. A page's own `openGraph` replaces the site-wide one rather than
 * merging with it, so every page builds the complete set here. The preview image comes from the
 * route's opengraph-image file, which Next adds on its own.
 */
export function preview(path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, siteName: site.name, locale: "en_GB", url: path, title, description },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}
