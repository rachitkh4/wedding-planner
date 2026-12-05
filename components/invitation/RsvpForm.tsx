"use client";

import { startTransition, useActionState, useState } from "react";
import { submitInvitationRsvpAction, type InvitationRsvpState } from "@/lib/actions/invitation-rsvp-actions";

export function RsvpForm() {
  const [state, formAction, pending] = useActionState<InvitationRsvpState, FormData>(
    submitInvitationRsvpAction,
    undefined,
  );
  const [attending, setAttending] = useState<"yes" | "no" | null>(null);
  const [editing, setEditing] = useState(false);

  if (state?.ok && !editing) {
    return (
      <div className="iv-rsvp-done rv" style={{ "--d": 2 } as React.CSSProperties}>
        <p className="iv-rsvp-thanks">Dhanyavaad, {state.name}!</p>
        <p>
          {state.attending
            ? "We can't wait to celebrate with you in Kota."
            : "We'll miss you, and we're grateful for your blessings."}
        </p>
        <button type="button" className="iv-link" onClick={() => setEditing(true)}>
          Change my reply
        </button>
      </div>
    );
  }

  return (
    <form
      // onSubmit rather than action={...}: React resets a form after an action
      // runs, which would wipe what the guest typed when we show an error.
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setEditing(false);
        startTransition(() => formAction(fd));
      }}
      className="iv-rsvp rv"
      style={{ "--d": 2 } as React.CSSProperties}
    >
      <label>
        <span>Your name</span>
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </label>
      <label>
        <span>Mobile number</span>
        <input name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="98765 43210" />
      </label>

      <fieldset className="iv-choice">
        <legend>Will you join us?</legend>
        <label className={attending === "yes" ? "is-on" : ""}>
          <input type="radio" name="attending" value="yes" required onChange={() => setAttending("yes")} />
          Joyfully yes
        </label>
        <label className={attending === "no" ? "is-on" : ""}>
          <input type="radio" name="attending" value="no" onChange={() => setAttending("no")} />
          Sadly no
        </label>
      </fieldset>

      {attending === "yes" && (
        <div className="iv-rsvp-more">
          <label>
            <span>How many of you, in all?</span>
            <input name="partySize" type="number" min={1} max={20} defaultValue={1} inputMode="numeric" />
          </label>
          <label>
            <span>Names of the others coming</span>
            <textarea name="otherNames" rows={2} maxLength={400} placeholder="Optional" />
          </label>
        </div>
      )}

      {state && !state.ok && <p className="iv-error" role="alert">{state.error}</p>}

      <button type="submit" className="iv-btn" disabled={pending}>
        {pending ? "Sending…" : "Send RSVP"}
      </button>
    </form>
  );
}
