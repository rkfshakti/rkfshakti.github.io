import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { Contribution, Line } from "@/content/work";

export function Ext({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True only after hydration, so controls that need JavaScript never appear without it. */
export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

/**
 * Plays an entrance once, when the element is first seen. The prerendered page is fully
 * visible; "armed" (the start state) is only added when motion is allowed.
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return undefined;
    el.classList.add("armed");
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("in");
        seen.disconnect();
      },
      { threshold: 0.2 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [ref]);
}

export function Terminal({ lines, label, replay = 0 }: { lines: Line[]; label: string; replay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  useEffect(() => {
    const el = ref.current;
    if (!el || replay === 0 || reducedMotion()) return;
    el.classList.remove("in");
    el.classList.add("armed");
    void el.offsetWidth; // restart the line animations
    el.classList.add("in");
  }, [replay]);
  return (
    <div ref={ref} className="term" role="group" aria-label={label}>
      <div className="term-bar">
        <i /><i /><i />
        <b>{label}</b>
      </div>
      <div className="term-body">
        {lines.map((line, i) => (
          <span key={line.text} className={`ln ${line.kind}`} style={{ animationDelay: `${i * 0.32}s` }}>
            {line.text}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Organisation logo over its initials. The initials stay if the logo does not load. */
export function OrgMark({ item }: { item: Contribution }) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"wait" | "on" | "fail">("wait");
  useEffect(() => {
    const img = ref.current;
    if (!img) return undefined;
    // The image may have finished before React attached, so check as well as listen.
    if (img.complete) {
      setState(img.naturalWidth > 0 ? "on" : "fail");
      return undefined;
    }
    const on = () => setState("on");
    const fail = () => setState("fail");
    img.addEventListener("load", on);
    img.addEventListener("error", fail);
    return () => {
      img.removeEventListener("load", on);
      img.removeEventListener("error", fail);
    };
  }, []);
  return (
    <i className="mono" aria-hidden="true">
      {item.mark}
      {item.org && state !== "fail" && (
        <img ref={ref} className={state === "on" ? "on" : ""} src={`/img/orgs/${item.org}.png`} alt="" width={40} height={40} />
      )}
    </i>
  );
}

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="head">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
