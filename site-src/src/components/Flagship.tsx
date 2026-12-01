import { useState } from "react";
import { GLASSBOX_LINES, OPENWORKER_ALL, SECURITY_FIXES, SIDECAR_LINES, pr, type Line } from "@/content/work";
import { BreakoutLab } from "./BreakoutLab";
import { Ext, SectionHead, Terminal, useReady } from "./ui";

const MARKET = "https://hermes-agent.nousresearch.com/marketplace/";

function Replayable({ lines, label, children }: { lines: Line[]; label: string; children: React.ReactNode }) {
  const [replay, setReplay] = useState(0);
  const ready = useReady();
  return (
    <>
      <Terminal lines={lines} label={label} replay={replay} />
      <div className="acts">
        {ready && <button type="button" className="ghost" aria-label={`Replay ${label}`} onClick={() => setReplay((n) => n + 1)}>Replay</button>}
        {children}
      </div>
    </>
  );
}

const links = (repo: string, slug: string) => (
  <>
    <Ext href={`https://github.com/rkfshakti/${repo}`}>View code</Ext>
    <Ext href={`${MARKET}${slug}`}>Catalog listing</Ext>
  </>
);

export function Flagship() {
  return (
    <section className="sec wrap" id="work">
      <SectionHead title="Flagship plugins available in the Marketplace">
        Both are listed in the official Hermes Marketplace. Both were built for Nous Research's Hermes Agent Plugin Hackathon, which drew nearly 1,000 submitters.
      </SectionHead>

      <article className="glass feature">
        <div className="feature-text">
          <h3>Glassbox</h3>
          <p className="just">
            Agent commands run inside a macOS Seatbelt sandbox. The workspace stays writable, the rest of home disappears, the network is off unless you turn it on, and blocked attempts are recorded.
          </p>
          <Replayable lines={GLASSBOX_LINES} label="Glassbox demo">{links("hermes-glassbox", "glassbox")}</Replayable>
        </div>
        <BreakoutLab />
      </article>

      <article className="glass flag">
        <div>
          <h3>Sidecar</h3>
          <p className="just">
            Remote brain, local hands. A remote Hermes keeps skills and memory while commands run on your laptop. By default, anything with side effects waits for your approval.
          </p>
        </div>
        <div><Replayable lines={SIDECAR_LINES} label="Sidecar prompt">{links("hermes-sidecar", "sidecar")}</Replayable></div>
      </article>

      <article className="glass ow">
        <div className="ow-sum">
          <p className="big">{SECURITY_FIXES.length}</p>
          <h3>security fixes merged into andrewyng/openworker</h3>
          <p className="note">Part of 10 merged pull requests. <Ext href={OPENWORKER_ALL}>See all 10</Ext></p>
        </div>
        <ul className="fixes">
          {SECURITY_FIXES.map((f) => (
            <li key={f.n}>
              <Ext href={pr("andrewyng/openworker", f.n)}>
                <b>#{f.n}</b>
                <span>{f.text}</span>
              </Ext>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
