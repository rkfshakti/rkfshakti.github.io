import { useRef } from "react";
import { CONTACT_EMAIL, DISCORD, GITHUB, LINKEDIN, MAILTO, X_URL } from "@/content/site";
import { CERTS } from "@/content/work";
import { Ext, useReveal } from "./ui";

const SOCIALS: [string, string][] = [
  ["LinkedIn", LINKEDIN],
  ["GitHub", GITHUB],
  ["X", X_URL],
  ["Sponsor", "https://github.com/sponsors/rkfshakti"],
];

/** Closing block: headline, certifications, photo deck and every way to get in touch. */
export function Contact() {
  const deck = useRef<HTMLElement>(null);
  useReveal(deck);
  return (
    <section className="finale" id="contact">
      <div className="wrap">
        <div className="copy">
          <p className="role">Agentic AI Architect</p>
          <h2 className="mega">
            <span>Agents that act.</span> <span>Guardrails that hold.</span>
          </h2>
          <p className="trust">Ethics by design. Trust you can audit. Built for the enterprise.</p>
          <p className="lead">
            I'm Shakti Prasad Mohapatra. I design enterprise-grade agents with containment, approval and audit built in. 10+ years in IT. Open to architecture engagements and enterprise AI strategy.
          </p>
          <a className="btn" href={MAILTO}>Discuss a role</a>
          <p className="ids">
            <span>{CONTACT_EMAIL}</span>
            <span>Discord: <span className="pick">{DISCORD}</span></span>
          </p>
          <div className="certs">
            {CERTS.map((c) => (
              <Ext key={c.level} href={c.url} className="cert">
                <img src={c.img} width={40} height={40} alt="" />
                <span>
                  <b>Claude Certified Architect, {c.level}</b>
                  <small>Score {c.score}. Verify on Credly</small>
                </span>
              </Ext>
            ))}
          </div>
          <ul className="socials">
            {SOCIALS.map(([label, url]) => (
              <li key={label}><Ext href={url}>{label}</Ext></li>
            ))}
          </ul>
        </div>
        {/* The cards behind the photo fan out the first time the deck is seen. */}
        <figure ref={deck} className="deck">
          <span className="back b1" aria-hidden="true" />
          <span className="back b2" aria-hidden="true" />
          <span className="back b3" aria-hidden="true" />
          <span className="face">
            <img
              src="/img/portrait-900.webp"
              srcSet="/img/portrait-520.webp 520w, /img/portrait-900.webp 900w"
              sizes="(max-width: 860px) 75vw, 30rem"
              width={900}
              height={1239}
              alt="Shakti Prasad Mohapatra in graduation robes"
              loading="lazy"
            />
          </span>
          <span className="sticker">Hey, I'm Shakti</span>
          <figcaption>
            <b>MBA, Liverpool Business School</b>
            <small>Liverpool John Moores University</small>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
