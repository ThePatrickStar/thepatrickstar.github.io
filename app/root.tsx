import { useEffect, type ReactNode } from "react";
import { Link, Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse } from "react-router";

// Latin subsets only. Other scripts, such as the Chinese form of my name, use system fonts.
import serifFont from "@fontsource/libertinus-serif/files/libertinus-serif-latin-400-normal.woff2?url";
import "@fontsource/libertinus-serif/latin-400.css";
import "@fontsource/libertinus-serif/latin-400-italic.css";
import "@fontsource/libertinus-serif/latin-600.css";
import "@fontsource/libertinus-serif/latin-ext-400.css";
import "@fontsource/libertinus-sans/latin-400.css";
import "@fontsource/libertinus-sans/latin-700.css";
import "@fontsource-variable/inconsolata/wght.css";

import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/motion.css";
import "./styles/print.css";

import { SiteFooter } from "./components/SiteFooter.tsx";
import { SiteHeader } from "./components/SiteHeader.tsx";
import { THEME_KEY } from "./components/ThemeToggle.tsx";

/** Applies a remembered dark scheme before the page paints, so it never flashes light first. */
const restoreTheme = `try{if(localStorage.getItem(${JSON.stringify(THEME_KEY)})==="dark")document.documentElement.dataset.theme="dark"}catch{}`;

export function links() {
  return [
    { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    // Fetch the body typeface with the page, so prose does not start in a fallback.
    { rel: "preload", href: serifFont, as: "font", type: "font/woff2", crossOrigin: "anonymous" as const },
  ];
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <Meta />
        <Links />
        {/* Controls that need JavaScript are hidden when it is off. */}
        <noscript>
          <style>{".js-only { display: none !important; }"}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  // A note for readers who open the developer console, as people in my field tend to.
  useEffect(() => {
    console.info(
      "%cLooking for bugs?%c\nIf you find a defect in this site, I would like to hear about it: yuekang.li@unsw.edu.au",
      "font: 600 15px Georgia, serif",
      "font: 13px Georgia, serif",
    );
  }, []);

  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main id="main" className="page cols">
      <div className="page-head">
        <h1>{missing ? "Page not found" : "This page failed to load"}</h1>
        <p>
          {missing ? "There is no page at this address." : "Reloading the page usually fixes it."}{" "}
          <Link to="/">Go to the home page</Link>.
        </p>
      </div>
    </main>
  );
}
