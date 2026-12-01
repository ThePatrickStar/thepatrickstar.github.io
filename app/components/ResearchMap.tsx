import { Link } from "react-router";

interface Work {
  /** Key of the paper in publications.json. */
  key: string;
  label: string;
}

interface Layer {
  language: string;
  name: string;
  summary: string;
  works: Work[];
}

/** An agent's behaviour is decided in three places. Each column lists my work on one of them. */
const layers: Layer[] = [
  {
    language: "Natural language",
    name: "Prompts and reasoning",
    summary: "What the model is told, and whether its answers follow from the facts.",
    works: [
      { key: "li2024drowzee", label: "Drowzee: testing for hallucinated facts" },
      { key: "xu2026smartypants", label: "SmartyPants: testing logical reasoning" },
    ],
  },
  {
    language: "Where the two meet",
    name: "Model calls",
    summary: "Code hands text to the model and acts on what comes back.",
    works: [{ key: "xu2026reachability", label: "Following untrusted data through a model call" }],
  },
  {
    language: "Programming language",
    name: "Code",
    summary: "The tools an agent can run, and the checks around them.",
    works: [
      { key: "li2026saf", label: "SAF: static analysis that agents can drive" },
      { key: "kan2026specguru", label: "SpecGuru: specifications for library code" },
    ],
  },
];

const wholeAgent: Work[] = [
  { key: "xu2026complexity", label: "Measuring complexity across prompts and code" },
  { key: "liu2026maliciousskills", label: "Malicious agent skills in the wild" },
  { key: "chen2026credentials", label: "How agent skills leak credentials" },
  { key: "song2026help", label: "How models use tools offered through MCP" },
];

function Works({ works }: { works: Work[] }) {
  return (
    <ul className="map-works">
      {works.map((work) => (
        <li key={work.key}>
          <Link to={`/publications/#${work.key}`}>{work.label}</Link>
        </li>
      ))}
    </ul>
  );
}

export function ResearchMap() {
  return (
    <figure className="map">
      <div className="map-layers">
        {layers.map((layer) => (
          <div className="map-layer" key={layer.name}>
            <span className="meta">{layer.language}</span>
            <h3>{layer.name}</h3>
            <p>{layer.summary}</p>
            <Works works={layer.works} />
          </div>
        ))}
      </div>
      <div className="map-whole">
        <span className="meta">All three together</span>
        <h3>The whole agent</h3>
        <Works works={wholeAgent} />
      </div>
      <figcaption className="note">
        Where an agent’s behaviour is decided, and my work on each part. These are separate pieces of work, not yet
        one integrated tool.
      </figcaption>
    </figure>
  );
}
