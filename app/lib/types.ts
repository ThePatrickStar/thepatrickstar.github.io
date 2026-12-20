export type PubKind = "conference" | "journal" | "workshop" | "other" | "preprint";

/**
 * The research theme a paper belongs to. The themes are described on the
 * Research page, and their order here is the order used in charts and filters.
 */
export const THEMES = ["fuzzing", "ai", "agents", "other"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_LABELS: Record<Theme, string> = {
  fuzzing: "Fuzzing and program analysis",
  ai: "Testing and securing LLMs",
  agents: "Analysing AI agents",
  other: "Other",
};

/** CORE conference rank, or Q1 for journals. Shown for main-track papers only. */
export type Rank = "A*" | "A" | "B" | "C" | "Q1";

export interface Publication {
  /** Stable identifier, used to pick papers for the home and research pages. */
  key: string;
  theme: Theme;
  year: number;
  /** Short venue label, for example "USENIX Security". */
  venue: string;
  kind: PubKind;
  rank?: Rank;
  title: string;
  authors: string[];
  /** Authors who were my research students (primary or joint supervision). */
  supervised?: string[];
  /** I am first, joint-first or corresponding author. */
  lead?: boolean;
  /** Track or distinction, for example "Oral presentation". */
  note?: string;
  doi?: string;
  /** arXiv identifier, for example "2603.28345". */
  arxiv?: string;
  /** Used only when the paper has neither a DOI nor an arXiv identifier. */
  url?: string;
}

export interface NewsItem {
  /** "YYYY" or "YYYY-MM". */
  date: string;
  text: string;
  href?: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface TeachingTool {
  name: string;
  href: string;
  description: string;
}

/** A line with a year or date beside it: an award, a role, a talk. */
export interface DatedItem {
  /** Shown in the margin, for example "2025" or "2024–2026". */
  when: string;
  title: string;
  detail?: string;
  href?: string;
}

export interface Grant {
  when: string;
  funder: string;
  title: string;
  role: string;
  amount: string;
}

export interface Course {
  code: string;
  name: string;
  role: string;
  detail: string;
}
