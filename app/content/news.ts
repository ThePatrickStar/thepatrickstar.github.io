import type { NewsItem } from "../lib/types.ts";

/**
 * Shown on the home page under "Recent", newest first.
 * Dates are "YYYY-MM", or "YYYY" when the month does not matter.
 */
export const news: NewsItem[] = [
  {
    date: "2026-10",
    text: "SAF, our static analysis framework that AI coding agents can drive, appears in the tool demonstrations at ASE 2026.",
    href: "/publications/#li2026saf",
  },
  {
    date: "2026-08",
    text: "Our study of malicious agent skills in the wild appears at USENIX Security 2026.",
    href: "/publications/#liu2026maliciousskills",
  },
  {
    date: "2026-07",
    text: "Promoted to Senior Lecturer at UNSW Sydney.",
  },
  {
    date: "2026-05",
    text: "PufferDoS, on regular-expression denial of service, appears at the IEEE Symposium on Security and Privacy.",
    href: "/publications/#xu2026pufferdos",
  },
  {
    date: "2026-04",
    text: "SpecGuru appears at ICSE 2026.",
    href: "/publications/#kan2026specguru",
  },
  {
    date: "2026-02",
    text: "Three papers at NDSS 2026, including the student-led MUTATO.",
    href: "/publications/#kan2026mutato",
  },
  {
    date: "2026-01",
    text: "SmartyPants, led by my PhD student, is an oral presentation at AAAI 2026.",
    href: "/publications/#xu2026smartypants",
  },
  {
    date: "2025-12",
    text: "Co-organised NII Shonan Meeting No. 229, “A Tale of Two Cities: Large Language Models and Computer Programming”.",
    href: "https://shonan.nii.ac.jp/seminars/229/",
  },
];
