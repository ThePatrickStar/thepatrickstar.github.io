import { useEffect, useState } from "react";
import { useLocation } from "react-router";

import { countByTheme, filterPublications, groupByYear } from "../lib/pubs.ts";
import { THEMES, THEME_LABELS, type Publication, type Theme } from "../lib/types.ts";
import { PublicationItem } from "./PublicationItem.tsx";

function papers(n: number): string {
  return n === 1 ? "1 paper" : `${n} papers`;
}

/**
 * The full publication list, grouped by year, with filters.
 *
 * The page is pre-rendered with every paper showing, so it reads in full
 * without JavaScript. The filters start working once the page has loaded.
 */
export function PublicationList({ pubs }: { pubs: Publication[] }) {
  const [theme, setThemeValue] = useState<Theme>();
  const [led, setLedValue] = useState(false);

  // Counts filter changes, so the list can settle after each one but not on first load.
  const [changes, setChanges] = useState(0);
  function setTheme(next: Theme | undefined) {
    setThemeValue(next);
    setChanges((n) => n + 1);
  }
  function setLed(next: boolean) {
    setLedValue(next);
    setChanges((n) => n + 1);
  }

  // A link such as /publications/#li2017steelix highlights that paper.
  const { hash } = useLocation();
  const [target, setTarget] = useState<string>();
  useEffect(() => {
    setTarget(hash ? decodeURIComponent(hash.slice(1)) : undefined);
  }, [hash]);

  const pool = filterPublications(pubs, { led });
  const counts = countByTheme(pool);
  const shown = filterPublications(pool, { theme });
  const filtered = led || theme !== undefined;

  function reset() {
    setTheme(undefined);
    setLed(false);
  }

  return (
    <>
      <div className="filters js-only" role="group" aria-label="Filter the list">
        <div className="chips">
          <button type="button" className="chip" aria-pressed={theme === undefined} onClick={() => setTheme(undefined)}>
            All themes <span className="meta">{pool.length}</span>
          </button>
          {THEMES.map((t) => (
            <button
              type="button"
              className="chip"
              key={t}
              aria-pressed={theme === t}
              onClick={() => setTheme(theme === t ? undefined : t)}
            >
              <span className="swatch" data-theme={t} aria-hidden="true" />
              {THEME_LABELS[t]} <span className="meta">{counts[t]}</span>
            </button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={led} onChange={(event) => setLed(event.target.checked)} />
          Only papers I led or supervised
        </label>
        <p className="filter-status" aria-live="polite">
          {filtered ? `Showing ${shown.length} of ${papers(pubs.length)}.` : `Showing all ${papers(pubs.length)}.`}
        </p>
      </div>

      {shown.length === 0 && (
        <p className="empty">
          No papers match both filters.{" "}
          <button type="button" className="chip" onClick={reset}>
            Show all papers
          </button>
        </p>
      )}

      <div className={changes > 0 ? "full year-list list-in" : "full year-list"} key={changes}>
        {groupByYear(shown).map((group) => (
          <section className="year" key={group.year} aria-labelledby={`year-${group.year}`}>
            <div className="row year-head">
              <h2 className="row-when" id={`year-${group.year}`}>
                {group.year}
              </h2>
              <p className="row-what meta">{papers(group.items.length)}</p>
            </div>
            <ol className="rows rows--loose">
              {group.items.map((pub) => (
                <PublicationItem key={pub.key} pub={pub} anchor highlighted={pub.key === target} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
