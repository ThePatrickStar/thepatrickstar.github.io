/**
 * Converts publication entries from my LaTeX CV into the JSON used by this site.
 *
 *   node scripts/import-cv.ts path/to/pub-2026.tex [more.tex ...] > new-entries.json
 *
 * Each entry in the CV looks like
 *
 *   \cvitem{VENUE YEAR}{Author\textcolor{red}{*}, \underline{\textbf{Yuekang Li}}.
 *     \textit{Title.} [CORE-A*], Proceedings ..., Mon. YYYY, doi: 10.x/y}
 *
 * A red asterisk marks a student I supervise, and bold marks papers where I am
 * first, joint-first or corresponding author. The output is a starting point:
 * check it, give each entry a "theme", then merge it into
 * app/content/publications.json by hand. `npm test` rejects an entry without a theme.
 */
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

import type { PubKind, Publication, Rank } from "../app/lib/types.ts";

/** The CV does not record a paper's research theme, so that field is added by hand. */
export type ImportedPublication = Omit<Publication, "theme">;

/** Short venue labels for the names the CV uses. Anything else is kept as written. */
const VENUE_NAMES: Record<string, string> = {
  "USENIX SECURITY": "USENIX Security",
  SP: "IEEE S&P",
  SPW: "IEEE S&P Workshops",
  PETS: "PoPETs",
};

const JOURNALS = new Set(["TOSEM", "TSE", "TDSC", "CSUR"]);

const TITLE_STOPWORDS = new Set(["a", "an", "the"]);

/** Plain text from a LaTeX fragment that has no commands left in it. */
export function texToText(s: string): string {
  return s
    .replace(/\$\s*<\s*\$/g, "<")
    .replace(/\$\s*>\s*\$/g, ">")
    .replace(/``/g, "“")
    .replace(/''/g, "”")
    .replace(/\\([&_%#$])/g, "$1")
    .replace(/~/g, " ")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Reads the brace group that opens at `open` and returns its content and end position. */
function readGroup(s: string, open: number): { content: string; end: number } {
  if (s[open] !== "{") throw new Error(`expected "{" at position ${open}`);
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === "\\") {
      i++; // an escaped character never opens or closes a group
    } else if (s[i] === "{") {
      depth++;
    } else if (s[i] === "}") {
      depth--;
      if (depth === 0) return { content: s.slice(open + 1, i), end: i + 1 };
    }
  }
  throw new Error("unbalanced braces");
}

export function splitCvItems(tex: string): { label: string; body: string }[] {
  const source = tex
    .split("\n")
    .filter((line) => !line.trimStart().startsWith("%"))
    .join("\n");

  const items: { label: string; body: string }[] = [];
  const marker = "\\cvitem";
  let at = source.indexOf(marker);
  while (at !== -1) {
    const label = readGroup(source, source.indexOf("{", at));
    const body = readGroup(source, source.indexOf("{", label.end));
    items.push({ label: label.content.trim(), body: body.content.trim() });
    at = source.indexOf(marker, body.end);
  }
  return items;
}

function splitAuthors(tex: string): { name: string; supervised: boolean }[] {
  return tex
    .split(/\s*,\s*(?:and\s+)?|\s+and\s+/)
    .map((part) => ({
      supervised: /\\textcolor\{red\}\{\*\}/.test(part),
      name: texToText(
        part
          .replace(/\\textcolor\{red\}\{\*\}/g, "")
          .replace(/\\(?:underline|textbf)\b/g, ""),
      ).replace(/\.$/, ""),
    }))
    .filter((a) => a.name !== "");
}

export function parseCvItem(label: string, body: string): ImportedPublication {
  const labelMatch = /^(.+?)\s+(\d{4})$/.exec(label);
  if (!labelMatch) throw new Error(`no year in label "${label}"`);
  const venueRaw = labelMatch[1].trim();
  const year = Number(labelMatch[2]);

  const titleAt = body.indexOf("\\textit{");
  if (titleAt === -1) throw new Error(`no title in "${label}"`);
  const titleGroup = readGroup(body, titleAt + "\\textit".length);
  const title = texToText(titleGroup.content).replace(/\.$/, "");

  const before = body.slice(0, titleAt);
  const after = body.slice(titleGroup.end);

  const rankMatch = /\[(?:CORE-(A\*|A|B|C)(?:\/(Workshop|Companion))?|(Q1))\]/.exec(before + after);
  const track = rankMatch?.[2];
  const isJournal = JOURNALS.has(venueRaw) || rankMatch?.[3] === "Q1";

  let kind: PubKind = "conference";
  if (track === "Workshop") kind = "workshop";
  else if (track === "Companion") kind = "other";
  else if (isJournal) kind = "journal";

  const rank: Rank | undefined = track ? undefined : ((rankMatch?.[1] ?? rankMatch?.[3]) as Rank | undefined);

  const authorTex = before.replace(/\[[^\]]*\]/g, "").replace(/[\s.,]+$/, "");
  const authors = splitAuthors(authorTex);
  const supervised = authors.filter((a) => a.supervised).map((a) => a.name);

  const doiMatch = /doi:\s*([^\s,]+)/.exec(after);
  const doi = doiMatch ? texToText(doiMatch[1]).replace(/\.$/, "") : undefined;

  const noteMatch = /\\textbf\{\[(.+?)\]\}/.exec(after);
  const note = noteMatch ? texToText(noteMatch[1]) : track === "Companion" ? "Companion proceedings" : undefined;

  let venue = VENUE_NAMES[venueRaw] ?? venueRaw;
  if (venueRaw === "FSE" && year <= 2023) venue = "ESEC/FSE";

  const pub: ImportedPublication = {
    key: "",
    year,
    venue,
    kind,
    title,
    authors: authors.map((a) => a.name),
  };
  if (rank) pub.rank = rank;
  if (supervised.length > 0) pub.supervised = supervised;
  if (/\\textbf\b/.test(before)) pub.lead = true;
  if (note) pub.note = note;
  if (doi) pub.doi = doi;
  return pub;
}

/** A readable, unique key such as "li2024drowzee". Adds the key to `taken`. */
export function makeKey(p: Pick<Publication, "authors" | "year" | "title">, taken: Set<string>): string {
  const letters = (s: string) =>
    s
      .normalize("NFKD")
      .toLowerCase()
      .replace(/[^a-z]/g, "");
  const surname = letters(p.authors[0]?.split(" ").at(-1) ?? "anon");
  const word =
    p.title
      .split(/[\s:–-]+/)
      .map(letters)
      .find((w) => w !== "" && !TITLE_STOPWORDS.has(w)) ?? "paper";

  const base = `${surname}${p.year}${word}`;
  let key = base;
  for (let n = 1; taken.has(key); n++) key = base + String.fromCharCode("a".charCodeAt(0) + n);
  taken.add(key);
  return key;
}

function main(paths: string[]): void {
  if (paths.length === 0) {
    console.error("usage: node scripts/import-cv.ts <file.tex> [more.tex ...]");
    process.exit(1);
  }
  const taken = new Set<string>();
  const pubs: ImportedPublication[] = [];
  for (const path of paths) {
    for (const item of splitCvItems(readFileSync(path, "utf8"))) {
      // The CV's publication section also holds free-text items such as "[NOTE]".
      if (!/\d{4}$/.test(item.label)) continue;
      const pub = parseCvItem(item.label, item.body);
      pub.key = makeKey(pub, taken);
      pubs.push(pub);
    }
  }
  console.log(JSON.stringify(pubs, null, 2));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main(process.argv.slice(2));
}
