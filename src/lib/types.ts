/**
 * Domain types shared across the app. These mirror the *shape* the real backend
 * will eventually return, so swapping the mock source inside `api.ts` requires no
 * changes elsewhere.
 */

/** 1 = Supported, 2 = Traditional only, 3 = Contradicted / unsafe. */
export type EvidenceTier = 1 | 2 | 3;

/** Mode A carries a tier; Mode B (heritage) is cultural/spiritual, no tier. */
export type ProductMode = "remedy" | "heritage";

export interface Citation {
  /** Source text, e.g. "Charaka Samhita" (PLACEHOLDER data for the MVP). */
  source: string;
  /** Chapter / verse / page locator. */
  locator?: string;
  /** Original-language passage. */
  original?: string;
  /** Translation of the original passage. */
  translation?: string;
  /** Always true in the MVP — every citation is unverified placeholder data. */
  placeholder: boolean;
}

export interface ResearchLink {
  label: string;
  url: string;
  /** e.g. "PubMed", "Cochrane". */
  publisher?: string;
}

export interface Entry {
  slug: string;
  name: string;
  tradition: string;
  mode: ProductMode;
  /** Present only for remedies (Mode A). */
  tier?: EvidenceTier;
  /** Ailment / category grouping used by the Library filters. */
  category: string;
  /** One-line summary shown on cards. */
  summary: string;
  citation: Citation;
  /** Why the tradition believed this works / matters. */
  rationale: string;
  historicalContext: string;
  researchLinks: ResearchLink[];
  /** Extra caution flags (pregnancy, children, toxic, etc.). */
  cautions?: string[];
}

export interface Tradition {
  slug: string;
  name: string;
  region: string;
  blurb: string;
  status: "live" | "coming-soon";
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

/** Human-readable metadata for a tier — traffic-light label, color, message. */
export interface TierInfo {
  tier: EvidenceTier;
  /** Full label, e.g. "Traditional only". */
  label: string;
  /** Short one-word label for compact badges, e.g. "Unproven". */
  short: string;
  /** Traffic-light color name. */
  light: "green" | "orange" | "red";
  /** Tailwind token name used for the badge accent (tier1|tier2|tier3). */
  colorToken: "tier1" | "tier2" | "tier3";
  /** The mandatory per-tier safety message (verbatim from the project plan). */
  message: string;
}

export interface EntryFilters {
  tradition?: string;
  category?: string;
  tier?: EvidenceTier;
  mode?: ProductMode;
  query?: string;
}

/** A source citation rendered inline inside a chat answer. */
export interface ChatCitation {
  source: string;
  locator?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  tier?: EvidenceTier;
  citations?: ChatCitation[];
  /** Set when the safety layer short-circuits to an emergency redirect. */
  emergency?: boolean;
}

export interface ChatResponse {
  content: string;
  tier?: EvidenceTier;
  citations?: ChatCitation[];
  emergency?: boolean;
}
