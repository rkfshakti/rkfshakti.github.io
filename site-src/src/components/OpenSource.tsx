import { useRef } from "react";
import ghfind from "@/content/ghfind.json";
import { AREAS } from "@/content/work";
import { Ext, OrgMark, SectionHead, useReveal } from "./ui";

export function OpenSource() {
  const pulse = useRef<HTMLDivElement>(null);
  useReveal(pulse);
  return (
    <section className="clayzone" id="open-source">
      <div className="wrap">
        <SectionHead title="Active in open source">Grouped by the part of the agent stack. Each item shows its status.</SectionHead>

        <div ref={pulse} className="clay pulse">
          <div className="pulse-score">
            <p className="score">{ghfind.score.toFixed(1)}</p>
            <p>
              <b>ghfind score out of 100</b>
              <br />
              Ahead of {ghfind.beat}% of {ghfind.total.toLocaleString("en-US")} scored developers
            </p>
            <p className="note">
              ghfind scan of {ghfind.asOf}. Selected measures. <Ext href="https://ghfind.com/en/u/rkfshakti">See the full report</Ext>
            </p>
          </div>
          <ul className="columns">
            {ghfind.dims.map((d, i) => (
              <li key={d.label}>
                <div className="tube">
                  <i style={{ height: `${(d.value / d.max) * 100}%`, transitionDelay: `${i * 0.12}s` }} />
                </div>
                <b>{d.value}<small> / {d.max}</small></b>
                <span>{d.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="areas">
          {AREAS.map((area) => (
            <section key={area.title} className={`clay area ${area.tone}`}>
              <h3>{area.title}</h3>
              <ul>
                {area.items.map((item) => (
                  <li key={item.repo}>
                    <Ext href={item.url} className="row">
                      <OrgMark item={item} />
                      <span>
                        <b>{item.repo}</b>
                        <small>{item.what}</small>
                      </span>
                      <em className={item.pending ? "review" : "done"}>{item.status}</em>
                    </Ext>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
