/**
 * Finishing touches after `react-router build`, to suit GitHub Pages.
 * Runs as part of `npm run build`.
 */
import { copyFileSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { SITE_URL } from "../app/content/profile.ts";

const out = "build/client";

/** The pages people should find through search. Old addresses and the 404 page are left out. */
const pages = ["/", "/research/", "/publications/", "/teaching/", "/service/"];

// GitHub Pages serves 404.html for any address it cannot find.
copyFileSync(join(out, "404", "index.html"), join(out, "404.html"));
rmSync(join(out, "404"), { recursive: true });

// Every page is pre-rendered, so the single-page fallback is never served.
const fallback = join(out, "__spa-fallback.html");
if (existsSync(fallback)) rmSync(fallback);

const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((path) => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod></url>`),
  "</urlset>",
  "",
].join("\n");
writeFileSync(join(out, "sitemap.xml"), sitemap);

console.log(`postbuild: wrote 404.html and sitemap.xml (${pages.length} pages)`);
