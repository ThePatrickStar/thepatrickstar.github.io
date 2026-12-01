/**
 * Checks the built site before it is published.
 *
 *   npm run build && npm run check
 *   npm run check -- --deny-file path/to/patterns.txt
 *
 * It confirms that every page was pre-rendered with its content in the HTML,
 * that every internal link leads somewhere, and that no placeholder text is
 * left. A deny file adds your own patterns, one regular expression per line,
 * for text that must never appear on the site.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, normalize, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { publications } from "../app/content/publications.ts";

/** Addresses in href and src attributes that point inside this site. */
export function internalLinks(html: string): string[] {
  const found = new Set<string>();
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const address = match[1];
    if (address.startsWith("/") && !address.startsWith("//")) found.add(address);
  }
  return [...found];
}

/** The file a static host would serve for an address, or undefined if there is none. */
export function resolveLink(root: string, href: string): string | undefined {
  const base = resolve(root);
  const path = join(base, normalize(decodeURIComponent(href.split(/[?#]/)[0])));
  if (path !== base && !path.startsWith(base + "/")) return undefined;
  if (existsSync(path) && statSync(path).isFile()) return path;
  const index = join(path, "index.html");
  return existsSync(index) ? index : undefined;
}

/** The text a reader sees: no tags, scripts or styles. */
export function textOf(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+([,.;:])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export interface PageExpectation {
  title: RegExp;
  /** Text that must be in the pre-rendered HTML, so the page reads without JavaScript. */
  contains: string[];
}

export function checkPage(html: string, expect: PageExpectation): string[] {
  const errors: string[] = [];
  const title = /<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1];
  if (title === undefined) errors.push("has no <title>");
  else if (!expect.title.test(title)) errors.push(`title "${title}" does not match ${expect.title}`);

  if (!/<meta\s+name="description"\s+content="[^"]+"/.test(html)) errors.push("has no meta description");

  const text = textOf(html);
  for (const wanted of expect.contains) {
    if (!text.includes(wanted)) errors.push(`pre-rendered HTML does not contain "${wanted}"`);
  }
  return errors;
}

/** Patterns that match the text, each with a little of the text around the match. */
export function findDenied(text: string, patterns: RegExp[]): string[] {
  const found: string[] = [];
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (!match) continue;
    const from = Math.max(0, match.index - 40);
    const excerpt = text.slice(from, match.index + match[0].length + 40).replace(/\s+/g, " ");
    found.push(`${pattern} matched: …${excerpt}…`);
  }
  return found;
}

/** Leftovers that should never ship. */
const PLACEHOLDERS = [/under construction/i, /lorem ipsum/i, /docusaurus/i, /\bTODO\b/, /\bTBD\b/];

const PAGES: Record<string, PageExpectation> = {
  "/": { title: /^Yuekang Li/, contains: ["Senior Lecturer", "Selected publications", "Positions"] },
  "/research/": { title: /^Research/, contains: ["Fuzzing and program analysis", "Analysing AI agents", "Funding"] },
  "/publications/": { title: /^Publications/, contains: ["Ranks follow CORE", "2017"] },
  "/teaching/": { title: /^Students/, contains: ["COMP3142", "Research students"] },
  "/service/": { title: /^Service/, contains: ["Awards and recognition", "Programme committees"] },
};

function filesUnder(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  });
}

function readDenyFile(path: string): RegExp[] {
  return readFileSync(path, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "" && !line.startsWith("#"))
    .map((line) => new RegExp(line, "i"));
}

function main(args: string[]): void {
  const root = "build/client";
  if (!existsSync(root)) {
    console.error("build/client does not exist yet. Run `npm run build` first.");
    process.exit(1);
  }

  const denyAt = args.indexOf("--deny-file");
  const patterns = [...PLACEHOLDERS, ...(denyAt === -1 ? [] : readDenyFile(args[denyAt + 1]))];
  const problems: string[] = [];

  for (const [path, expect] of Object.entries(PAGES)) {
    const file = resolveLink(root, path);
    if (!file) {
      problems.push(`${path}: was not pre-rendered`);
      continue;
    }
    for (const error of checkPage(readFileSync(file, "utf8"), expect)) problems.push(`${path}: ${error}`);
  }

  const listPage = resolveLink(root, "/publications/");
  if (listPage) {
    const listed = new Set([...readFileSync(listPage, "utf8").matchAll(/data-pub="([^"]+)"/g)].map((m) => m[1]));
    for (const pub of publications) {
      if (!listed.has(pub.key)) problems.push(`/publications/: "${pub.key}" is in the data but not on the page`);
    }
  }

  const files = filesUnder(root);
  for (const file of files) {
    const name = relative(root, file);
    if (file.endsWith(".html")) {
      const html = readFileSync(file, "utf8");
      for (const href of internalLinks(html)) {
        if (!resolveLink(root, href)) problems.push(`${name}: link to ${href} leads nowhere`);
      }
      for (const hit of findDenied(textOf(html), patterns)) problems.push(`${name}: ${hit}`);
    } else if (/\.(js|json|xml|txt|svg)$/.test(file)) {
      // Page content is also bundled into scripts, so the deny patterns apply there too.
      for (const hit of findDenied(readFileSync(file, "utf8"), patterns.slice(PLACEHOLDERS.length))) {
        problems.push(`${name}: ${hit}`);
      }
    }
  }

  if (problems.length > 0) {
    console.error(`check: ${problems.length} problem(s)\n` + problems.map((p) => `  - ${p}`).join("\n"));
    process.exit(1);
  }
  const pageCount = files.filter((f) => f.endsWith(".html")).length;
  console.log(`check: ${pageCount} HTML files, ${publications.length} publications, all links resolve, nothing denied`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main(process.argv.slice(2));
}
