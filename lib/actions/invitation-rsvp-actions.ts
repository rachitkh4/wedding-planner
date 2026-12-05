"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { normalizePhone } from "@/lib/phone";

export type InvitationRsvpState =
  | { ok: true; attending: boolean; name: string }
  | { ok: false; error: string }
  | undefined;

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, max);

export async function submitInvitationRsvpAction(
  _prev: InvitationRsvpState,
  formData: FormData,
): Promise<InvitationRsvpState> {
  const name = clean(formData.get("name"), 80);
  const phone = normalizePhone(String(formData.get("phone") ?? ""));
  const attending = formData.get("attending") === "yes";
  const otherNames = clean(formData.get("otherNames"), 400) || null;
  const rawSize = Number(formData.get("partySize") ?? 1);
  const partySize = attending ? Math.min(Math.max(Math.round(rawSize) || 1, 1), 20) : 0;

  if (name.length < 2) return { ok: false, error: "Please write your name." };
  if (!phone) return { ok: false, error: "Please enter a valid mobile number." };
  if (formData.get("attending") == null) {
    return { ok: false, error: "Please tell us whether you can come." };
  }

  try {
    const data = { name, attending, partySize, otherNames: attending ? otherNames : null };
    await prisma.invitationRsvp.upsert({
      where: { phone },
      create: { phone, ...data },
      update: data,
    });
  } catch (err) {
    console.error("Invitation RSVP failed", err);
    return { ok: false, error: "We couldn't save that just now. Please try again in a minute." };
  }

  revalidatePath("/invitation-rsvps");
  return { ok: true, attending, name };
}
