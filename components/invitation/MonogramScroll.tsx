"use client";

import { useEffect, useRef, useState } from "react";
import { Divider } from "./Reveal";
import { DateButton } from "./DateButton";
import { PetalShower, PETAL_LIFETIME } from "./PetalShower";

type Props = {
  monogram: readonly [string, string];
  groom: string;
  bride: string;
  dateLong: string;
  venueName: string;
  venueCity: string;
  calendar: { title: string; start: string; end: string; details: string; location: string };
};

/** A rolled paper scroll sealed with the monogram; tapping unrolls it and showers petals. */
export function MonogramScroll({ monogram, groom, bride, dateLong, venueName, venueCity, calendar }: Props) {
  const [open, setOpen] = useState(false);
  const [petals, setPetals] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function unroll() {
    if (open) return;
    setOpen(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPetals(true);
    timer.current = window.setTimeout(() => setPetals(false), PETAL_LIFETIME + 300);
  }

  return (
    <div className={`iv-scroll ${open ? "is-open" : ""}`}>
      {/* A div, not a <button>: once open, the paper holds the date button. */}
      <div
        className="iv-scroll-tap"
        onClick={unroll}
        onKeyDown={(e) => {
          if (!open && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            unroll();
          }
        }}
        role={open ? undefined : "button"}
        tabIndex={open ? undefined : 0}
        aria-label={open ? undefined : "Tap to open the invitation"}
      >
        <span className="iv-rod iv-rod-top" aria-hidden />

        <span className="iv-scroll-paper" inert={!open}>
          <span className="iv-scroll-inner">
            <span className="iv-scroll-kicker">Wedding Invitation</span>
            <Divider />
            <span className="iv-scroll-name">{groom}</span>
            <span className="iv-scroll-amp">&amp;</span>
            <span className="iv-scroll-name">{bride}</span>
            <Divider />
            <DateButton label={dateLong} className="iv-scroll-date" {...calendar} />
            <span className="iv-scroll-venue">
              {venueName}
              <br />
              {venueCity}
            </span>
          </span>
        </span>

        <span className="iv-rod iv-rod-bottom" aria-hidden />

        <span className="iv-ribbon" aria-hidden />
        <span className="iv-seal" aria-hidden>
          <span>{monogram[0]}</span>
          <i />
          <span>{monogram[1]}</span>
        </span>
      </div>

      <p className="iv-hint" aria-hidden>
        {open ? "Tap the date to save it to your calendar" : "Tap the scroll to open"}
      </p>

      {petals && <PetalShower />}
    </div>
  );
}
