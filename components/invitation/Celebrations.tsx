"use client";

import { useEffect, useState } from "react";
import type { Celebration } from "@/lib/invitation-content";

export function Celebrations({ items }: { items: Celebration[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = openIndex == null ? null : items[openIndex];

  useEffect(() => {
    if (openIndex == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i == null ? i : Math.min(i + 1, items.length - 1)));
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i == null ? i : Math.max(i - 1, 0)));
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, items.length]);

  return (
    <>
      <div className="iv-swipe rv" style={{ "--d": 2 } as React.CSSProperties}>
        {items.map((c, i) => (
          <button
            key={c.name}
            type="button"
            className="iv-event"
            onClick={() => setOpenIndex(i)}
            aria-label={`${c.name}, ${c.date}, ${c.time}. Open full screen`}
          >
            <EventFace c={c} />
          </button>
        ))}
      </div>
      <p className="iv-swipe-hint rv" style={{ "--d": 3 } as React.CSSProperties}>
        Swipe for more · tap a card to open
      </p>

      {open && (
        <div
          className="iv-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={open.name}
          onClick={() => setOpenIndex(null)}
        >
          <div className="iv-sheet-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="iv-sheet-close" onClick={() => setOpenIndex(null)} aria-label="Close">
              ×
            </button>
            <EventFace c={open} large />
            <div className="iv-sheet-nav">
              <button
                type="button"
                onClick={() => setOpenIndex((i) => Math.max((i ?? 0) - 1, 0))}
                disabled={openIndex === 0}
                aria-label="Previous celebration"
              >
                ‹
              </button>
              <span>
                {(openIndex ?? 0) + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => setOpenIndex((i) => Math.min((i ?? 0) + 1, items.length - 1))}
                disabled={openIndex === items.length - 1}
                aria-label="Next celebration"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function EventFace({ c, large = false }: { c: Celebration; large?: boolean }) {
  return (
    <span className={`iv-event-face ${large ? "is-large" : ""}`} style={{ "--accent": c.colours[0].hex } as React.CSSProperties}>
      <span className="iv-event-band" aria-hidden />
      <span className="iv-event-name">{c.name}</span>
      {c.hindi && <span className="iv-event-hindi">{c.hindi}</span>}
      <span className="iv-event-rule" aria-hidden />
      <span className="iv-event-row">
        <b>{c.day}</b>
        {c.date}
      </span>
      <span className="iv-event-time">{c.time}</span>
      <span className="iv-event-row">{c.venue}</span>
      {large && <span className="iv-event-note">{c.note}</span>}
      <span className="iv-pill">
        <span>Colour theme</span>
        {c.colours.map((d) => (
          <i key={d.name} style={{ background: d.hex }} title={d.name} />
        ))}
      </span>
      {large && (
        <span className="iv-event-colours">{c.colours.map((d) => d.name).join(" · ")}</span>
      )}
    </span>
  );
}
