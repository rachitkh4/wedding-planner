"use client";

import { useState } from "react";
import { CalendarPlus } from "lucide-react";

type Props = {
  label: string;
  title: string;
  start: string;
  end: string;
  details: string;
  location: string;
  className?: string;
};

/** The wedding date as a button; tapping it offers "Add to Google Calendar". */
export function DateButton({ label, title, start, end, details, location, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const q = (v: string) => encodeURIComponent(v);
  // dates keeps a literal "/" between start and end, as Google documents it.
  const href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${q(title)}&dates=${start}/${end}&ctz=Asia/Kolkata` +
    `&details=${q(details)}&location=${q(location)}`;

  return (
    <span className={`iv-date ${open ? "is-open" : ""} ${className}`}>
      <button
        type="button"
        className="iv-date-btn"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        aria-expanded={open}
      >
        {label}
        <CalendarPlus aria-hidden className="iv-date-icon" />
      </button>
      {open && (
        <a className="iv-cal-chip" href={href} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
          <CalendarPlus aria-hidden />
          Add to Google Calendar
        </a>
      )}
    </span>
  );
}
