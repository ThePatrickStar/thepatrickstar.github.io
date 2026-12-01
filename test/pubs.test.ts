import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  authorRoles,
  countByTheme,
  filterPublications,
  groupByYear,
  isLed,
  isStudentLed,
  peerReviewed,
  pubHref,
  sortByTheme,
} from "../app/lib/pubs.ts";
import type { Publication } from "../app/lib/types.ts";

const studentLed: Publication = {
  key: "student2026",
  theme: "ai",
  year: 2026,
  venue: "AAAI",
  kind: "conference",
  title: "A paper led by a student",
  authors: ["Sam Student", "Other Person", "Yuekang Li"],
  supervised: ["Sam Student"],
  doi: "10.1000/student",
};

const ownLead: Publication = {
  key: "own2024",
  theme: "ai",
  year: 2024,
  venue: "OOPSLA",
  kind: "conference",
  title: "A paper I led",
  authors: ["First Author", "Yuekang Li"],
  lead: true,
  doi: "10.1000/own",
  arxiv: "2401.00001",
};

const middleAuthor: Publication = {
  key: "middle2024",
  theme: "fuzzing",
  year: 2024,
  venue: "CCS",
  kind: "conference",
  title: "A paper I contributed to",
  authors: ["First Author", "Yuekang Li", "Sam Student", "Last Author"],
  supervised: ["Sam Student"],
  url: "https://example.org/paper",
};

const preprint: Publication = {
  key: "pre2024",
  theme: "agents",
  year: 2024,
  venue: "arXiv",
  kind: "preprint",
  title: "A preprint",
  authors: ["Yuekang Li"],
  arxiv: "2402.00002",
};

const all = [studentLed, ownLead, middleAuthor, preprint];

describe("isStudentLed", () => {
  it("is true when the first author is a supervised student", () => {
    assert.equal(isStudentLed(studentLed), true);
  });

  it("is false when a supervised student is not the first author", () => {
    assert.equal(isStudentLed(middleAuthor), false);
  });

  it("is false when no student is marked", () => {
    assert.equal(isStudentLed(ownLead), false);
  });
});

describe("isLed", () => {
  it("covers papers marked as led and papers led by a student", () => {
    assert.equal(isLed(ownLead), true);
    assert.equal(isLed(studentLed), true);
  });

  it("excludes papers with neither marker", () => {
    assert.equal(isLed(middleAuthor), false);
    assert.equal(isLed(preprint), false);
  });
});

describe("filterPublications", () => {
  it("returns every paper when no filter is set, in the same order", () => {
    assert.deepEqual(filterPublications(all, {}), all);
  });

  it("keeps only led papers when asked", () => {
    assert.deepEqual(
      filterPublications(all, { led: true }).map((p) => p.key),
      ["student2026", "own2024"],
    );
  });

  it("keeps only one theme when asked", () => {
    assert.deepEqual(
      filterPublications(all, { theme: "ai" }).map((p) => p.key),
      ["student2026", "own2024"],
    );
    assert.deepEqual(
      filterPublications(all, { theme: "fuzzing" }).map((p) => p.key),
      ["middle2024"],
    );
  });

  it("combines both filters", () => {
    assert.deepEqual(filterPublications(all, { led: true, theme: "fuzzing" }), []);
  });
});

describe("countByTheme", () => {
  it("counts papers per theme and reports zero for unused themes", () => {
    assert.deepEqual(countByTheme(all), { fuzzing: 1, ai: 2, agents: 1, other: 0 });
  });
});

describe("sortByTheme", () => {
  it("orders papers by theme and keeps input order within a theme", () => {
    assert.deepEqual(
      sortByTheme([preprint, studentLed, middleAuthor, ownLead]).map((p) => p.key),
      ["middle2024", "student2026", "own2024", "pre2024"],
    );
  });
});

describe("groupByYear", () => {
  it("lists the newest year first and keeps input order within a year", () => {
    const groups = groupByYear([ownLead, studentLed, middleAuthor]);
    assert.deepEqual(
      groups.map((g) => g.year),
      [2026, 2024],
    );
    assert.deepEqual(
      groups[1].items.map((p) => p.key),
      ["own2024", "middle2024"],
    );
  });

  it("returns no groups for an empty list", () => {
    assert.deepEqual(groupByYear([]), []);
  });
});

describe("authorRoles", () => {
  it("flags the site owner and supervised students", () => {
    assert.deepEqual(authorRoles(middleAuthor), [
      { name: "First Author", self: false, supervised: false },
      { name: "Yuekang Li", self: true, supervised: false },
      { name: "Sam Student", self: false, supervised: true },
      { name: "Last Author", self: false, supervised: false },
    ]);
  });
});

describe("pubHref", () => {
  it("prefers the DOI", () => {
    assert.equal(pubHref(ownLead), "https://doi.org/10.1000/own");
  });

  it("falls back to arXiv when there is no DOI", () => {
    assert.equal(pubHref(preprint), "https://arxiv.org/abs/2402.00002");
  });

  it("falls back to the plain URL", () => {
    assert.equal(pubHref(middleAuthor), "https://example.org/paper");
  });

  it("is undefined when the paper has no link", () => {
    assert.equal(pubHref({ ...middleAuthor, url: undefined }), undefined);
  });
});

describe("peerReviewed", () => {
  it("drops preprints", () => {
    assert.deepEqual(
      peerReviewed(all).map((p) => p.key),
      ["student2026", "own2024", "middle2024"],
    );
  });
});
