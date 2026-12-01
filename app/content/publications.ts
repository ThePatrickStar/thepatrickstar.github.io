import type { Publication, Theme } from "../lib/types.ts";
import data from "./publications.json" with { type: "json" };

/**
 * Every paper, newest first. To add one, add an object to publications.json.
 * The fields are described in app/lib/types.ts, and `npm test` checks the file.
 */
export const publications = data as Publication[];

/** Papers shown on the home page, in this order: my current direction first, then the work it builds on. */
export const selectedKeys = [
  // AI agents
  "liu2026maliciousskills",
  "li2026saf",
  // LLMs
  "xu2026smartypants",
  "li2024drowzee",
  "deng2024pentestgpt",
  "deng2024masterkey",
  "liu2024rce",
  // Fuzzing and program analysis
  "kan2026mutato",
  "chen2018hawkeye",
  "li2017steelix",
];

/** Papers listed under each theme on the Research page. */
export const representativeKeys: Record<Exclude<Theme, "other">, string[]> = {
  fuzzing: ["kan2026mutato", "kan2026specguru", "du2022windranger", "li2019cerebro", "chen2018hawkeye", "li2017steelix"],
  ai: ["xu2026smartypants", "li2024drowzee", "deng2024pentestgpt", "deng2024masterkey", "liu2024rce", "liu2023prompt"],
  agents: ["li2026saf", "liu2026maliciousskills", "chen2026credentials", "xu2026reachability", "xu2026complexity"],
};

export function publicationsByKey(keys: string[]): Publication[] {
  return keys.map((key) => {
    const found = publications.find((p) => p.key === key);
    if (!found) throw new Error(`No publication with key "${key}"`);
    return found;
  });
}
