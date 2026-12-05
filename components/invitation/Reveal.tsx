"use client";

import { useEffect, useRef } from "react";

/**
 * A 9:16 card that gets the class "is-in" the first time it scrolls into view.
 * Children marked .rv (with --d for a stagger step) animate in from CSS.
 */
export function Card({
  children,
  className = "",
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} aria-label={label} className={`iv-card ${className}`}>
      <Frame />
      <div className="iv-card-body">{children}</div>
    </section>
  );
}

/** The printed double gold rule with a flourish in each corner. */
function Frame() {
  return (
    <div className="iv-frame" aria-hidden>
      {(["tl", "tr", "bl", "br"] as const).map((c) => (
        <svg key={c} className={`iv-corner iv-corner-${c}`} viewBox="0 0 60 60">
          <path
            d="M4 56 V14 Q4 4 14 4 H56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M10 56 V20 Q10 10 20 10 H56"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <path
            d="M14 14 C22 14 26 18 26 26 C26 18 30 14 38 14 C30 14 26 10 26 2 M14 14 C14 22 18 26 26 26 C18 26 14 30 14 38"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="14" cy="14" r="2.2" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

/** A small gold divider: line, lotus bud, line. */
export function Divider() {
  return (
    <svg className="iv-divider" viewBox="0 0 200 20" aria-hidden>
      <line x1="10" y1="10" x2="82" y2="10" stroke="currentColor" strokeWidth="0.8" />
      <line x1="118" y1="10" x2="190" y2="10" stroke="currentColor" strokeWidth="0.8" />
      <path
        d="M100 2 C94 8 94 14 100 18 C106 14 106 8 100 2 Z M100 18 C92 16 86 12 84 8 C90 8 96 12 100 18 Z M100 18 C108 16 114 12 116 8 C110 8 104 12 100 18 Z"
        fill="currentColor"
      />
      <circle cx="10" cy="10" r="1.6" fill="currentColor" />
      <circle cx="190" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}
