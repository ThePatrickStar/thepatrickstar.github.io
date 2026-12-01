import { identity, links } from "../content/profile.ts";
import { formatMonth } from "../lib/seo.ts";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        {identity.name}. Last updated {formatMonth(__BUILD_MONTH__)}.
      </p>
      <ul>
        <li>
          <a href={`mailto:${identity.email}`}>Email</a>
        </li>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
