/**
 * Runs the validators over the site's real content, so a mistake in a data
 * file fails `npm test` and stops the deploy.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { news } from "../app/content/news.ts";
import { publications, representativeKeys, selectedKeys } from "../app/content/publications.ts";
import { groupByYear, peerReviewed } from "../app/lib/pubs.ts";
import { validateKeys, validateNews, validatePublications } from "../app/lib/validate.ts";

describe("publications.json", () => {
  it("has no validation errors", () => {
    assert.deepEqual(validatePublications(publications), []);
  });

  it("is ordered newest year first", () => {
    const years = publications.filter((p) => p.kind !== "preprint").map((p) => p.year);
    assert.deepEqual(years, [...years].sort((a, b) => b - a));
  });

  it("covers every year since the first paper", () => {
    const years = groupByYear(peerReviewed(publications)).map((g) => g.year);
    const newest = years[0];
    const oldest = years.at(-1)!;
    assert.equal(years.length, newest - oldest + 1);
  });

  it("gives every paper somewhere to link to, or says why not", () => {
    const unlinked = publications.filter((p) => !p.doi && !p.arxiv && !p.url).map((p) => p.key);
    assert.deepEqual(unlinked, []);
  });
});

describe("home page selection", () => {
  it("refers only to papers that exist", () => {
    assert.deepEqual(validateKeys(selectedKeys, publications, "selectedKeys"), []);
  });
});

describe("research page selection", () => {
  it("refers only to papers that exist", () => {
    for (const [theme, keys] of Object.entries(representativeKeys)) {
      assert.deepEqual(validateKeys(keys, publications, `representativeKeys.${theme}`), []);
    }
  });

  it("lists each paper under the theme it is tagged with", () => {
    for (const [theme, keys] of Object.entries(representativeKeys)) {
      const mismatched = publications.filter((p) => keys.includes(p.key) && p.theme !== theme).map((p) => p.key);
      assert.deepEqual(mismatched, [], `papers under "${theme}" on the research page with a different theme`);
    }
  });
});

describe("news", () => {
  it("has no validation errors", () => {
    assert.deepEqual(validateNews(news), []);
  });

  it("links only to papers that exist", () => {
    const keys = news.flatMap((item) => (item.href?.startsWith("/publications/#") ? [item.href.split("#")[1]] : []));
    assert.deepEqual(validateKeys(keys, publications, "news"), []);
  });
});
