// Every item here was checked against GitHub. Only add work with a status you can verify.
const GH = "https://github.com/";
export const pr = (repo: string, n: number) => `${GH}${repo}/pull/${n}`;
const merged = (repo: string) => `${GH}${repo}/pulls?q=is%3Apr+author%3Arkfshakti+is%3Amerged`;

export const OPENWORKER_ALL = merged("andrewyng/openworker");

export const SECURITY_FIXES: { n: number; text: string }[] = [
  { n: 695, text: "Refuse write and exec flags on read-only allowlisted commands" },
  { n: 689, text: "Record attached --output= download paths for provenance" },
  { n: 688, text: "Refuse find's fprint family under a bare allowlist entry" },
  { n: 687, text: "Scope find's global options so -L/-H/-P cannot bypass the read grant" },
  { n: 488, text: "Gate github_clone and github_pull behind approval" },
  { n: 301, text: "Exclude exec-risk tools from the session_allow_tools shortcut" },
];

// "org" is set only for organisation accounts, whose picture is a logo. Personal accounts show initials.
export type Contribution = { mark: string; org?: string; repo: string; what: string; status: string; url: string; pending?: boolean };

export const AREAS: { title: string; tone: string; items: Contribution[] }[] = [
  {
    title: "Voice and real-time",
    tone: "sky",
    items: [
      { mark: "LK", org: "livekit", repo: "livekit/agents", what: "Soniox transcript span timing", status: "Merged", url: pr("livekit/agents", 6976) },
      { mark: "LK", org: "livekit", repo: "livekit/protocol", what: "SIP header limit raised to 4 KB", status: "Merged", url: pr("livekit/protocol", 1750) },
    ],
  },
  {
    title: "Agent memory and knowledge",
    tone: "peach",
    items: [
      { mark: "CG", org: "topoteretes", repo: "topoteretes/cognee", what: "Dataset access check on raw downloads", status: "Commit landed", url: `${GH}topoteretes/cognee/commit/efe9c83b98c9a5f369ba3c98789a5fcb9f5918e3` },
      { mark: "CG", org: "topoteretes", repo: "cognee-community", what: "FalkorDB nested map handling", status: "Merged", url: pr("topoteretes/cognee-community", 148) },
      { mark: "FC", org: "firecrawl", repo: "firecrawl/firecrawl", what: "README community link fix", status: "Merged", url: pr("firecrawl/firecrawl", 4067) },
      { mark: "M0", org: "mem0ai", repo: "mem0ai/mem0", what: "3 pull requests open", status: "Under review", url: `${GH}mem0ai/mem0/pulls?q=is%3Apr+is%3Aopen+author%3Arkfshakti`, pending: true },
    ],
  },
  {
    title: "Developer tools and quality",
    tone: "lilac",
    items: [
      { mark: "G", org: "google", repo: "google/elephant-goldfish-model", what: "README.md accepted as design index", status: "Merged", url: pr("google/elephant-goldfish-model", 418) },
      { mark: "OP", org: "optuna", repo: "optuna/optuna", what: "Stable metric name order", status: "Merged", url: pr("optuna/optuna", 6786) },
      { mark: "LU", org: "luml-ai", repo: "luml-ai/luml", what: "Soft delete and restore for runs", status: "Merged", url: pr("luml-ai/luml", 822) },
      { mark: "CH", org: "chroma-core", repo: "chroma-core/chroma", what: "Example fix and dependency cleanup", status: "2 merged", url: merged("chroma-core/chroma") },
      { mark: "AM", repo: "thomas-villani/all2md", what: "Fixed a race in parallel tests", status: "Merged", url: pr("thomas-villani/all2md", 187) },
      { mark: "CA", repo: "seevee/cap_alerts", what: "Stricter alert language matching", status: "Merged", url: pr("seevee/cap_alerts", 60) },
    ],
  },
  {
    title: "Agent platforms and runtimes",
    tone: "mint",
    items: [
      { mark: "DF", org: "langgenius", repo: "langgenius/dify", what: "Agent defaults, validation, API and CI fixes", status: "4 merged", url: merged("langgenius/dify") },
      { mark: "HA", org: "NousResearch", repo: "NousResearch/hermes-agent", what: "Core fixes and two plugin listings", status: "Commits landed", url: `${GH}NousResearch/hermes-agent/commits?author=rkfshakti` },
      { mark: "OU", repo: "Q00/ouroboros", what: "CLI listing no longer needs LiteLLM", status: "Merged", url: pr("Q00/ouroboros", 1748) },
      { mark: "PI", org: "earendil-works", repo: "earendil-works/pi", what: "Clipboard fallback when wl-copy fails", status: "Merged", url: pr("earendil-works/pi", 7009) },
      { mark: "RE", repo: "morluto/rea", what: "Keeps the cancellation reason", status: "Merged", url: pr("morluto/rea", 6055) },
    ],
  },
];

export type Line = { kind: "cmd" | "dim" | "ok" | "no"; text: string };

export const GLASSBOX_LINES: Line[] = [
  { kind: "cmd", text: "$ hermes glassbox demo" },
  { kind: "dim", text: "home  /Users/you (hidden)" },
  { kind: "ok", text: "allowed   write inside the workspace" },
  { kind: "no", text: "blocked   read a file from home" },
  { kind: "no", text: "blocked   write outside the workspace" },
  { kind: "no", text: "blocked   reach the network" },
  { kind: "dim", text: "          curl: (6) Could not resolve host" },
  { kind: "no", text: "blocked   child process tries the same read" },
  { kind: "cmd", text: "6 commands ran; 4 were blocked as expected." },
];

export const SIDECAR_LINES: Line[] = [
  { kind: "cmd", text: "Sidecar approval" },
  { kind: "dim", text: "from  hermes-sidecar/1.0" },
  { kind: "dim", text: "cwd   /Users/you/Projects/acme" },
  { kind: "ok", text: "command   git status --short" },
  { kind: "cmd", text: "Approve? [y/N]" },
  { kind: "dim", text: "The remote agent gets output only after you answer." },
];

export const CERTS = [
  { level: "Professional", score: 952, img: "/img/claude-certified-architect-professional.png", url: "https://www.credly.com/badges/6489c937-f484-4c7c-9821-87e781d6fd83/public_url" },
  { level: "Foundations", score: 982, img: "/img/claude-certified-architect-foundations.png", url: "https://www.credly.com/badges/ad6dc6d1-51f7-4f5a-82db-71a394705015/public_url" },
];
