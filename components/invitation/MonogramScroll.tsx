"use client";

import { useState } from "react";
import { Divider } from "./Reveal";

type Props = {
  monogram: readonly [string, string];
  groom: string;
  bride: string;
  dateLong: string;
  venueName: string;
  venueCity: string;
};

/** A rolled paper scroll sealed with the monogram; tapping unrolls it. */
export function MonogramScroll({ monogram, groom, bride, dateLong, venueName, venueCity }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`iv-scroll ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="iv-scroll-tap"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-label={open ? "Invitation opened" : "Tap to open the invitation"}
        disabled={open}
      >
        <span className="iv-rod iv-rod-top" aria-hidden />

        <span className="iv-scroll-paper">
          <span className="iv-scroll-inner">
            <span className="iv-scroll-kicker">Wedding Invitation</span>
            <Divider />
            <span className="iv-scroll-name">{groom}</span>
            <span className="iv-scroll-amp">&amp;</span>
            <span className="iv-scroll-name">{bride}</span>
            <Divider />
            <span className="iv-scroll-date">{dateLong}</span>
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
      </button>

      <p className="iv-hint" aria-hidden>
        {open ? "" : "Tap the scroll to open"}
      </p>
    </div>
  );
}
