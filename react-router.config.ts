import type { Config } from "@react-router/dev/config";

// The site is hosted on GitHub Pages, which serves static files only.
// Every page below is rendered to HTML at build time and hydrates in the browser.
export default {
  ssr: false,
  prerender: [
    "/",
    "/research",
    "/publications",
    "/teaching",
    "/service",
    // Addresses used by earlier versions of the site.
    "/paper",
    "/project",
    "/blog",
    // Copied to 404.html after the build.
    "/404",
  ],
} satisfies Config;
