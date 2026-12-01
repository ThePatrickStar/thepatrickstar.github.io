import type { ReactNode } from "react";

import { identity } from "../content/profile.ts";

/** The note for people thinking of joining my group. Shown on the home and teaching pages. */
export function ProspectiveStudents({ children, paired = false }: { children?: ReactNode; paired?: boolean }) {
  return (
    <section
      className={paired ? "section section--paired callout" : "section section--major callout"}
      aria-labelledby="students-title"
    >
      <h2 id="students-title">Prospective students</h2>
      <p>
        I am looking for self-motivated PhD and research Master’s students. If you would like to work on software
        testing, fuzzing or the security of AI systems, email me at{" "}
        <a href={`mailto:${identity.email}`}>{identity.email}</a> with your CV and a few lines about what interests
        you. {children}
      </p>
    </section>
  );
}
