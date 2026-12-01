import { useCallback, useEffect, useRef, useState } from "react";
import { reducedMotion, useReady } from "./ui";

type Key = "write" | "home" | "out" | "net";
type Try = { key: Key; label: string; allowed: boolean; say: string; spot: [number, number]; wall: "" | "hit-l" | "hit-r" | "hit-t" };

// Glassbox's default rules, as its README describes them.
const TRIES: Try[] = [
  { key: "write", label: "Write in workspace", allowed: true, say: "Allowed: the agent can write inside its workspace.", spot: [50, 77], wall: "" },
  { key: "home", label: "Read your home files", allowed: false, say: "Blocked: the rest of your home folder is hidden. The attempt is recorded.", spot: [34, 59], wall: "hit-l" },
  { key: "out", label: "Write outside", allowed: false, say: "Blocked: nothing outside the workspace changes. The attempt is recorded.", spot: [66, 59], wall: "hit-r" },
  { key: "net", label: "Reach the network", allowed: false, say: "Blocked: the network is off unless you turn it on. The attempt is recorded.", spot: [50, 36], wall: "hit-t" },
];
const REST: [number, number] = [50, 54];
const WAITING = "The agent is waiting inside the box.";

const ICONS = {
  home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10" /><path d="M10 20v-5h4v5" /></>,
  files: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  net: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
};
const Icon = ({ name }: { name: keyof typeof ICONS }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

export function BreakoutLab() {
  const ready = useReady();
  const stage = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const used = useRef(false);
  const [spot, setSpot] = useState(REST);
  const [wall, setWall] = useState<Try["wall"]>("");
  const [wrote, setWrote] = useState(false);
  const [squish, setSquish] = useState(false);
  const [say, setSay] = useState(WAITING);
  const [results, setResults] = useState<Partial<Record<Key, boolean>>>({});
  const [tried, setTried] = useState<Key[]>([]);

  const stop = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const attempt = useCallback((t: Try, byVisitor: boolean) => {
    stop();
    const calm = reducedMotion();
    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, calm ? 0 : ms));
    setWall("");
    setWrote(false);
    setSquish(false);
    if (!calm) setSpot(t.spot);
    later(() => {
      if (t.allowed) setWrote(true);
      else {
        setWall(t.wall);
        setSquish(true);
      }
      setSay(t.say);
      setResults((r) => ({ ...r, [t.key]: t.allowed }));
      if (byVisitor) setTried((list) => (list.includes(t.key) ? list : [...list, t.key]));
    }, 560);
    if (!calm) {
      later(() => {
        setSquish(false);
        if (!t.allowed) setSpot(REST);
      }, 900);
      later(() => setWall(""), 1700);
    }
  }, []);

  // One demonstration when the box first comes into view; it does not count as a visitor's try.
  useEffect(() => {
    const el = stage.current;
    const demo = TRIES[1];
    if (!el || !demo || reducedMotion()) return stop;
    let wait = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        seen.disconnect();
        wait = window.setTimeout(() => {
          if (!used.current) attempt(demo, false);
        }, 900);
      },
      { threshold: 0.5 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      window.clearTimeout(wait);
      stop();
    };
  }, [attempt]);

  const done = tried.length === TRIES.length;

  return (
    <div className="lab">
      <h4>Try to break out</h4>
      <p>Pick what the agent attempts. This illustrates Glassbox's default rules; it is not a live sandbox.</p>
      <div ref={stage} className="stage" aria-hidden="true">
        <div className="thing t-net"><Icon name="net" />Network</div>
        <div className="thing t-home"><Icon name="home" />Your home</div>
        <div className="thing t-out"><Icon name="files" />Other files</div>
        <div className={`box ${wall}`}><span>Glass box</span></div>
        <div className={`thing t-file${wrote ? " wrote" : ""}`}>Workspace</div>
        <div className={`orb${squish ? " squish" : ""}`} style={{ left: `${spot[0]}%`, top: `${spot[1]}%` }}>Agent</div>
      </div>
      {ready ? (
        <>
          <div className="tries">
            {TRIES.map((t) => {
              const r = results[t.key];
              return (
                <button key={t.key} type="button" data-try={t.key} className={r === undefined ? "" : r ? "ok" : "no"} onClick={() => { used.current = true; attempt(t, true); }}>
                  {t.label}
                  <small>{r === undefined ? "" : r ? "Allowed" : "Blocked"}</small>
                </button>
              );
            })}
          </div>
          <output className="verdict" aria-live="polite">
            {done ? "All four tried: one allowed, three blocked. Those are the Glassbox defaults." : say}
          </output>
          <div className="progress">
            <div className="meter" aria-hidden="true"><i style={{ width: `${(tried.length / TRIES.length) * 100}%` }} /></div>
            <span>{tried.length} of {TRIES.length} tried</span>
          </div>
        </>
      ) : (
        <ul className="rules">
          <li>Allowed: writing inside the workspace.</li>
          <li>Blocked by default: reading your home folder, writing outside the workspace and reaching the network.</li>
        </ul>
      )}
    </div>
  );
}
