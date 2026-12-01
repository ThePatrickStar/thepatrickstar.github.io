import { THEMES, type Publication, type Theme } from "./types.ts";

export const SELF = "Yuekang Li";

export interface PubFilter {
  /** Only papers I led or supervised. */
  led?: boolean;
  theme?: Theme;
}

/** The first author is one of my research students. */
export function isStudentLed(p: Publication): boolean {
  return p.supervised?.includes(p.authors[0]) ?? false;
}

/** I led the paper myself, or supervised the student who did. */
export function isLed(p: Publication): boolean {
  return p.lead === true || isStudentLed(p);
}

export function filterPublications(pubs: Publication[], filter: PubFilter): Publication[] {
  return pubs.filter((p) => (!filter.led || isLed(p)) && (!filter.theme || p.theme === filter.theme));
}

export function countByTheme(pubs: Publication[]): Record<Theme, number> {
  const counts = Object.fromEntries(THEMES.map((theme) => [theme, 0])) as Record<Theme, number>;
  for (const p of pubs) counts[p.theme]++;
  return counts;
}

/** Groups papers by theme, in the order of THEMES. Papers keep their input order within a theme. */
export function sortByTheme(pubs: Publication[]): Publication[] {
  return THEMES.flatMap((theme) => pubs.filter((p) => p.theme === theme));
}

/** Newest year first. Papers keep their input order within a year. */
export function groupByYear(pubs: Publication[]): { year: number; items: Publication[] }[] {
  const byYear = new Map<number, Publication[]>();
  for (const p of pubs) {
    const items = byYear.get(p.year);
    if (items) items.push(p);
    else byYear.set(p.year, [p]);
  }
  return [...byYear.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, items]) => ({ year, items }));
}

export function authorRoles(p: Publication): { name: string; self: boolean; supervised: boolean }[] {
  return p.authors.map((name) => ({
    name,
    self: name === SELF,
    supervised: p.supervised?.includes(name) ?? false,
  }));
}

/** Where the paper's title should link: DOI first, then arXiv, then a plain URL. */
export function pubHref(p: Publication): string | undefined {
  if (p.doi) return `https://doi.org/${p.doi}`;
  if (p.arxiv) return `https://arxiv.org/abs/${p.arxiv}`;
  return p.url;
}

export function peerReviewed(pubs: Publication[]): Publication[] {
  return pubs.filter((p) => p.kind !== "preprint");
}
