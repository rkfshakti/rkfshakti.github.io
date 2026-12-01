import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { CONTACT_EMAIL, MAILTO, SITE_URL, GITHUB, LINKEDIN, X_URL, DISCORD } from "@/content/site";

const TITLE = "Shakti Prasad Mohapatra | Agentic AI & GenAI Architect";
const DESC =
  "Agentic AI architect focused on agent safety. Claude Certified Architect (Professional and Foundations), with merged security fixes in the open-source openworker project.";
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
          jobTitle: "Agentic AI & GenAI Architect",
          url: SITE_URL,
          image: "https://github.com/rkfshakti.png?size=512",
          sameAs: [GITHUB, LINKEDIN],
        }),
      },
    ],
  }),
});

const NAV = [
  ["Certifications", "#certifications"],
  ["Case studies", "#work"],
  ["Experience", "#experience"],
  ["Consulting", "#consulting"],
  ["Contact", "#contact"],
] as const;

const OW = "https://github.com/andrewyng/openworker/pull/";
const SEC_FIXES: [string, number][] = [
  ["Refuse write/exec flags on read-only allowlisted commands", 695],
  ["Record attached --output= download paths for provenance", 689],
  ["Refuse find's fprint family under a bare allowlist entry", 688],
  ["Scope find's global options so -L/-H/-P cannot bypass the read grant", 687],
  ["Gate github_clone and github_pull behind approval", 488],
  ["Exclude exec-risk tools from the session_allow_tools shortcut", 301],
];

const MORE: { repo: string; items: [string, number][] }[] = [
  {
    repo: "langgenius/dify",
    items: [
      ["Agent node model defaults", 39590],
      ["Email validation", 39320],
      ["400 instead of 500 for a missing audio file field", 39322],
      ["CI timing fix", 45270],
    ],
  },
  { repo: "livekit/agents", items: [["Soniox transcript span timing", 6976]] },
  { repo: "livekit/protocol", items: [["SIP header value cap raised to 4 KB", 1750]] },
  { repo: "morluto/rea", items: [["Preserve asset catalog cancellation reason", 6055]] },
  { repo: "optuna/optuna", items: [["Preserve metric_names order", 6786]] },
  { repo: "luml-ai/luml", items: [["Soft-delete and restore for runs", 822]] },
  { repo: "earendil-works/pi", items: [["Handle wl-copy failure with xclip fallback", 7009]] },
  { repo: "google/elephant-goldfish-model", items: [["Accept README.md as design index", 418]] },
  {
    repo: "chroma-core/chroma",
    items: [
      ["Gemini example fix", 7468],
      ["Unused dependency removal", 7467],
    ],
  },
];

const CERTS = [
  {
    name: "Claude Certified Architect - Professional",
    score: 952,
    issued: "1 Dec 2026",
    expires: "1 Dec 2027",
    badgeId: "6489c937-f484-4c7c-9821-87e781d6fd83",
    url: "https://www.credly.com/badges/6489c937-f484-4c7c-9821-87e781d6fd83/public_url",
  },
  {
    name: "Claude Certified Architect - Foundations",
    score: 982,
    issued: "6 Sep 2026",
    expires: "6 Sep 2027",
    badgeId: "ad6dc6d1-51f7-4f5a-82db-71a394705015",
    url: "https://www.credly.com/badges/ad6dc6d1-51f7-4f5a-82db-71a394705015/public_url",
  },
];

const link = "underline decoration-primary/60 underline-offset-4 hover:decoration-primary hover:text-primary";
const quiet = `text-sm text-muted-foreground ${link}`;

