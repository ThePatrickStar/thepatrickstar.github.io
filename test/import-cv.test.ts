import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { makeKey, parseCvItem, splitCvItems, texToText } from "../scripts/import-cv.ts";

const raw = String.raw;

/** Parses a fixture that holds exactly one \cvitem. */
function parseOne(tex: string) {
  const items = splitCvItems(tex);
  assert.equal(items.length, 1, "fixture should hold one item");
  return parseCvItem(items[0].label, items[0].body);
}

const smartypants = raw`\cvitem{AAAI 2026}{Zihao Xu\textcolor{red}{*}, Junchen Ding, Yiling Lou, Kun Zhang, Dong Gong, \underline{Yuekang Li}. \textit{Socrates or Smartypants: Testing Logic Reasoning Capabilities of Large Language Models with Logic Programming-Based Test Oracles.} [CORE-A*], Proceedings of the 40th Annual AAAI Conference on Artificial Intelligence, Jan. 2026, doi: 10.1609/aaai.v40i23.39021. \textbf{[Oral Paper ($<$ 5\%)]}}`;

const drowzee = raw`\cvitem{OOPSLA 2024}{Ningke Li, \underline{\textbf{Yuekang Li}}, Yi Liu, Ling Shi, Kailong Wang and Haoyu Wang. \textit{Drowzee: Metamorphic Testing for Fact-Conflicting Hallucination Detection in Large Language Models.} [CORE-A], Proceedings of the ACM on Programming Languages, Volume 8, Issue OOPSLA2, Oct. 2024, doi: 10.1145/3689776}`;

const survey = raw`\cvitem{CSUR 2024}{Xiaohan Zhang, Cen Zhang, Xinghua Li, Zhengjie Du, Bing Mao, \underline{Yuekang Li}, Yaowen Zheng, Yeting Li, Li Pan, Yang Liu, Robert Deng. [Q1],\textit{A Survey of Protocol Fuzzing.}, ACM Computing Surveys, Oct. 2024, doi: 10.1145/3696788}`;

const medusa = raw`\cvitem{WWW 2024}{Zhengjie Du, \textbf{\underline{Yuekang Li}}, Yaowen Zheng, Xiaohan Zhang, Cen Zhang, Yi Liu, Sheikh Mahbub Habib, Xinghua Li, Linzhang Wang, Yang Liu and Bing Mao. \textit{Medusa: Unveil Memory Exhaustion DoS Vulnerabilities in Protocol Implementations.} [CORE-A*], Proceedings of the ACM on Web
Conference 2024, May. 2024, doi: 10.1145/3589334.3645476}`;

const skills = raw`\cvitem{USENIX SECURITY 2026}{Yi Liu, Zhihao Chen, Yanjun Zhang, Gelei Deng, \underline{Yuekang Li}, Jianting Ning, Leo Yu Zhang. \textit{` + "``" + raw`Do Not Mention This to the User'': Detecting and Understanding Malicious Agent Skills in the Wild.} [CORE-A*], Proceedings of the 35th USENIX Security Symposium, Aug. 2026, isbn: 978-1-939133-58-8}`;

const acisp = raw`\cvitem{ACISP 2026}{ZeKe Xiao\textcolor{red}{*}, Qin Wang, \underline{Yuekang Li}, Shiping Chen. \textit{Prompt to Pwn: Automated Exploit Generation for Smart Contracts.} [CORE-B], Proceedings of the Australasian Conference on Information Security and Privacy, Jul. 2026, doi: 10.1007/978-981-92-3012-9\_19}`;

const kraken = raw`\cvitem{SBFT 2025}{Jikai Wang, \underline{Yuekang Li}, Kailong Wang. \textit{KRAKEN-FUZZ: Minimizing Corpus During Ensemble Fuzzing.} [CORE-A*/Workshop], Proceedings of the 18th IEEE/ACM International Workshop on Search-Based and Fuzz Testing, Apr. 2025, doi: 10.1109/SBFT66712.2025.00017}`;

const ngcaptcha = raw`\cvitem{WWW 2026}{Ziqi Ding\textcolor{red}{*}, Shangzhi Xu, Wei Song, \underline{Yuekang Li}. \textit{NgCaptcha: A CAPTCHA Bridging the Past and the Future.} [CORE-A*/Companion], Companion Proceedings of the ACM Web Conference 2026, May. 2026, doi: 10.1145/3774905.3793112}`;

