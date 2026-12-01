import { DatedList } from "../components/DatedList.tsx";
import { awards, committees, leadership, media, schoolService, talks } from "../content/profile.ts";
import { pageMeta } from "../lib/seo.ts";

export function meta() {
  return pageMeta({
    title: "Service and recognition",
    description:
      "Yuekang Li's awards, conference organisation, programme committee service, talks and media coverage.",
    path: "/service/",
  });
}

export default function Service() {
  return (
    <main id="main" className="page cols">
      <div className="page-head">
        <h1>Service and recognition</h1>
      </div>

      <section className="section full cols" aria-labelledby="awards">
        <h2 id="awards">Awards and recognition</h2>
        <DatedList items={awards} loose />
      </section>

      <section className="section section--major full cols" aria-labelledby="leadership">
        <h2 id="leadership">Organising</h2>
        <DatedList items={leadership} loose />
      </section>

      <section className="section section--paired full cols" aria-labelledby="committees">
        <h2 id="committees">Programme committees</h2>
        <DatedList items={committees} />
      </section>

      <section className="section section--major full cols" aria-labelledby="talks">
        <h2 id="talks">Talks</h2>
        <DatedList items={talks} loose />
      </section>

      <section className="section section--paired full cols" aria-labelledby="media">
        <h2 id="media">In the media</h2>
        <DatedList items={media} loose />
      </section>

      <section className="section section--major full cols" aria-labelledby="school">
        <h2 id="school">School service</h2>
        <DatedList items={schoolService} />
      </section>
    </main>
  );
}
