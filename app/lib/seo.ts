import { SITE_URL, identity, links } from "../content/profile.ts";

interface PageMeta {
  /** Page name, or omit it for the home page. */
  title?: string;
  description: string;
  /** Path with a trailing slash, for example "/research/". */
  path: string;
}

/** The <title>, description and link-preview tags for a page. Use it in a route's `meta` export. */
export function pageMeta({ title, description, path }: PageMeta) {
  const fullTitle = title
    ? `${title} · ${identity.name}`
    : `${identity.name} · ${identity.role}, ${identity.university}`;
  const url = SITE_URL + path;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: identity.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: `${SITE_URL}/yuekang-li.jpg` },
    { name: "twitter:card", content: "summary" },
  ];
}

/** schema.org description of me, so search engines show the right name, role and profiles. */
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  alternateName: identity.nameZh,
  jobTitle: identity.role,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/yuekang-li.jpg`,
  email: `mailto:${identity.email}`,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "UNSW Sydney",
    url: "https://www.unsw.edu.au/",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Nanyang Technological University",
  },
  sameAs: links.map((link) => link.href),
};

/** A path without its trailing slash, so "/research" and "/research/" compare equal. */
export function normalisePath(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** "2026-12" becomes "December 2026", and "2026" stays "2026". */
export function formatMonth(date: string): string {
  const [year, month] = date.split("-");
  if (!month) return year;
  const names = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${names[Number(month) - 1]} ${year}`;
}

/** "2026-12" becomes "Dec 2026", for the margin column. */
export function formatMonthShort(date: string): string {
  const [year, month] = date.split("-");
  if (!month) return year;
  return `${formatMonth(date).slice(0, 3)} ${year}`;
}