function Ext({ href, children, className = link }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function PrimaryButton({ children }: { children: ReactNode }) {
  return (
    <a
      href={MAILTO}
      className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
    >
      {children}
    </a>
  );
}

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      {eyebrow && <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>}
      <h2 className="mb-8 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function CaseStudy({
  n, title, repo, summary, evidence,
}: { n: number; title: string; repo: string; summary: ReactNode; evidence: ReactNode }) {
  return (
    <article className="rounded-lg border border-border bg-card p-6 sm:p-8">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">Case study {n} of 3</p>
      <h3 className="font-serif text-2xl font-semibold">{title}</h3>
      <p className="mt-1 font-mono text-sm text-muted-foreground">
        <Ext href={repo} className={quiet}>{repo.replace("https://", "")}</Ext>
      </p>
      <div className="mt-5 max-w-prose leading-relaxed">{summary}</div>
      <div className="mt-6 rounded-md bg-muted p-4 text-sm">
        <p className="mb-2 font-medium">Evidence</p>
        {evidence}
      </div>
    </article>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-card focus:px-3 focus:py-2">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-serif text-lg font-semibold">Shakti Mohapatra</a>
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex gap-6 text-sm">
              {NAV.map(([l, h]) => (
                <li key={h}><a href={h} className="text-muted-foreground hover:text-primary">{l}</a></li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="rounded-md border border-border px-3 py-1.5 text-sm sm:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border sm:hidden">
            <ul className="mx-auto max-w-4xl px-5 py-2">
              {NAV.map(([l, h]) => (
                <li key={h}>
                  <a href={h} onClick={() => setOpen(false)} className="block py-2.5">{l}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main" className="mx-auto max-w-4xl px-5">
        <section id="top" className="py-20 sm:py-28">
          <p className="font-mono text-sm text-primary">Agentic AI / GenAI Architect · 10+ years in IT</p>
          <h1 className="mt-4 font-serif text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Shakti Prasad Mohapatra
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground sm:text-2xl">
            Agentic AI architect focused on agent safety.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <PrimaryButton>Discuss a role</PrimaryButton>
            <a href="#certifications" className={quiet}>Certifications</a>
            <Ext href={GITHUB} className={quiet}>GitHub</Ext>
          </div>
        </section>

        <Section id="certifications" eyebrow="Issued by Anthropic" title="Certifications">
          <div className="grid gap-4 sm:grid-cols-2">
            {CERTS.map((c) => (
              <article key={c.name} className="rounded-lg border border-border bg-card p-6">
                {/* Same frame Credly's embed.js would create, without running their script on this page. */}
                <iframe
                  src={`https://www.credly.com/embedded_badge/${c.badgeId}`}
                  title={`${c.name} badge on Credly`}
                  width={150}
                  height={270}
                  loading="lazy"
                  className="mx-auto mb-4 block border-0"
                />
                <h3 className="font-serif text-xl font-semibold">{c.name}</h3>
                <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  <dt className="text-muted-foreground">Score</dt><dd className="font-mono font-semibold">{c.score}</dd>
                  <dt className="text-muted-foreground">Issued</dt><dd>{c.issued}</dd>
                  <dt className="text-muted-foreground">Expires</dt><dd>{c.expires}</dd>
                  <dt className="text-muted-foreground">Issued to</dt><dd>Shakti Mohapatra</dd>
                </dl>
                <p className="mt-4"><Ext href={c.url} className={quiet}>Verify on Credly</Ext></p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="work" eyebrow="Agent safety in practice" title="Case studies">
          <div className="space-y-6">
            <CaseStudy
              n={1}
              title="Glassbox"
              repo="https://github.com/rkfshakti/hermes-glassbox"
              summary={<>
                <p>A contained, auditable macOS terminal backend for Hermes Agent.</p>
                <p className="mt-3">Agent commands run inside a generated Seatbelt profile: the workspace is writable, the rest of home is hidden, network is off by default, and blocked attempts are written to an audit log.</p>
              </>}
              evidence={<p>Plugin catalog entry merged into NousResearch/hermes-agent: <Ext href="https://github.com/NousResearch/hermes-agent/pull/153483">PR #153483</Ext></p>}
            />
            <CaseStudy
              n={2}
              title="openworker security work"
              repo="https://github.com/andrewyng/openworker"
              summary={<p>10 merged pull requests to andrewyng/openworker, including 6 security fixes.</p>}
              evidence={<>
                <ul className="space-y-1.5">
                  {SEC_FIXES.map(([t, n]) => (
                    <li key={n} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-2">
                      <Ext href={`${OW}${n}`} className={`font-mono ${link}`}>#{n}</Ext>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3"><Ext href="https://github.com/andrewyng/openworker/pulls?q=is%3Apr+author%3Arkfshakti+is%3Amerged">All merged pull requests</Ext></p>
              </>}
            />
            <CaseStudy
              n={3}
              title="Sidecar"
              repo="https://github.com/rkfshakti/hermes-sidecar"
              summary={<p>Remote brain, local hands: a remote Hermes keeps skills and memory while terminal commands run on the user's laptop. By default, anything with side effects waits for local approval, and decisions are recorded in a local audit log.</p>}
              evidence={<p>Catalog entry merged into NousResearch/hermes-agent: <Ext href="https://github.com/NousResearch/hermes-agent/pull/153541">PR #153541</Ext></p>}
            />
          </div>

          <details className="mt-8 rounded-lg border border-border bg-card">
            <summary className="flex items-center gap-3 p-5 font-medium">
              <span className="chev inline-block transition-transform" aria-hidden>›</span>
              More merged work
            </summary>
            <div className="space-y-5 border-t border-border p-5 text-sm">
              {MORE.map((r) => (
                <div key={r.repo}>
                  <p className="font-mono font-medium">{r.repo}</p>
                  <ul className="mt-1 space-y-1">
                    {r.items.map(([t, n]) => (
                      <li key={n}>{t} (<Ext href={`https://github.com/${r.repo}/pull/${n}`} className={`font-mono ${link}`}>#{n}</Ext>)</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="font-mono font-medium">NousResearch/hermes-agent</p>
                <ul className="mt-1 space-y-1">
                  <li>fix(title): disable Gemini thinking tokens to prevent max_tokens starvation</li>
                  <li>fix(state): live-turn guard for prune and delete</li>
                </ul>
                <p className="mt-1"><Ext href="https://github.com/NousResearch/hermes-agent/commits?author=rkfshakti">Authored commits</Ext></p>
              </div>
            </div>
          </details>
        </Section>

        <Section id="experience" title="Experience and expertise">
          <div className="grid gap-10 sm:grid-cols-2">
            <ul className="space-y-3 leading-relaxed">
              <li>Business analyst to AI architect, with 10+ years in IT</li>
              <li>Led cross-functional teams across the US and Middle East</li>
              <li>C-suite AI strategy</li>
              <li>Financial services, consumer goods, energy, healthcare</li>
              <li>MBA, Liverpool Business School, UK</li>
            </ul>
            <dl className="space-y-4">
              {[
                ["Agent engineering", "Agent harness and context engineering"],
                ["Orchestration", "Multi-agent orchestration (MCP, A2A)"],
                ["LLM platforms", "AWS Bedrock, Azure OpenAI, Vertex AI"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <details className="mt-10 rounded-lg border border-border bg-card">
            <summary className="flex items-center gap-3 p-5 font-medium">
              <span className="chev inline-block transition-transform" aria-hidden>›</span>
              Governance
            </summary>
            <ul className="grid gap-2 border-t border-border p-5 text-sm sm:grid-cols-2">
              {["EU AI Act", "NIST AI RMF", "ISO/IEC 42001", "Human-in-the-loop", "Audit trails", "Agent containment", "Data governance"].map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </details>
        </Section>

        <Section id="consulting" title="Consulting">
          <p className="max-w-prose text-lg leading-relaxed">
            Open to architecture engagements and enterprise AI strategy.
          </p>
        </Section>

        <section id="contact" className="scroll-mt-20 border-t border-border py-20 text-center sm:py-28">
          <p className="mx-auto max-w-2xl font-serif text-2xl leading-snug sm:text-3xl">
            Claude Certified Architect, Professional and Foundations, with 6 merged security fixes in openworker.
          </p>
          <div className="mt-10"><PrimaryButton>Discuss a role</PrimaryButton></div>
          <p className="mt-3 text-sm text-muted-foreground">{CONTACT_EMAIL}</p>
          <p className="mt-1 text-sm text-muted-foreground">Discord: <span className="select-all">{DISCORD}</span></p>
          <p className="mt-8 flex justify-center gap-6">
            <Ext href={LINKEDIN} className={quiet}>LinkedIn</Ext>
            <Ext href={GITHUB} className={quiet}>GitHub</Ext>
            <Ext href={X_URL} className={quiet}>X</Ext>
            <Ext href="https://github.com/sponsors/rkfshakti" className={quiet}>Sponsor</Ext>
          </p>
        </section>
      </main>
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © Shakti Prasad Mohapatra
      </footer>
    </div>
  );
}
