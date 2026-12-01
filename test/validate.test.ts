import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { NewsItem, Publication } from "../app/lib/types.ts";
import { validateKeys, validateNews, validatePublications } from "../app/lib/validate.ts";

function paper(overrides: Partial<Publication> = {}): Publication {
  return {
    key: "li2024example",
    theme: "fuzzing",
    year: 2024,
    venue: "ICSE",
    kind: "conference",
    rank: "A*",
    title: "An example paper",
    authors: ["Sam Student", "Yuekang Li"],
    supervised: ["Sam Student"],
    doi: "10.1000/example",
    ...overrides,
  };
}

/** Asserts exactly one problem was reported and that it mentions every fragment. */
function assertOneError(errors: string[], ...fragments: string[]) {
  assert.equal(errors.length, 1, `expected one error, got: ${JSON.stringify(errors)}`);
  for (const fragment of fragments) {
    assert.ok(errors[0].includes(fragment), `"${errors[0]}" should mention "${fragment}"`);
  }
}

describe("validatePublications", () => {
  it("accepts a well-formed paper", () => {
    assert.deepEqual(validatePublications([paper()]), []);
  });

  it("accepts a preprint with an arXiv identifier", () => {
    const preprint = paper({ kind: "preprint", venue: "arXiv", rank: undefined, doi: undefined, arxiv: "2603.28345" });
    assert.deepEqual(validatePublications([preprint]), []);
  });

  it("reports a missing key", () => {
    assertOneError(validatePublications([paper({ key: "" })]), "key", "An example paper");
  });

  it("reports a missing title", () => {
    assertOneError(validatePublications([paper({ title: " " })]), "li2024example", "title");
  });

  it("reports a missing venue", () => {
    assertOneError(validatePublications([paper({ venue: "" })]), "li2024example", "venue");
  });

  it("reports an empty author list", () => {
    const errors = validatePublications([paper({ authors: [], supervised: undefined })]);
    assert.ok(errors.some((e) => e.includes("li2024example") && e.includes("authors")));
  });

  it("reports a duplicate key", () => {
    assertOneError(validatePublications([paper(), paper({ title: "Another paper" })]), "li2024example", "duplicate");
  });

  it("reports an implausible year", () => {
    assertOneError(validatePublications([paper({ year: 1024 })]), "li2024example", "year");
    assertOneError(validatePublications([paper({ year: 2999 })]), "li2024example", "year");
  });

  it("reports an unknown kind", () => {
    const bad = paper({ kind: "poster" as Publication["kind"], rank: undefined });
    assertOneError(validatePublications([bad]), "li2024example", "kind");
  });

  it("reports an unknown theme", () => {
    const bad = paper({ theme: "testing" as Publication["theme"] });
    assertOneError(validatePublications([bad]), "li2024example", "theme");
  });

  it("reports an unknown rank", () => {
    const bad = paper({ rank: "A+" as Publication["rank"] });
    assertOneError(validatePublications([bad]), "li2024example", "rank");
  });

  it("reports a paper that does not list me as an author", () => {
    const bad = paper({ authors: ["Sam Student", "Someone Else"] });
    assertOneError(validatePublications([bad]), "li2024example", "Yuekang Li");
  });

  it("reports a supervised name that is not an author", () => {
    const bad = paper({ supervised: ["Sam Studnet"] });
    assertOneError(validatePublications([bad]), "li2024example", "Sam Studnet");
  });

  it("reports a preprint without an arXiv identifier", () => {
    const bad = paper({ kind: "preprint", venue: "arXiv", rank: undefined, doi: undefined });
    assertOneError(validatePublications([bad]), "li2024example", "arXiv");
  });

  it("reports a rank on a workshop paper", () => {
    assertOneError(validatePublications([paper({ kind: "workshop" })]), "li2024example", "rank");
  });

  it("reports an ACM identifier that is not a registered DOI", () => {
    const bad = paper({ doi: "10.5555/3709347.3743948" });
    assertOneError(validatePublications([bad]), "li2024example", "10.5555", "url");
  });

  it("reports a malformed DOI", () => {
    const bad = paper({ doi: "https://doi.org/10.1000/example" });
    assertOneError(validatePublications([bad]), "li2024example", "doi");
  });
});

describe("validateKeys", () => {
  it("accepts keys that exist", () => {
    assert.deepEqual(validateKeys(["li2024example"], [paper()], "home page"), []);
  });

  it("reports an unknown key and where it was used", () => {
    assertOneError(validateKeys(["li2024example", "nope2020"], [paper()], "home page"), "nope2020", "home page");
  });

  it("reports a key listed twice", () => {
    assertOneError(validateKeys(["li2024example", "li2024example"], [paper()], "home page"), "li2024example", "twice");
  });
});

describe("validateNews", () => {
  const item = (overrides: Partial<NewsItem> = {}): NewsItem => ({ date: "2026-07", text: "Something happened.", ...overrides });

  it("accepts year and year-month dates", () => {
    assert.deepEqual(validateNews([item(), item({ date: "2025" })]), []);
  });

  it("reports a malformed date", () => {
    assertOneError(validateNews([item({ date: "July 2026" })]), "July 2026");
    assertOneError(validateNews([item({ date: "2026-13" })]), "2026-13");
  });

  it("reports empty text", () => {
    assertOneError(validateNews([item({ text: "" })]), "2026-07", "text");
  });

  it("reports items that are not newest first", () => {
    assertOneError(validateNews([item({ date: "2025-01" }), item({ date: "2026-07" })]), "newest first");
  });

  it("reports a link that is neither absolute nor site-relative", () => {
    assertOneError(validateNews([item({ href: "research" })]), "research", "link");
  });
});
