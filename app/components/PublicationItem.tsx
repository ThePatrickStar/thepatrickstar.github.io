import { Fragment } from "react";

import { authorRoles, pubHref } from "../lib/pubs.ts";
import { THEME_LABELS, type Publication, type Rank } from "../lib/types.ts";

const RANK_LABELS: Record<Rank, string> = {
  "A*": "CORE A*",
  A: "CORE A",
  B: "CORE B",
  C: "CORE C",
  Q1: "Q1 journal",
};

interface Props {
  pub: Publication;
  /** Show the year beside the venue. Lists grouped by year leave it out. */
  showYear?: boolean;
  /** Give the entry an id, so that other pages can link straight to it. */
  anchor?: boolean;
  highlighted?: boolean;
}

/** One paper: venue in the margin column, then title, authors and any note. */
export function PublicationItem({ pub, showYear = false, anchor = false, highlighted = false }: Props) {
  const href = pubHref(pub);

  return (
    <li
      className="row pub"
      id={anchor ? pub.key : undefined}
      data-pub={pub.key}
      data-highlighted={highlighted ? "" : undefined}
    >
      <div className="row-when pub-venue meta">
        <span className="swatch" data-theme={pub.theme} aria-hidden="true" />
        <span className="sr-only">{THEME_LABELS[pub.theme]}. </span>
        <span className="venue">
          {pub.venue}
          {showYear && ` ${pub.year}`}
        </span>
        {pub.rank && <span className="rank">{RANK_LABELS[pub.rank]}</span>}
      </div>
      <div className="row-what">
        <p className="pub-title">{href ? <a href={href}>{pub.title}</a> : pub.title}</p>
        <p className="pub-authors">
          {authorRoles(pub).map((author, i) => (
            <Fragment key={author.name}>
              {i > 0 && ", "}
              <span className={author.self ? "self" : undefined}>{author.name}</span>
              {author.supervised && (
                <>
                  <sup aria-hidden="true">†</sup>
                  <span className="sr-only"> (my student)</span>
                </>
              )}
            </Fragment>
          ))}
        </p>
        {pub.note && <p className="pub-note">{pub.note}</p>}
      </div>
    </li>
  );
}
