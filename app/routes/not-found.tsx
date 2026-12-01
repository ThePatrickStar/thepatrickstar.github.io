import { Link } from "react-router";

export function meta() {
  return [{ title: "Page not found · Yuekang Li" }, { name: "robots", content: "noindex" }];
}

export default function NotFound() {
  return (
    <main id="main" className="page cols">
      <div className="page-head">
        <h1>Page not found</h1>
        <p className="lede">
          No route on this site reaches this address. It may have moved when the site was rebuilt.
        </p>
      </div>
      <ul className="section plain-list">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/research/">Research</Link>
        </li>
        <li>
          <Link to="/publications/">Publications</Link>
        </li>
        <li>
          <Link to="/teaching/">Students and teaching</Link>
        </li>
        <li>
          <Link to="/service/">Service and recognition</Link>
        </li>
      </ul>
    </main>
  );
}
