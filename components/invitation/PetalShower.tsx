"use client";

import { createPortal } from "react-dom";

const COUNT = 42;
/** The last petal lands at about this many ms; the layer is removed just after. */
export const PETAL_LIFETIME = 7400;

type Petal = {
  kind: "rose" | "lotus";
  left: number;
  size: number;
  delay: number;
  dur: number;
  sway: number;
  spin: number;
  hue: number;
};

// Seeded so the shower looks the same on every visit and SSR stays predictable.
function makePetals(): Petal[] {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: COUNT }, (_, i) => {
    const dur = 4300 + rnd() * 1700;
    return {
      kind: i % 3 === 0 ? "lotus" : "rose",
      left: rnd() * 100,
      size: 14 + rnd() * 14,
      // The first dozen start at once; the rest follow over ~1.6s.
      delay: i < 12 ? rnd() * 150 : rnd() * 1600,
      dur,
      sway: (rnd() - 0.5) * 120,
      spin: 240 + rnd() * 480,
      hue: Math.round(rnd() * 3),
    };
  });
}

const PETALS = makePetals();
const ROSE = ["#b3123c", "#d4264f", "#e0457b", "#9e0f30"];
const LOTUS = ["#f7c6d4", "#f4b3c7", "#fbe3ea", "#f0a5bd"];

/** Rose and lotus petals falling over the whole screen. Mount it to start; unmount after PETAL_LIFETIME. */
export function PetalShower() {
  // Portal to <body>: the cards use CSS containment, which would trap position:fixed.
  return createPortal(
    <div className="iv-petals" aria-hidden>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="iv-petal"
          style={
            {
              left: `${p.left}%`,
              "--size": `${p.size}px`,
              "--delay": `${p.delay}ms`,
              "--dur": `${p.dur}ms`,
              "--sway": `${p.sway}px`,
              "--spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          <span className="iv-petal-inner">
            {p.kind === "rose" ? <RosePetal colour={ROSE[p.hue]} /> : <LotusPetal colour={LOTUS[p.hue]} />}
          </span>
        </span>
      ))}
    </div>,
    document.body,
  );
}

function RosePetal({ colour }: { colour: string }) {
  return (
    <svg viewBox="0 0 40 40">
      <path
        d="M20 38 C6 30 2 18 6 9 C9 3 16 2 20 8 C24 2 31 3 34 9 C38 18 34 30 20 38 Z"
        fill={colour}
      />
      <path d="M20 36 C14 28 13 18 20 9" fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="1.2" />
    </svg>
  );
}

function LotusPetal({ colour }: { colour: string }) {
  return (
    <svg viewBox="0 0 40 40">
      <path d="M20 2 C30 12 32 26 20 38 C8 26 10 12 20 2 Z" fill={colour} />
      <path d="M20 6 C24 16 24 28 20 36" fill="none" stroke="rgb(214 51 108 / 0.35)" strokeWidth="1" />
    </svg>
  );
}
