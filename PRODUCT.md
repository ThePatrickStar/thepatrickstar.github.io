# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two groups, weighted equally (confirmed 2 December 2026).

- **Academics judging my record.** They search my name while reviewing a paper, a grant, a promotion or a job case. They skim for a couple of minutes, often on a desktop, and sometimes print or save a page. They want my current role, what I work on, the record behind it, and evidence they can check for themselves.
- **Prospective research students.** They are deciding whether to apply to my group for a PhD or a research Master's. They read for longer. They want to know what I work on now, what my students go on to publish, and how to get in touch.

Collaborators, industry contacts and journalists also visit, and the same content serves them.

## Product Purpose

My personal academic website. It states who I am and what I work on, lists every paper I have published, and records my teaching, supervision, service and recognition.

It succeeds when a reader who knows nothing about me leaves with an accurate and current picture, can verify any claim through a link, and finds nothing stale, empty or inflated. It also succeeds when a student can tell within the first screen that I take students and how to reach me.

## Positioning

Lead with my current direction: program analysis for AI agents, whose behaviour is written partly in code and partly in natural-language prompts (confirmed 2 December 2026). My earlier work in fuzzing and in testing and securing large language models is presented as the foundation that this direction stands on.

What sets the record apart is that I came to AI agents from software testing and security, with a body of fuzzing and program-analysis work behind me, and the site should make that path visible.

## Operating Context

- Readers arrive from a search on my name, from my university profile, and from links in papers, slides and email.
- The site is updated by editing data files and pushing. It must stay easy to keep current, because earlier versions of the site went out of date.
- The site sits beside other public records of the same facts: Google Scholar, DBLP, my university profile and publishers' pages. Readers compare them.

## Capabilities and Constraints

- Static hosting on GitHub Pages. There is no server and no database.
- Every page is rendered to HTML at build time and must read in full without JavaScript.
- Content lives in typed data files. Tests reject malformed entries, and a build check stops a deploy when a page, a link or a paper is missing.
- Each paper links to its DOI, arXiv page or publisher page.
- Papers carry one of four research themes: fuzzing and program analysis, testing and securing LLMs, analysing AI agents, and other.
- A paper that is not yet peer reviewed is listed as a preprint, with no venue and no review status.
- Students are named only as authors of papers. Supervision is reported as totals and outcomes.
- Venue ranks are shown for main-track conference and journal papers only.
- The site makes no requests to third-party hosts.
- **Undecided:** the site is built with React so that web apps can be added as new routes. What those apps will be has not been decided (2 December 2026). Do not assume research demos, teaching tools or anything else until that is settled.

## Brand Commitments

- Name: Yuekang Li (李悦康).
- Voice: first person, plain Australian English, short sentences.
- Claims are worded as the public record words them. An award is named by the category that was won, and a role by how the organiser lists it.
- Figures that go stale carry a date.
- No bare "first" claims, and no criticism of other people's work.
- One portrait photograph exists. There is no logo.

## Evidence on Hand

- `app/content/publications.json`: every paper, with authors, venue, theme and link.
- `app/content/profile.ts`: positions, education, awards, grants, organising and committee roles, talks, media coverage and courses, each with a link to a public source where one exists.
- `app/content/news.ts`: recent dated items.
- `public/yuekang-li.jpg`: the portrait.
- Open-source tools with public repositories: SAF, PentestGPT and HasteFuzz.

Not available, and not to be invented: testimonials, student or group photographs, a group roster, teaching evaluation figures, download or usage statistics beyond public repository star counts.

## Product Principles

1. **Accurate before impressive.** A claim appears only if a public source supports it, in that source's words.
2. **Current or dated.** Nothing on the site should be wrong because time has passed. If a figure can age, it shows when it was true.
3. **One edit to update.** Adding a paper or a news item means changing one data file. Anything harder will not get done.
4. **Verifiable in one click.** A reader who doubts a line can follow a link to someone else's record of it.
5. **Two readers, one page.** A reviewer's two-minute skim and a student's longer read are both served without one crowding out the other.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast in both the light and the dark scheme.
- Full content without JavaScript, and a clean printed page.
- A research theme is never identified by colour alone. Colour marks always sit beside a text label, and the theme colours are checked for colour-blind separation.
- Keyboard focus is always visible, and reduced-motion preferences are respected.
