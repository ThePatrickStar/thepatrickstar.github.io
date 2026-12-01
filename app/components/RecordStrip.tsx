import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Link } from "react-router";

import { countByTheme, groupByYear, sortByTheme } from "../lib/pubs.ts";
import { THEMES, THEME_LABELS, type Publication } from "../lib/types.ts";

/** Workshop, demonstration and other track papers are drawn paler than main-track papers. */
function isMinor(pub: Publication): boolean {
  return pub.kind === "workshop" || pub.kind === "other";
}

/** Within a year: grouped by theme, main-track papers before the paler ones. */
function rowOrder(pubs: Publication[]): Publication[] {
  return sortByTheme([...pubs.filter((p) => !isMinor(p)), ...pubs.filter(isMinor)]);
}

function rowSummary(year: number, pubs: Publication[]): string {
  const counts = countByTheme(pubs);
  const parts = THEMES.filter((t) => counts[t] > 0).map((t) => `${counts[t]} ${THEME_LABELS[t].toLowerCase()}`);
  return `${year}: ${pubs.length} ${pubs.length === 1 ? "paper" : "papers"} (${parts.join(", ")}).`;
}

interface Tip {
  pub: Publication;
  top: number;
  /** The tip hangs from whichever side of the figure the square is nearer to. */
  side: { left: number } | { right: number };
}

/**
 * My publication record at a glance: one row per year, one square per paper,
 * coloured by research theme. Each square links to the paper in the full list.
 */
export function RecordStrip({ pubs }: { pubs: Publication[] }) {
  const figure = useRef<HTMLElement>(null);
  const [tip, setTip] = useState<Tip>();

  // Until the page is interactive, each square carries a plain browser tooltip.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const years = groupByYear(pubs)
    .reverse()
    .map(({ year, items }) => ({ year, items, cells: rowOrder(items) }));
  const counts = countByTheme(pubs);

  // The squares appear one after another on load, oldest paper first.
  const sequence = new Map(years.flatMap((y) => y.cells).map((pub, i) => [pub.key, i]));

  function showTip(pub: Publication, event: PointerEvent<HTMLElement>) {
    if (!figure.current) return;
    const frame = figure.current.getBoundingClientRect();
    const cell = event.currentTarget.getBoundingClientRect();
    const onLeftHalf = cell.left + cell.width / 2 < frame.left + frame.width / 2;
    setTip({
      pub,
      top: cell.top - frame.top,
      side: onLeftHalf ? { left: cell.left - frame.left } : { right: frame.right - cell.right },
    });
  }

  return (
    <figure className="full cols record" ref={figure}>
      <h2 className="section-title" id="record-title">
        Papers by year and theme
      </h2>

      <ol className="full record-rows" onPointerLeave={() => setTip(undefined)}>
        {years.map(({ year, items, cells }) => (
          <li className="row record-row" key={year}>
            <span className="row-when meta" aria-hidden="true">
              {year}
            </span>
            <div className="row-what record-cells">
              <span className="sr-only">{rowSummary(year, items)}</span>
              {cells.map((pub) => (
                <Link
                  key={pub.key}
                  className="cell"
                  style={{ "--i": sequence.get(pub.key) } as CSSProperties}
                  to={`/publications/#${pub.key}`}
                  data-theme={pub.theme}
                  data-minor={isMinor(pub) ? "" : undefined}
                  data-active={tip?.pub.key === pub.key ? "" : undefined}
                  title={hydrated ? undefined : `${pub.title} (${pub.venue} ${pub.year})`}
                  tabIndex={-1}
                  aria-hidden="true"
                  onPointerEnter={(event) => showTip(pub, event)}
                />
              ))}
              <span className="record-total meta" aria-hidden="true">
                {items.length}
              </span>
            </div>
          </li>
        ))}
      </ol>

      <ul className="legend" aria-label="Themes">
        {THEMES.map((theme) => (
          <li key={theme}>
            <span className="swatch" data-theme={theme} aria-hidden="true" />
            {THEME_LABELS[theme]}
            <span className="meta">{counts[theme]}</span>
          </li>
        ))}
      </ul>

      <figcaption className="note">
        One square per peer-reviewed paper. Paler squares are workshop, demonstration and other track papers. The{" "}
        <Link to="/publications/">publication list</Link> has every paper in full.
      </figcaption>

      {tip && (
        <div className="record-tip" style={{ top: tip.top, ...tip.side }} role="presentation">
          {tip.pub.title}
          <span className="meta">
            {tip.pub.venue} {tip.pub.year}
          </span>
        </div>
      )}
    </figure>
  );
}
