/**
 * Checks on the site's content. Each function returns a list of problems,
 * empty when the content is sound. `npm test` runs them over the real content,
 * and the deploy workflow runs the tests first, so a bad edit is caught before
 * it reaches the live site.
 */
import { SELF } from "./pubs.ts";
import { THEMES, type NewsItem, type Publication } from "./types.ts";

const KINDS = ["conference", "journal", "workshop", "other", "preprint"];
const RANKS = ["A*", "A", "B", "C", "Q1"];
const RANKED_KINDS = ["conference", "journal"];
const FIRST_YEAR = 2015;

export function validatePublications(pubs: Publication[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  const latestYear = new Date().getFullYear() + 1;

  for (const p of pubs) {
    if (!p.key?.trim()) {
      errors.push(`a paper has no key: "${p.title}"`);
      continue;
    }
    const report = (problem: string) => errors.push(`${p.key}: ${problem}`);

    if (seen.has(p.key)) report("duplicate key");
    seen.add(p.key);

    if (!p.title?.trim()) report("title is empty");
    if (!p.venue?.trim()) report("venue is empty");

    if (!Number.isInteger(p.year) || p.year < FIRST_YEAR || p.year > latestYear) {
      report(`year ${p.year} is outside ${FIRST_YEAR}–${latestYear}`);
    }

    if (!KINDS.includes(p.kind)) report(`unknown kind "${p.kind}"`);
    if (!THEMES.includes(p.theme)) report(`unknown theme "${p.theme}"`);

    if (p.rank !== undefined) {
      if (!RANKS.includes(p.rank)) report(`unknown rank "${p.rank}"`);
      else if (!RANKED_KINDS.includes(p.kind)) report(`a ${p.kind} paper should not carry a rank`);
    }

    const authors = p.authors ?? [];
    if (authors.length === 0) report("authors is empty");
    if (!authors.includes(SELF)) report(`${SELF} is not among the authors`);
    for (const name of p.supervised ?? []) {
      if (!authors.includes(name)) report(`supervised student "${name}" is not among the authors`);
    }

    if (p.kind === "preprint" && !p.arxiv) report("a preprint needs an arXiv identifier");
    if (p.doi?.startsWith("10.5555/")) {
      // ACM gives this prefix to papers without a registered DOI, and doi.org cannot resolve it.
      report(`"${p.doi}" is an ACM identifier, not a DOI. Put https://dl.acm.org/doi/${p.doi} in "url" instead`);
    } else if (p.doi !== undefined && !/^10\.\d{4,9}\/\S+$/.test(p.doi)) {
      report(`doi "${p.doi}" should look like 10.1145/1234567, without a URL prefix`);
    }
  }
  return errors;
}

/** Checks a hand-picked list of publication keys, such as the home page's selection. */
export function validateKeys(keys: string[], pubs: Publication[], where: string): string[] {
  const known = new Set(pubs.map((p) => p.key));
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const key of keys) {
    if (!known.has(key)) errors.push(`${where}: unknown publication key "${key}"`);
    if (seen.has(key)) errors.push(`${where}: "${key}" is listed twice`);
    seen.add(key);
  }
  return errors;
}

/** Year and month of a news date. A date with no month sorts with the whole year. */
function dateParts(date: string): { year: number; month: number | undefined } {
  const [year, month] = date.split("-").map(Number);
  return { year, month };
}

function isOlderThan(a: string, b: string): boolean {
  const x = dateParts(a);
  const y = dateParts(b);
  if (x.year !== y.year) return x.year < y.year;
  if (x.month === undefined || y.month === undefined) return false;
  return x.month < y.month;
}

export function validateNews(items: NewsItem[]): string[] {
  const errors: string[] = [];
  let previous: string | undefined;

  for (const item of items) {
    if (!/^\d{4}(-(0[1-9]|1[0-2]))?$/.test(item.date)) {
      errors.push(`news date "${item.date}" should be YYYY or YYYY-MM`);
      continue;
    }
    if (!item.text?.trim()) errors.push(`news item ${item.date}: text is empty`);
    if (item.href !== undefined && !/^(\/|https:\/\/)/.test(item.href)) {
      errors.push(`news item ${item.date}: link "${item.href}" should start with / or https://`);
    }
    if (previous !== undefined && isOlderThan(previous, item.date)) {
      errors.push(`news should be listed newest first: ${previous} comes before ${item.date}`);
    }
    previous = item.date;
  }
  return errors;
}
