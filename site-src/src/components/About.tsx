import { SectionHead } from "./ui";

const Chips = ({ items }: { items: string[] }) => (
  <ul className="tags">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export function About() {
  return (
    <section className="sec wrap" id="about">
      <SectionHead title="Experience, expertise and governance">From business analysis to AI architecture, with governance as part of the design.</SectionHead>
      <div className="trio">
        <article className="glass">
          <h3>Experience</h3>
          <p>
            Business analyst to AI architect, with 10+ years in IT. Led cross-functional teams across the US and Middle East and engaged C-suite stakeholders on AI strategy.
          </p>
          <Chips items={["Financial services", "Consumer goods", "Energy", "Healthcare"]} />
        </article>
        <article className="glass">
          <h3>Expertise</h3>
          <p>
            Agent harness and context engineering, multi-agent orchestration, and enterprise LLM platforms.
          </p>
          <Chips items={["MCP", "A2A", "AWS Bedrock", "Azure OpenAI", "Vertex AI"]} />
        </article>
        <article className="glass">
          <h3>Governance</h3>
          <p>
            Frameworks and controls for agents that have to answer for what they do.
          </p>
          <Chips items={["EU AI Act", "NIST AI RMF", "Human-in-the-loop", "Audit trails", "Agent containment", "Data governance"]} />
        </article>
      </div>
    </section>
  );
}
