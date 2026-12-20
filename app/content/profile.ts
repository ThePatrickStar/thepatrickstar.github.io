/**
 * Facts about me that appear across the site. Edit them here and every page
 * that shows them updates. Prose lives in the page files under app/routes/.
 */
import type { Course, DatedItem, Grant, LinkItem, TeachingTool } from "../lib/types.ts";

export const SITE_URL = "https://thepatrickstar.github.io";

export const identity = {
  name: "Yuekang Li",
  nameZh: "李悦康",
  role: "Senior Lecturer",
  school: "School of Computer Science and Engineering",
  university: "UNSW Sydney",
  fellowship: "ARC DECRA Fellow, 2025–2027",
  email: "yuekang.li@unsw.edu.au",
};

export const links: LinkItem[] = [
  { label: "UNSW profile", href: "https://www.unsw.edu.au/staff/yuekang-li" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=tuJEDb4AAAAJ" },
  { label: "DBLP", href: "https://dblp.org/pid/204/3729.html" },
  { label: "GitHub", href: "https://github.com/thepatrickstar" },
  { label: "LinkedIn", href: "https://sg.linkedin.com/in/yuekang-li-9a890b68" },
];

export const positions: DatedItem[] = [
  {
    when: "2026–",
    title: "Senior Lecturer",
    detail: "School of Computer Science and Engineering, UNSW Sydney",
  },
  {
    when: "2025–2027",
    title: "ARC DECRA Fellow",
    detail: "Australian Research Council Discovery Early Career Researcher Award",
  },
  {
    when: "2023–2026",
    title: "Lecturer",
    detail: "School of Computer Science and Engineering, UNSW Sydney",
  },
  {
    when: "2021–2023",
    title: "Research Assistant Professor",
    detail: "Continental-NTU Corporate Lab, Nanyang Technological University, Singapore",
  },
  {
    when: "2020–2021",
    title: "Research Fellow",
    detail: "School of Computer Science and Engineering, Nanyang Technological University, Singapore",
  },
];

export const education: DatedItem[] = [
  { when: "2020", title: "PhD in Computer Science", detail: "Nanyang Technological University, Singapore" },
  { when: "2016", title: "BEng (Hons) in Computer Science", detail: "Nanyang Technological University, Singapore" },
];

export const awards: DatedItem[] = [
  {
    when: "2025",
    title: "ARC Discovery Early Career Researcher Award",
    detail: "One of 200 awarded across all disciplines in Australia for 2025.",
    href: "https://www.unsw.edu.au/newsroom/news/2024/08/early-career-researchers-net-7-million-in-funding",
  },
  {
    when: "2025",
    title: "Two security bounties from Anthropic",
    detail: "Awarded through Anthropic’s safety programme on HackerOne for jailbreaks of its models.",
  },
  {
    when: "2025",
    title: "Winner, SBFT 2025 fuzzing tool competition",
    detail: "With KRAKEN-FUZZ, at the 18th International Workshop on Search-Based and Fuzz Testing.",
    href: "/publications/#wang2025kraken",
  },
  {
    when: "2023",
    title: "Code coverage winner, SBFT 2023 fuzzing tool competition",
    detail: "With HasteFuzz, at the 16th International Workshop on Search-Based and Fuzz Testing. Google awarded the $11,337 code coverage prize.",
    href: "https://security.googleblog.com/2023/05/22k-awarded-to-sbft-23-fuzzing.html",
  },
  {
    when: "2021",
    title: "Most Influential Research Paper of 2021",
    detail: "Ant Finance’s research paper election, for APICraft.",
    href: "/publications/#zhang2021apicraft",
  },
  {
    when: "2020",
    title: "Best Early-Research-Achievement Paper, APSEC 2020",
    detail: "For Ori, a greybox fuzzer for automotive Ethernet protocols.",
    href: "/publications/#li2020ori",
  },
  {
    when: "2019",
    title: "First award, prototype competition (freestyle)",
    detail: "18th National Software Application Conference (NASAC 2019).",
  },
  {
    when: "2017",
    title: "First award, prototype competition (fixed topic)",
    detail: "16th National Software Application Conference (NASAC 2017).",
  },
];

export const grants: Grant[] = [
  {
    when: "2026–2027",
    funder: "Energy Spurt Pty Ltd, TRaCE Trailblazer partner contribution",
    title: "Trustworthy, Energy-Aware Computing Load Balancing for a Distributed Residential GPU Network",
    role: "Chief investigator",
    amount: "$2,000,000",
  },
  {
    when: "2026–2027",
    funder: "Leafi Pty Ltd, TRaCE Trailblazer partner contribution",
    title: "Secure Federated Battery Management System for Distributed Energy Storage Assets",
    role: "Chief investigator",
    amount: "$1,000,000",
  },
  {
    when: "2025–2027",
    funder: "Australian Research Council, Discovery Early Career Researcher Award (DE250100192)",
    title: "Explainable Fuzz Testing for Software Vulnerability Detection",
    role: "Sole investigator",
    amount: "$454,096",
  },
  {
    when: "2025",
    funder: "TDS, a joint UTS–UNSW education project",
    title: "An Adaptive Framework for Human-AI Collaboration in Generating Trustworthy Educational Feedback",
    role: "Principal investigator",
    amount: "$82,910",
  },
  {
    when: "2025",
    funder: "EFFECT education grant",
    title:
      "Don’t Give Them a Fish, Teach Them How to FISH: A Collaborative Feedback System Integrating Human Educators and Regulated AI Assistants",
    role: "Co-principal investigator",
    amount: "$10,000",
  },
];

export const leadership: DatedItem[] = [
  {
    when: "2025",
    title: "Organiser, NII Shonan Meeting No. 229",
    detail:
      "“A Tale of Two Cities: Large Language Models and Computer Programming”, 8–11 December 2025, organised with Yulei Sui, Yang Cao and Ling Shi. About 20 researchers from five countries took part in this invitation-only meeting in Japan.",
    href: "https://shonan.nii.ac.jp/seminars/229/",
  },
  {
    when: "2025",
    title: "Publicity Chair, HMI-SA 2025",
    detail: "1st Human-Machine Intelligence for Security Analytics (HMI-SA), held with the IEEE Symposium on Security and Privacy.",
  },
  {
    when: "2024",
    title: "Publicity Chair, LCTES 2024",
    detail: "25th ACM SIGPLAN/SIGBED International Conference on Languages, Compilers, and Tools for Embedded Systems.",
  },
  {
    when: "2023",
    title: "Finance Chair, PRDC 2023",
    detail: "28th IEEE Pacific Rim International Symposium on Dependable Computing.",
  },
];

export const committees: DatedItem[] = [
  { when: "2024–2026", title: "ACM Conference on Computer and Communications Security (CCS)" },
  { when: "2026", title: "AAAI Conference on Artificial Intelligence (AAAI)" },
  { when: "2023, 2025", title: "IEEE/ACM International Conference on Automated Software Engineering (ASE)" },
  { when: "2024–2025", title: "International Conference on Engineering of Complex Computer Systems (ICECCS)" },
];

export const talks: DatedItem[] = [
  {
    when: "2026",
    title: "Program Analysis Beyond Code: Analyzing AI Agents Across Natural Language and Programming Languages",
    detail: "Griffith University, September 2026.",
  },
  {
    when: "2025",
    title: "Detecting Bugs in the LLM Ecosystem",
    detail: "NII Shonan Meeting No. 229, where I also hosted a panel on research infrastructure.",
  },
  {
    when: "2024",
    title: "LLM4Shell: Discovering and Exploiting RCE Vulnerabilities in Real-World LLM-Integrated Frameworks and Apps",
    detail: "Black Hat Asia 2024, with Tong Liu.",
    href: "https://i.blackhat.com/Asia-24/Presentations/bh-asia-2024-llm4shell.pdf",
  },
];

export const media: DatedItem[] = [
  {
    when: "2025",
    title: "New Scientist: “AI-generated optical illusions can sort humans from bots”",
    detail: "On IllusionCAPTCHA, our CAPTCHA built on visual illusions to resist large vision-language models.",
    href: "https://www.newscientist.com/article/2468020-ai-generated-optical-illusions-can-sort-humans-from-bots/",
  },
  {
    when: "2025",
    title: "Tech Xplore: “‘Indiana Jones’ jailbreak approach highlights the vulnerabilities of existing LLMs”",
    detail: "On our jailbreak study, later published as TombRaider at EMNLP 2025.",
    href: "https://techxplore.com/news/2025-02-indiana-jones-jailbreak-approach-highlights.html",
  },
];

export const schoolService: DatedItem[] = [
  {
    when: "2025–",
    title: "School Engagement Officer",
    detail: "School of Computer Science and Engineering, UNSW Sydney.",
  },
];

export const courses: Course[] = [
  {
    code: "COMP3142",
    name: "Software Testing and Quality Assurance",
    role: "Designed the course. Convenor since its first offering in Term 3, 2024.",
    detail:
      "The course covers unit testing, mutation testing and symbolic execution alongside fuzzing, metamorphic testing and testing with AI. In the project, students use the AFL fuzzer to find real bugs. It became a core course of the Software Engineering degree in Term 2, 2025.",
  },
  {
    code: "COMP3311",
    name: "Database Systems",
    role: "Convenor, Term 1, 2024.",
    detail: "I added in-lecture coding exercises to the lecture slides and wrote new assignments.",
  },
  {
    code: "COMP1531",
    name: "Software Engineering Fundamentals",
    role: "Lecturer, Term 1, 2025.",
    detail: "I helped revise the course project so that students learn to build software that uses LLMs.",
  },
];

export const supervision = {
  completed: { phd: 2, mphil: 3 },
  current: { phd: 6, mphil: 2 },
  studentLedVenues: ["AAAI (oral)", "NDSS", "ICSE", "WWW", "EMNLP", "AAMAS"],
};

/** Education research presented at the SIGCSE Technical Symposium 2026. */
export const educationOutputs: LinkItem[] = [
  {
    label: "DiverseClaire: Simulating Students to Improve Introductory Programming Course Materials for All CS1 Learners",
    href: "https://doi.org/10.1145/3770761.3777340",
  },
  {
    label: "Diverse Claire: An AI-Powered UDL Approach Bridging Educational Experience Gaps in CS1",
    href: "https://doi.org/10.1145/3770761.3777125",
  },
  {
    label: "CSTutorBench: Benchmarking Large Language Models for Realistic Computer Science Tutoring",
    href: "https://doi.org/10.1145/3770761.3777333",
  },
  {
    label: "Exploring Trust in Human-LLM Feedback Systems: Observation of Student Behaviour in Software Engineering Education",
    href: "https://doi.org/10.1145/3770761.3777342",
  },
];

/** Teaching tools I built. Each is its own site; this site only links to them. */
export const teachingTools: TeachingTool[] = [
  {
    name: "WebSeed",
    href: "https://webseed-labs.github.io/",
    description:
      "SEED Security Labs in the web browser. Each lab runs a small Linux machine in the page, so students practise without installing anything.",
  },
];

export interface Tool {
  name: string;
  summary: string;
  links: LinkItem[];
}

export const tools: Tool[] = [
  {
    name: "SAF",
    summary: "A static analysis framework for LLVM IR that AI coding agents can drive. It also runs in the browser.",
    links: [
      { label: "Code", href: "https://github.com/Static-Analyzer-Factory/static-analyzer-factory" },
      { label: "Playground", href: "https://static-analyzer-factory.github.io/static-analyzer-factory/playground/" },
      { label: "Documentation", href: "https://static-analyzer-factory.github.io/static-analyzer-factory/" },
    ],
  },
  {
    name: "PentestGPT",
    summary: "An early LLM agent for penetration testing, with more than 16,000 stars on GitHub (December 2026).",
    links: [{ label: "Code", href: "https://github.com/GreyDGL/PentestGPT" }],
  },
  {
    name: "HasteFuzz",
    summary: "The fuzzer that won the code coverage prize in the SBFT 2023 fuzzing tool competition.",
    links: [{ label: "Code", href: "https://github.com/AAArdu/hastefuzz" }],
  },
];
