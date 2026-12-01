import type { ReactNode } from "react";
import { Link } from "react-router";

import type { DatedItem } from "../lib/types.ts";

/** A link that stays inside the site when it can, and otherwise opens the other site normally. */
export function SmartLink({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("/") ? <Link to={href}>{children}</Link> : <a href={href}>{children}</a>;
}

/**
 * A list of things with a year or date: awards, roles, talks.
 * The date sits in the margin column and the description in the reading column.
 */
export function DatedList({ items, loose = false }: { items: DatedItem[]; loose?: boolean }) {
  return (
    <ul className={loose ? "full rows rows--loose" : "full rows"}>
      {items.map((item) => (
        <li className="row" key={`${item.when} ${item.title}`}>
          <span className="row-when meta">{item.when}</span>
          <div className="row-what">
            <p className="item-title">{item.href ? <SmartLink href={item.href}>{item.title}</SmartLink> : item.title}</p>
            {item.detail && <p className="item-detail">{item.detail}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
