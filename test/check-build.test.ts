import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, it } from "node:test";

import { checkPage, findDenied, internalLinks, resolveLink, textOf } from "../scripts/check-build.ts";

describe("internalLinks", () => {
  it("collects links and assets that point inside the site", () => {
    const html = `<a href="/research/">R</a><img src="/photo.jpg"><link href="/assets/site.css" rel="stylesheet">`;
    assert.deepEqual(internalLinks(html), ["/research/", "/photo.jpg", "/assets/site.css"]);
  });

  it("ignores other sites, protocol-relative addresses, email and same-page anchors", () => {
    const html = `<a href="https://doi.org/10.1/x">D</a><a href="//cdn.example/x.js">C</a><a href="mailto:a@b.c">M</a><a href="#main">S</a>`;
    assert.deepEqual(internalLinks(html), []);
  });

  it("lists each address once", () => {
    assert.deepEqual(internalLinks(`<a href="/a/">1</a><a href="/a/">2</a>`), ["/a/"]);
  });
});

describe("resolveLink", () => {
  let root: string;

  before(() => {
    root = mkdtempSync(join(tmpdir(), "check-build-"));
    mkdirSync(join(root, "research"));
    writeFileSync(join(root, "index.html"), "home");
    writeFileSync(join(root, "research", "index.html"), "research");
    writeFileSync(join(root, "photo.jpg"), "jpg");
  });

  after(() => rmSync(root, { recursive: true }));

  it("finds the index page of a directory, with or without the trailing slash", () => {
    assert.equal(resolveLink(root, "/research/"), join(root, "research", "index.html"));
    assert.equal(resolveLink(root, "/research"), join(root, "research", "index.html"));
    assert.equal(resolveLink(root, "/"), join(root, "index.html"));
  });

  it("finds a plain file", () => {
    assert.equal(resolveLink(root, "/photo.jpg"), join(root, "photo.jpg"));
  });

  it("ignores a fragment or query string", () => {
    assert.equal(resolveLink(root, "/research/#funding"), join(root, "research", "index.html"));
    assert.equal(resolveLink(root, "/photo.jpg?v=2"), join(root, "photo.jpg"));
  });

  it("returns undefined when nothing would be served", () => {
    assert.equal(resolveLink(root, "/teaching/"), undefined);
    assert.equal(resolveLink(root, "/missing.png"), undefined);
  });

  it("does not look outside the site folder", () => {
    assert.equal(resolveLink(root, "/../outside.txt"), undefined);
  });
});

describe("textOf", () => {
  it("drops tags, scripts and styles and decodes common entities", () => {
    const html = `<style>p{}</style><p>Fish &amp; chips, it&#x27;s <b>good</b></p><script>var x = "<p>no</p>"</script>`;
    assert.equal(textOf(html), "Fish & chips, it's good");
  });
});

describe("checkPage", () => {
  const page = `<html><head><title>Research · Yuekang Li</title><meta name="description" content="About my research."/></head><body><h1>Research</h1><p>Fuzzing &amp; more</p></body></html>`;

  it("accepts a page with a matching title, a description and the expected text", () => {
    assert.deepEqual(checkPage(page, { title: /^Research/, contains: ["Fuzzing & more"] }), []);
  });

  it("reports a missing or unexpected title", () => {
    assert.match(checkPage(page, { title: /^Teaching/, contains: [] })[0], /title/);
    assert.match(checkPage("<html><body></body></html>", { title: /./, contains: [] })[0], /title/);
  });

  it("reports a missing description", () => {
    const bare = page.replace(/<meta[^>]*>/, "");
    const errors = checkPage(bare, { title: /^Research/, contains: [] });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /description/);
  });

  it("reports text that is not in the pre-rendered HTML", () => {
    const errors = checkPage(page, { title: /^Research/, contains: ["Funding"] });
    assert.equal(errors.length, 1);
    assert.match(errors[0], /Funding/);
  });
});

describe("findDenied", () => {
  it("returns each pattern that matches, with the text around it", () => {
    const found = findDenied("This page is Under Construction for now.", [/under construction/i, /lorem ipsum/i]);
    assert.equal(found.length, 1);
    assert.match(found[0], /under construction/i);
    assert.match(found[0], /This page is/);
  });

  it("returns nothing for clean text", () => {
    assert.deepEqual(findDenied("All good here.", [/under construction/i]), []);
  });
});
