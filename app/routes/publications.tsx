import { PublicationItem } from "../components/PublicationItem.tsx";
import { PublicationList } from "../components/PublicationList.tsx";
import { links } from "../content/profile.ts";
import { publications } from "../content/publications.ts";
import { peerReviewed } from "../lib/pubs.ts";
import { pageMeta } from "../lib/seo.ts";

export function meta() {
  return pageMeta({
    title: "Publications",
    description:
      "All of Yuekang Li's peer-reviewed papers, by year, on fuzzing, software security, and the testing and security of large language models and AI agents.",
    path: "/publications/",
  });
}

export default function Publications() {
  const reviewed = peerReviewed(publications);
  const preprints = publications.filter((p) => p.kind === "preprint");
  const scholar = links.find((link) => link.label === "Google Scholar");
  const dblp = links.find((link) => link.label === "DBLP");

  return (
    <main id="main" className="page cols">
      <div className="page-head">
        <h1>Publications</h1>
      </div>

      <div className="section section--paired prose note">
        <p>
          My name is in bold, and † marks a research student I supervise. The filter for papers I led or supervised
          keeps those where I am first, joint-first or corresponding author, or where the first author is my student.
        </p>
        <p>
          Ranks follow CORE, the Australasian ranking of computing conferences, in which A* is the top tier. Q1 marks
          a journal in the top quartile of its field. Ranks are shown for main-track papers only.
          {scholar && dblp && (
            <>
              {" "}
              <a href={scholar.href}>Google Scholar</a> and <a href={dblp.href}>DBLP</a> keep independent records.
            </>
          )}
        </p>
      </div>

      <section className="section full cols" aria-label="Peer-reviewed papers">
        <PublicationList pubs={reviewed} />
      </section>

      {preprints.length > 0 && (
        <section className="section full cols" aria-labelledby="preprints">
          <h2 id="preprints">Preprints</h2>
          <p className="note">Papers that have not yet been peer reviewed.</p>
          <ol className="full rows rows--loose preprint-list">
            {preprints.map((pub) => (
              <PublicationItem key={pub.key} pub={pub} showYear anchor />
            ))}
          </ol>
        </section>
      )}
    </main>
  );
}