const cerebro = raw`\cvitem{FSE 2019}{\underline{\textbf{Yuekang Li}}, Yinxing Xue, Hongxu Chen, Xiuheng Wu, Cen Zhang, Xiaofei Xie, Haijun Wang, Yang Liu. \textit{Cerebro: context-aware adaptive fuzzing for effective vulnerability detection.} [CORE-A*], Proceedings of the 27th ACM Joint Meeting on European Software Engineering Conference and Symposium on the Foundations of Software Engineering, Aug. 2019, doi: 10.1145/3338906.3338975}`;

const glitch = raw`\cvitem{FSE 2024}{Yuxi Li, Yi Liu, Gelei Deng, Ying Zhang, Wenjia Song, Ling Shi, Kailong Wang, \underline{Yuekang Li}, Yang Liu, Haoyu Wang. \textit{Glitch Tokens in Large Language Models: Categorization Taxonomy and Effective Detection.} [CORE-A*], Proceedings of the ACM on Software Engineering, Volume 1, Issue FSE, Jul. 2024, doi: 10.1145/3660799}`;

const jailbreakStudy = raw`\cvitem{ACL 2024}{Zihao Xu\textcolor{red}{*}, Yi Liu, Gelei Deng, \underline{Yuekang Li}, Stjepan Picek \textit{A Comprehensive Study of Jailbreak Attack versus Defense for Large Language Models.} [CORE-A*], Findings of the Association for Computational Linguistics ACL 2024, Aug. 2024, doi: 10.18653/v1/2024.findings-acl.443}`;

const spectre = raw`\cvitem{TOSEM 2025}{Shuangxiang Kan\textcolor{red}{*}, \underline{Yuekang Li}, Weigang He, Zhenchang Xing, Liming Zhu, Yulei Sui. \textit{Spectre: Automated Aliasing Specifications Generation for Library APIs with Fuzzing.} [Q1], ACM Transactions on Software Engineering and Methodology, Jun. 2025, doi: 10.1145/3725811}`;

const pumpchannel = raw`\cvitem{DATE 2023}{Jingquan Ge, \underline{Yuekang Li}, Yang Liu, Yaowen Zheng, Yi Liu, Lida Zhao. \textit{PumpChannel: An Efficient and Secure Communication Channel for Trusted Execution Environment on ARM-FPGA Embedded SoC.} [CORE-B], Proceedings of the 2023 Design, Automation \& Test in Europe Conference \& Exhibition, Apr. 2023, doi: 10.23919/DATE56975.2023.10137170}`;

describe("texToText", () => {
  it("unescapes LaTeX characters", () => {
    assert.equal(texToText(raw`Automation \& Test, 9\_19, 5\%`), "Automation & Test, 9_19, 5%");
  });

  it("turns LaTeX quotes into typographic quotes", () => {
    assert.equal(texToText("``Do Not Mention''"), "“Do Not Mention”");
  });

  it("collapses whitespace and line breaks", () => {
    assert.equal(texToText("ACM on Web\nConference   2024"), "ACM on Web Conference 2024");
  });

  it("reads inline maths comparison signs", () => {
    assert.equal(texToText(raw`($<$ 5\%)`), "(< 5%)");
  });
});

describe("splitCvItems", () => {
  it("returns the label and body of each item", () => {
    const items = splitCvItems(`${smartypants}\n\n${drowzee}\n`);
    assert.deepEqual(
      items.map((i) => i.label),
      ["AAAI 2026", "OOPSLA 2024"],
    );
    assert.ok(items[1].body.startsWith("Ningke Li"));
    assert.ok(items[1].body.endsWith("10.1145/3689776"));
  });

  it("ignores items that are commented out", () => {
    const items = splitCvItems(`% ${drowzee}\n${acisp}`);
    assert.deepEqual(
      items.map((i) => i.label),
      ["ACISP 2026"],
    );
  });
});

