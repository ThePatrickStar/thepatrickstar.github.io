import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { normalisePath } from "../lib/seo.ts";

/** Addresses from earlier versions of this site, and where their content lives now. */
const moved: Record<string, string> = {
  "/paper": "/publications/",
  "/project": "/research/",
  "/blog": "/",
};

export function meta() {
  return [{ title: "This page has moved · Yuekang Li" }, { name: "robots", content: "noindex" }];
}

export default function Redirect() {
  const to = moved[normalisePath(useLocation().pathname)] ?? "/";
  const navigate = useNavigate();

  useEffect(() => {
    navigate(to, { replace: true });
  }, [navigate, to]);

  return (
    <main id="main" className="page cols">
      {/* Sends browsers on even when JavaScript is off. */}
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <div className="page-head">
        <h1>This page has moved</h1>
        <p>
          <Link to={to}>Continue to the new page</Link>
        </p>
      </div>
    </main>
  );
}
