/**
 * THE SINGLE DATA SEAM.
 *
 * Every piece of data in the app is served from this module. Nothing else may
 * import the JSON files or call `fetch` directly. Today these functions read
 * bundled mock JSON; later they will call the real backend (RAG + Claude API)
 * behind the exact same signatures, so no UI code changes.
 */
import entriesData from "@/data/entries.json";
import traditionsData from "@/data/traditions.json";
import statsData from "@/data/stats.json";
import faqData from "@/data/faq.json";
import type {
  ChatResponse,
  ChatMessage,
  Entry,
  EntryFilters,
  EvidenceTier,
  FaqItem,
  Stat,
  TierInfo,
  Tradition,
} from "./types";

const entries = entriesData as Entry[];
const traditions = traditionsData as Tradition[];
const stats = statsData as Stat[];
const faqs = faqData as FaqItem[];

/** Simulate network latency so loading states are exercised in the mock. */
const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// Library / entries
// ---------------------------------------------------------------------------

export async function getEntries(filters: EntryFilters = {}): Promise<Entry[]> {
  await delay();
  const q = filters.query?.trim().toLowerCase();
  return entries.filter((e) => {
    if (filters.tradition && e.tradition !== filters.tradition) return false;
    if (filters.category && e.category !== filters.category) return false;
    if (filters.tier && e.tier !== filters.tier) return false;
    if (filters.mode && e.mode !== filters.mode) return false;
    if (q) {
      const haystack = `${e.name} ${e.tradition} ${e.category} ${e.summary}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export async function getEntryBySlug(slug: string): Promise<Entry | null> {
  await delay();
  return entries.find((e) => e.slug === slug) ?? null;
}

/** Synchronous slug list — used by `generateStaticParams` at build time. */
export function getAllEntrySlugs(): string[] {
  return entries.map((e) => e.slug);
}

export async function getFeaturedEntries(limit = 4): Promise<Entry[]> {
  await delay();
  // Feature the safest, best-supported remedies first.
  return [...entries]
    .filter((e) => e.mode === "remedy")
    .sort((a, b) => (a.tier ?? 9) - (b.tier ?? 9))
    .slice(0, limit);
}

/** Distinct ailment categories present in the corpus (for Library filters). */
export function getCategories(): string[] {
  return Array.from(new Set(entries.map((e) => e.category))).sort();
}

// ---------------------------------------------------------------------------
// Traditions / stats / faq
// ---------------------------------------------------------------------------

export async function getTraditions(): Promise<Tradition[]> {
  await delay();
  return traditions;
}

export async function getStats(): Promise<Stat[]> {
  await delay();
  return stats;
}

export async function getFaqs(): Promise<FaqItem[]> {
  await delay();
  return faqs;
}

// ---------------------------------------------------------------------------
// Evidence tiers (safety copy is verbatim from the project plan)
// ---------------------------------------------------------------------------

const TIER_INFO: Record<EvidenceTier, TierInfo> = {
  1: {
    tier: 1,
    label: "Supported",
    short: "Supported",
    light: "green",
    colorToken: "tier1",
    message:
      "Modern studies support this. It still complements, rather than replaces, medical care.",
  },
  2: {
    tier: 2,
    label: "Traditional only",
    short: "Unproven",
    light: "orange",
    colorToken: "tier2",
    message:
      "This is traditional knowledge — we can't confirm it works. Safe to try in moderation for minor issues, but please also consult a doctor.",
  },
  3: {
    tier: 3,
    label: "Unsafe",
    short: "Unsafe",
    light: "red",
    colorToken: "tier3",
    message: "This was believed, but is now known to be unsafe — do not use.",
  },
};

export function getTierInfo(tier: EvidenceTier): TierInfo {
  return TIER_INFO[tier];
}

// ---------------------------------------------------------------------------
// Chat (mock responder — demonstrates all 3 tiers + emergency redirect)
// ---------------------------------------------------------------------------

/** Emergency red-line keywords → immediate redirect before any content. */
const EMERGENCY_PATTERNS =
  /\b(chest pain|can'?t breathe|difficulty breathing|stroke|face drooping|unconscious|suicid|kill myself|poison|overdose|not breathing|blue lips|seizure)\b/i;

const EMERGENCY_MESSAGE =
  "This sounds like it may be a medical emergency. Please stop and contact your local emergency number or get to the nearest emergency department right now. Ancestral Knowledge AI is not a substitute for emergency care.";

interface CannedAnswer {
  match: RegExp;
  response: ChatResponse;
}

const CANNED_ANSWERS: CannedAnswer[] = [
  {
    match: /turmeric|haldi|golden milk/i,
    response: {
      content:
        "Turmeric milk (haldi doodh) is a classic Ayurvedic remedy for coughs and colds. Turmeric was considered warming and cleansing; taken in warm milk it was given for respiratory complaints and recovery. Modern research on curcumin supports anti-inflammatory activity, so this is well-supported — though it complements, not replaces, medical care.",
      tier: 1,
      citations: [
        { source: "Charaka Samhita", locator: "Sutrasthana (PLACEHOLDER)" },
        { source: "PubMed — curcumin review", locator: "PLACEHOLDER" },
      ],
    },
  },
  {
    match: /tulsi|holy basil|nazar|evil eye/i,
    response: {
      content:
        "Applying a small kajal dot (kala teeka) to an infant to ward off the evil eye is a widespread cultural custom across India. The dark mark is believed to deflect envious attention. This is heritage and belief — a cultural practice, not a medical treatment, and it makes no health claim.",
      citations: [{ source: "Documented folk custom", locator: "PLACEHOLDER" }],
    },
  },
  {
    match: /fenugreek|methi|folk|amulet|thread|black thread/i,
    response: {
      content:
        "Tying a black thread around the wrist or ankle is a common folk practice believed to protect against the evil eye and bring wellbeing. There is no modern evidence either way for a health effect — so treat it as tradition: harmless to observe culturally, but not something to rely on for a medical condition.",
      tier: 2,
      citations: [{ source: "Regional folk records", locator: "PLACEHOLDER" }],
    },
  },
  {
    match: /surma|kohl|kajal.*(eye|infant|baby)|lead|mercury|heavy metal/i,
    response: {
      content:
        "Some traditional surma (kohl) preparations for the eyes contained lead compounds. Although kohl has a long cosmetic and ritual history, modern testing has found dangerous levels of lead in some preparations — especially harmful to infants and children. This is presented as history only: it was believed to strengthen the eyes, but it is now known to be unsafe — do not use.",
      tier: 3,
      citations: [{ source: "WHO advisory on traditional kohl", locator: "PLACEHOLDER" }],
    },
  },
];

const FALLBACK: ChatResponse = {
  content:
    "I can share what traditions record about remedies, rituals, and beliefs — always with the original source and an honest note on what modern evidence says. Try asking about turmeric milk for a cough, ginger for nausea, or the meaning of a cultural custom. Remember: this is educational, never a substitute for a doctor.",
};

/**
 * Mock chat responder. The real backend will run a safety classifier, then RAG
 * over the reviewed corpus, then compose an answer with Claude. This mock keeps
 * the same contract: emergency queries short-circuit before any content, and
 * every substantive answer carries a tier and citations.
 */
export async function sendChatMessage(
  text: string,
  _history: ChatMessage[] = [],
): Promise<ChatResponse> {
  await delay(500);

  if (EMERGENCY_PATTERNS.test(text)) {
    return { content: EMERGENCY_MESSAGE, emergency: true };
  }

  const hit = CANNED_ANSWERS.find((c) => c.match.test(text));
  return hit ? hit.response : FALLBACK;
}

/** Suggested starter prompts shown in the empty chat state. */
export function getSuggestedQuestions(): string[] {
  return [
    "Is turmeric milk good for a cough?",
    "What does tying a black thread mean?",
    "Tell me about kajal and the evil eye",
    "Is traditional surma safe for babies?",
  ];
}
