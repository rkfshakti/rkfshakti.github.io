import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL, GITHUB, LINKEDIN } from "@/content/site";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Flagship } from "@/components/Flagship";
import { Header } from "@/components/Header";
import { OpenSource } from "@/components/OpenSource";

const TITLE = "Shakti Prasad Mohapatra | Agentic AI Architect";
const DESC =
  "Agents that act. Guardrails that hold. Agentic AI Architect, Claude Certified Architect (Professional and Foundations), with merged security fixes in openworker.";
const OG = `${SITE_URL}og-image.png`;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "author", content: "Shakti Prasad Mohapatra" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG },
      { name: "twitter:site", content: "@onemohapatra" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Shakti Prasad Mohapatra",
          jobTitle: "Agentic AI Architect",
          url: SITE_URL,
          image: "https://github.com/rkfshakti.png?size=512",
          sameAs: [GITHUB, LINKEDIN],
        }),
      },
    ],
  }),
});

// Each section is one component: moving a block means moving one line here.
function Index() {
  return (
    <div id="page">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <h1 className="sr">Shakti Prasad Mohapatra, Agentic AI Architect</h1>
        <Flagship />
        <OpenSource />
        <About />
        <Contact />
      </main>
      <footer>© Shakti Prasad Mohapatra</footer>
    </div>
  );
}
