import { PromptSwitch } from "../components/PromptSwitch.tsx";
import { PublicationItem } from "../components/PublicationItem.tsx";
import { ResearchMap } from "../components/ResearchMap.tsx";
import { grants, tools } from "../content/profile.ts";
import { publicationsByKey, representativeKeys } from "../content/publications.ts";
import { pageMeta } from "../lib/seo.ts";
import { THEME_LABELS, type Theme } from "../lib/types.ts";

export function meta() {
  return pageMeta({
    title: "Research",
    description:
      "Yuekang Li's research: analysing AI agents across prompts and code, testing and securing large language models, and fuzzing and program analysis.",
    path: "/research/",
  });
}

function ThemeHeading({ theme }: { theme: Theme }) {
  return (
    <h2 id={theme}>
      <span className="swatch heading-swatch" data-theme={theme} aria-hidden="true" />
      {THEME_LABELS[theme]}
    </h2>
  );
}

function Papers({ keys }: { keys: string[] }) {
  return (
    <>
      <h3 className="papers-title">Representative papers</h3>
      <ol className="full rows rows--loose">
        {publicationsByKey(keys).map((pub) => (
          <PublicationItem key={pub.key} pub={pub} showYear />
        ))}
      </ol>
    </>
  );
}

export default function Research() {
  return (
    <main id="main" className="page cols">
      <div className="page-head">
        <h1>Research</h1>
        <p className="lede">
          My current work is program analysis for AI agents: finding defects and vulnerabilities in software whose
          behaviour is written partly in code and partly in prompts. It stands on two earlier lines of work, in
          testing and securing language models and in fuzzing.
        </p>
      </div>

      <section className="section full cols" aria-labelledby="agents">
        <ThemeHeading theme="agents" />
        <div className="prose">
          <p>
            AI agents run commands, edit code and use online accounts on people’s behalf. Much of what an agent does
            is decided by natural-language instructions in prompts, which a language model interprets as the agent
            runs. Its code decides the rest. Program analysis was designed for code, so the logic written in prompts
            falls outside its view.
          </p>
        </div>
        <PromptSwitch />
        <div className="prose">
          <p>
            My work begins to close that gap. SAF is a static analysis framework that AI coding agents can
            drive, and it also runs in the browser. With my PhD student, I built a reachability model that carries
            taint analysis, the tracking of untrusted data, through calls to a language model, and metrics for the
            complexity of logic written in prompts.
          </p>
          <p>
            With collaborators I studied agent skills, which package instructions with helper scripts. In skills
            confirmed as malicious, 84.2% of the vulnerabilities sat in the natural-language file. Of the credential
            leaks we found, 76.3% could be detected only by analysing the instructions and the code together.
          </p>
        </div>
        <ResearchMap />
        <Papers keys={representativeKeys.agents} />
      </section>

      <section className="section section--major full cols" aria-labelledby="ai">
        <ThemeHeading theme="ai" />
        <div className="prose">
          <p>
            Agents are built on language models, and I came to them through the models. When language models began
            to be built into software, I turned testing and security analysis on them.
            With collaborators, I found that 31 of 36 deployed LLM applications were open to prompt injection, in
            which crafted text overrides an application’s instructions. Ten vendors, including Notion, confirmed the
            findings. MASTERKEY automated jailbreaks of commercial chatbots, which are prompts that make a model
            ignore its safety rules. A study of LLM frameworks that I co-authored led to 13 CVEs for remote code
            execution, six of them rated 9.8 out of 10, and I co-presented it at Black Hat Asia 2024. PentestGPT is an
            early LLM agent for penetration testing.
          </p>
          <p>
            I also test what models say. Drowzee combines logic programming with metamorphic testing to catch answers
            that contradict known facts. SmartyPants, led by my PhD student, extends the method to faulty reasoning
            and was an oral presentation at AAAI 2026.
          </p>
          <p>
            In 2025 Anthropic awarded me two security bounties through its safety programme on HackerOne, for
            jailbreaks of its models.
          </p>
        </div>
        <Papers keys={representativeKeys.ai} />
      </section>

      <section className="section section--major full cols" aria-labelledby="fuzzing">
        <ThemeHeading theme="fuzzing" />
        <div className="prose">
          <p>
            Fuzzing is where I started. A fuzzer tests a program by running it on huge numbers of automatically
            generated inputs. Fuzzers tend to
            stall when a program checks its input for specific values, and they are hard to aim at one piece of code.
            My early work took on both problems. Steelix tracks program state so that a fuzzer can get past such
            checks in binaries, and Cerebro chooses which inputs to try next by weighing the complexity of the code
            they reach. With colleagues I built Hawkeye and WindRanger, directed fuzzers that steer testing towards
            chosen code, and MemLock, a fuzzer guided by memory usage.
          </p>
          <p>
            Later work carries these ideas to firmware, network protocols, Windows drivers and library APIs. It also
            uses fuzzing and language models to write the specifications that a static analyser needs when it meets
            library code without source (Spectre and SpecGuru). Fuzzers I co-developed won the code coverage prize at
            the SBFT fuzzing tool competition in 2023 and the competition itself in 2025.
          </p>
          <p>
            My ARC DECRA project, <em>Explainable Fuzz Testing for Software Vulnerability Detection</em>, studies why
            fuzzers succeed or fail. A method for generating fuzzing harnesses that I co-invented at the
            Continental-NTU Corporate Lab is published as US patent application{" "}
            <a href="https://patents.google.com/patent/US20260003772A1/en">US 2026/0003772 A1</a>.
          </p>
        </div>
        <Papers keys={representativeKeys.fuzzing} />
      </section>

      <section className="section section--major full cols" aria-labelledby="tools-title">
        <h2 id="tools-title">Open-source tools</h2>
        <ul className="full rows rows--loose">
          {tools.map((tool) => (
            <li className="row" key={tool.name}>
              <span className="row-when meta">{tool.name}</span>
              <div className="row-what">
                <p className="item-title">{tool.summary}</p>
                <ul className="inline-links">
                  {tool.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section full cols" aria-labelledby="funding">
        <h2 id="funding">Funding</h2>
        <ul className="full rows rows--loose">
          {grants.map((grant) => (
            <li className="row" key={grant.title}>
              <span className="row-when meta">{grant.when}</span>
              <div className="row-what">
                <p className="item-title">{grant.title}</p>
                <p className="item-detail">{grant.funder}</p>
                <p className="item-meta meta">
                  {grant.role} · {grant.amount}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
