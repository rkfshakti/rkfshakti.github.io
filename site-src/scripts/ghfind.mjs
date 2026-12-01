// Runs before every build: refreshes the ghfind snapshot the page shows.
// If ghfind is unreachable or returns something unexpected, the saved snapshot is kept.
import { writeFile } from "node:fs/promises";

const OUT = new URL("../src/content/ghfind.json", import.meta.url);
const API = "https://ghfind.com/api/score/rkfshakti";
const num = (v, max) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= max;

try {
  const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const d = await res.json();
  const s = d.sub_scores ?? {};
  const p = d.percentile ?? {};
  const dims = [
    ["Contribution quality", s.contribution_quality, 27],
    ["Ecosystem impact", s.ecosystem_impact, 20],
    ["Original and led projects", s.original_project_quality, 18],
    ["Activity authenticity", s.activity_authenticity, 17],
  ];
  const date = new Date(d.scanned_at);
  const ok = num(d.final_score, 100) && dims.every(([, v, max]) => num(v, max)) && num(p.beat, 100) && num(p.total, 1e9) && !Number.isNaN(date.getTime());
  if (!ok) throw new Error("unexpected response shape");
  const snapshot = {
    score: Math.round(d.final_score * 10) / 10,
    beat: p.beat,
    total: p.total,
    asOf: date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
    dims: dims.map(([label, value, max]) => ({ label, value, max })),
  };
  await writeFile(OUT, `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log(`ghfind: ${snapshot.score} (scanned ${snapshot.asOf})`);
} catch (error) {
  console.warn(`ghfind: keeping the saved snapshot (${error.message})`);
}
