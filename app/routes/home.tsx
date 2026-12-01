import { Link } from "react-router";

import { DatedList, SmartLink } from "../components/DatedList.tsx";
import { ProspectiveStudents } from "../components/ProspectiveStudents.tsx";
import { PublicationItem } from "../components/PublicationItem.tsx";
import { RecordStrip } from "../components/RecordStrip.tsx";
import { news } from "../content/news.ts";
import { education, identity, links, positions } from "../content/profile.ts";
import { publications, publicationsByKey, selectedKeys } from "../content/publications.ts";
import { peerReviewed } from "../lib/pubs.ts";
import { formatMonthShort, pageMeta, personSchema } from "../lib/seo.ts";

export function meta() {
  return [
    ...pageMeta({
      description:
        "Yuekang Li is a Senior Lecturer at UNSW Sydney and an ARC DECRA Fellow. He works on finding defects and vulnerabilities in AI agents, building on research in fuzzing and the security of LLM-based software.",
      path: "/",
    }),
    { "script:ld+json": personSchema },
  ];
}

export default function Home() {
  return (
    <main id="main" className="page cols">
      <div className="full row intro">
        <div className="row-when">
          <img className="portrait" src="/yuekang-li.jpg" width={576} height={720} alt="Portrait of Yuekang Li" />
        </div>
        <div className="row-what">
          <h1>
            {identity.name}{" "}
            <span className="name-zh" lang="zh-Hans">
              {identity.nameZh}
            </span>
          </h1>
          <p className="role">
            <span>
              {identity.role}, {identity.school}, {identity.university}
            </span>
            <span className="role-secondary">{identity.fellowship}</span>
          </p>

          <p className="thesis">
            <span>I find defects and vulnerabilities in AI agents:</span>{" "}
            <span>
              in their <code>code</code>, and in their <em>prompts</em>.
            </span>
          </p>

          <div className="prose">
            <p>
              An AI agent is software that acts on people’s behalf. Its behaviour is written partly in code and
              partly in natural-language prompts. Program analysis was built for code alone, and I am extending it to
              cover both.
            </p>
            <p>
              This grows out of nearly ten years in software testing and security. I started with fuzzing, which
              tests programs on automatically generated inputs. When large language models (LLMs) began to be built
              into software, I turned the same testing mindset on the models and on the applications around them.
            </p>
            <p>
              I take PhD and research Master’s students. <Link to="/teaching/#students-title">How to join my group</Link>
            </p>
          </div>

          <ul className="contact">
            <li>
              <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="section full cols" aria-labelledby="record-title">
        <RecordStrip pubs={peerReviewed(publications)} />
      </section>

      <section className="section section--major" aria-labelledby="research-title">
        <h2 id="research-title">Research</h2>
        <div className="prose">
          <p>
            <span className="swatch inline-swatch" data-theme="agents" aria-hidden="true" />
            <strong>Analysing AI agents.</strong> An agent is written partly in code and partly in prompts. I am
            extending program analysis to cover both, so that a defect in either is found before the agent is used.
          </p>
          <p>
            <span className="swatch inline-swatch" data-theme="ai" aria-hidden="true" />
            <strong>Testing and securing LLMs.</strong> Jailbreaks, prompt injection and hallucination: what language
            models can be made to say, and what the software around them can be made to do.
          </p>
          <p>
            <span className="swatch inline-swatch" data-theme="fuzzing" aria-hidden="true" />
            <strong>Fuzzing and program analysis.</strong> Finding vulnerabilities in conventional software by
            generating inputs automatically and steering them towards the code that matters.
          </p>
          <p>
            <Link to="/research/">More about my research</Link>
          </p>
        </div>
      </section>

      <section className="section full cols" aria-labelledby="selected-title">
        <h2 id="selected-title">Selected publications</h2>
        <ol className="full rows rows--loose">
          {publicationsByKey(selectedKeys).map((pub) => (
            <PublicationItem key={pub.key} pub={pub} showYear />
          ))}
        </ol>
        <p className="note section-more">
          † marks a research student I supervise. <Link to="/publications/">All publications</Link>
        </p>
      </section>

      <section className="section section--major full cols" aria-labelledby="recent-title">
        <h2 id="recent-title">Recent</h2>
        <ul className="full rows">
          {news.map((item) => (
            <li className="row" key={item.date + item.text}>
              <span className="row-when meta">{formatMonthShort(item.date)}</span>
              <p className="row-what item-title">
                {item.href ? <SmartLink href={item.href}>{item.text}</SmartLink> : item.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--major full cols" aria-labelledby="positions-title">
        <h2 id="positions-title">Positions</h2>
        <DatedList items={positions} />
      </section>

      <section className="section section--paired full cols" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <DatedList items={education} />
      </section>

      <ProspectiveStudents>
        <Link to="/teaching/">More about joining my group</Link>
      </ProspectiveStudents>
    </main>
  );
}