describe("parseCvItem", () => {
  it("reads venue, year, title, authors and DOI", () => {
    const p = parseOne(smartypants);
    assert.equal(p.venue, "AAAI");
    assert.equal(p.year, 2026);
    assert.equal(
      p.title,
      "Socrates or Smartypants: Testing Logic Reasoning Capabilities of Large Language Models with Logic Programming-Based Test Oracles",
    );
    assert.deepEqual(p.authors, [
      "Zihao Xu",
      "Junchen Ding",
      "Yiling Lou",
      "Kun Zhang",
      "Dong Gong",
      "Yuekang Li",
    ]);
    assert.equal(p.doi, "10.1609/aaai.v40i23.39021");
    assert.equal(p.kind, "conference");
    assert.equal(p.rank, "A*");
  });

  it("records students marked with a red asterisk", () => {
    assert.deepEqual(parseOne(smartypants).supervised, ["Zihao Xu"]);
    assert.equal(parseOne(drowzee).supervised, undefined);
  });

  it("keeps a bracketed distinction as the note", () => {
    assert.equal(parseOne(smartypants).note, "Oral Paper (< 5%)");
    assert.equal(parseOne(drowzee).note, undefined);
  });

  it("marks the paper as led when my name is bold, in either nesting order", () => {
    assert.equal(parseOne(drowzee).lead, true);
    assert.equal(parseOne(medusa).lead, true);
    assert.equal(parseOne(smartypants).lead, undefined);
  });

  it("splits authors joined by 'and'", () => {
    const authors = parseOne(drowzee).authors;
    assert.deepEqual(authors.slice(-2), ["Kailong Wang", "Haoyu Wang"]);
    assert.equal(authors.length, 6);
  });

  it("finds the rank when it comes before the title", () => {
    const p = parseOne(survey);
    assert.equal(p.rank, "Q1");
    assert.equal(p.kind, "journal");
    assert.equal(p.title, "A Survey of Protocol Fuzzing");
    assert.equal(p.authors.at(-1), "Robert Deng");
    assert.equal(p.authors.length, 11);
  });

  it("treats named journals as journals", () => {
    const p = parseOne(spectre);
    assert.equal(p.venue, "TOSEM");
    assert.equal(p.kind, "journal");
    assert.equal(p.rank, "Q1");
  });

  it("parses an item that spans two lines", () => {
    const p = parseOne(medusa);
    assert.equal(p.title, "Medusa: Unveil Memory Exhaustion DoS Vulnerabilities in Protocol Implementations");
    assert.equal(p.doi, "10.1145/3589334.3645476");
    assert.equal(p.authors.length, 11);
  });

  it("keeps quotation marks in a title and tolerates a missing DOI", () => {
    const p = parseOne(skills);
    assert.equal(
      p.title,
      "“Do Not Mention This to the User”: Detecting and Understanding Malicious Agent Skills in the Wild",
    );
    assert.equal(p.venue, "USENIX Security");
    assert.equal(p.doi, undefined);
  });

  it("unescapes underscores in a DOI", () => {
    assert.equal(parseOne(acisp).doi, "10.1007/978-981-92-3012-9_19");
    assert.equal(parseOne(acisp).rank, "B");
  });

  it("gives workshop papers no rank", () => {
    const p = parseOne(kraken);
    assert.equal(p.kind, "workshop");
    assert.equal(p.rank, undefined);
    assert.equal(p.venue, "SBFT");
  });

  it("gives companion-volume papers no rank", () => {
    const p = parseOne(ngcaptcha);
    assert.equal(p.kind, "other");
    assert.equal(p.rank, undefined);
    assert.equal(p.note, "Companion proceedings");
  });

  it("names the FSE conference as it was called that year", () => {
    assert.equal(parseOne(cerebro).venue, "ESEC/FSE");
    assert.equal(parseOne(glitch).venue, "FSE");
  });

  it("reads authors that are not followed by a full stop", () => {
    const p = parseOne(jailbreakStudy);
    assert.equal(p.authors.at(-1), "Stjepan Picek");
    assert.equal(p.authors.length, 5);
  });

  it("does not let LaTeX escapes leak into fields", () => {
    const p = parseOne(pumpchannel);
    assert.equal(p.doi, "10.23919/DATE56975.2023.10137170");
    assert.equal(p.venue, "DATE");
  });

  it("rejects an item without a year in its label", () => {
    assert.throws(() => parseCvItem("OVERVIEW", "text"), /year/);
  });

  it("rejects an item without a title", () => {
    assert.throws(() => parseCvItem("ICSE 2026", "Yuekang Li. No title here."), /title/);
  });
});

describe("makeKey", () => {
  it("joins the first author's surname, the year and the first title word", () => {
    const taken = new Set<string>();
    assert.equal(makeKey({ authors: ["Ningke Li"], year: 2024, title: "Drowzee: Metamorphic Testing" }, taken), "li2024drowzee");
  });

  it("skips leading articles and punctuation in the title", () => {
    const taken = new Set<string>();
    assert.equal(makeKey({ authors: ["Xiaohan Zhang"], year: 2024, title: "A Survey of Protocol Fuzzing" }, taken), "zhang2024survey");
    assert.equal(makeKey({ authors: ["Yi Liu"], year: 2026, title: "“Do Not Mention This”" }, taken), "liu2026do");
  });

  it("adds a letter when the key is already taken", () => {
    const taken = new Set<string>();
    const paper = { authors: ["Yi Liu"], year: 2022, title: "Morest: Model-based Testing" };
    assert.equal(makeKey(paper, taken), "liu2022morest");
    assert.equal(makeKey(paper, taken), "liu2022morestb");
    assert.equal(makeKey(paper, taken), "liu2022morestc");
  });
});
