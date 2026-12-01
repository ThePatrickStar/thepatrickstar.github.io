import { Link, useLocation } from "react-router";

import { identity } from "../content/profile.ts";
import { normalisePath } from "../lib/seo.ts";
import { ThemeToggle } from "./ThemeToggle.tsx";

/** The pages in the navigation. A new page needs an entry here and in app/routes.ts. */
const pages = [
  { to: "/research/", label: "Research" },
  { to: "/publications/", label: "Publications" },
  { to: "/teaching/", label: "Students & teaching" },
  { to: "/service/", label: "Service" },
];

export function SiteHeader() {
  const here = normalisePath(useLocation().pathname);

  return (
    <header className="site-header">
      <Link className="site-name" to="/" viewTransition aria-current={here === "/" ? "page" : undefined}>
        {identity.name}
      </Link>
      <nav className="site-nav" aria-label="Main">
        <ul>
          {pages.map((page) => (
            <li key={page.to}>
              <Link to={page.to} viewTransition aria-current={here === normalisePath(page.to) ? "page" : undefined}>
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeToggle />
    </header>
  );
}
