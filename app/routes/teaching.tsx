import { Link } from "react-router";

import { ProspectiveStudents } from "../components/ProspectiveStudents.tsx";
import { courses, educationOutputs, supervision, teachingTools } from "../content/profile.ts";
import { pageMeta } from "../lib/seo.ts";

export function meta() {
  return pageMeta({
    title: "Students and teaching",
    description:
      "Research students supervised by Yuekang Li at UNSW Sydney and how to join his group, the courses he teaches, and his research on AI in computing education.",
    path: "/teaching/",
  });
}

/** "two PhD and three MPhil students" */
function count(n: number): string {
  return ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n] ?? String(n);
}

export default function Teaching() {
  const { completed, current, studentLedVenues } = supervision;
  const venues = `${studentLedVenues.slice(0, -1).join(", ")} and ${studentLedVenues.at(-1)}`;

  return (
    <main id="main" className="page cols">
      <div className="page-head">
        <h1>Students and teaching</h1>
        <p className="lede">
          I supervise research students and teach software testing and software engineering at UNSW Sydney. In the
          testing course I designed, students hunt for real bugs with a fuzzer.
        </p>
      </div>

      <section className="section" aria-labelledby="supervision">
        <h2 id="supervision">Research students</h2>
        <div className="prose">
          <p>
            I currently supervise {count(current.phd)} PhD and {count(current.mphil)} MPhil students.{" "}
            {count(completed.phd).replace(/^./, (c) => c.toUpperCase())} PhD and {count(completed.mphil)} MPhil
            students have completed under my supervision or joint supervision, and one PhD graduate is now a
            postdoctoral researcher at Singapore Management University.
          </p>
          <p>
            I aim for every student to lead a paper at a top venue. Students in my group have led papers at {venues}.
            An undergraduate who joined through UNSW’s Taste of Research programme published at an IEEE Security and
            Privacy workshop.
          </p>
          <p>
            In the <Link to="/publications/">publication list</Link>, † marks my students, and one filter shows the
            papers they led.
          </p>
        </div>
      </section>

      <ProspectiveStudents paired />

      <section className="section section--major full cols" aria-labelledby="courses">
        <h2 id="courses">Courses</h2>
        <ul className="full rows rows--loose">
          {courses.map((course) => (
            <li className="row" key={course.code}>
              <span className="row-when meta">{course.code}</span>
              <div className="row-what">
                <p className="item-title">{course.name}</p>
                <p className="item-detail">{course.role}</p>
                <p className="item-detail">{course.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="teaching-tools">
        <h2 id="teaching-tools">Teaching tools</h2>
        <div className="prose">
          <ul className="plain-list">
            {teachingTools.map((tool) => (
              <li key={tool.href}>
                <a href={tool.href}>{tool.name}</a>: {tool.description}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="education-research">
        <h2 id="education-research">Research on teaching</h2>
        <div className="prose">
          <p>
            I also study how AI can support teaching in computing, with two education grants listed under{" "}
            <Link to="/research/#funding">funding</Link>. This work was presented at the SIGCSE Technical Symposium
            2026:
          </p>
          <ul className="plain-list">
            {educationOutputs.map((output) => (
              <li key={output.href}>
                <a href={output.href}>{output.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
