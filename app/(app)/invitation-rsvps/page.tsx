import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatIstDate } from "@/lib/time";
import { formatPhone, telHref, whatsappHref } from "@/lib/phone";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/shared/Card";

export default async function InvitationRsvpsPage() {
  const rsvps = await prisma.invitationRsvp.findMany({ orderBy: { updatedAt: "desc" } });
  const coming = rsvps.filter((r) => r.attending);
  const people = coming.reduce((n, r) => n + r.partySize, 0);

  return (
    <div>
      <PageHeader
        title="Card RSVPs"
        subtitle="Replies from the printed-card invitation. Guests answering again with the same number update their reply."
      />

      <Card>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-ink/70">
          <span>
            <b className="text-2xl text-ink">{people}</b> people coming
          </span>
          <span>{coming.length} yes</span>
          <span>{rsvps.length - coming.length} no</span>
          <Link href="/invitation" target="_blank" className="ml-auto text-maroon underline">
            Open the invitation
          </Link>
        </div>
      </Card>

      <div className="mt-6 flex flex-col gap-3">
        {rsvps.length === 0 && <p className="text-sm text-ink/50">No replies yet.</p>}
        {rsvps.map((r) => (
          <Card key={r.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium text-ink">
                  {r.name}{" "}
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-xs ${r.attending ? "bg-mehendi/15 text-mehendi" : "bg-ink/10 text-ink/60"}`}
                  >
                    {r.attending ? `Coming · ${r.partySize}` : "Not coming"}
                  </span>
                </p>
                {r.otherNames && <p className="mt-1 text-sm text-ink/70">With: {r.otherNames}</p>}
                <p className="mt-1 text-xs text-ink/50">Replied {formatIstDate(r.updatedAt, "en")}</p>
              </div>
              <div className="flex gap-3 text-sm">
                <a href={telHref(r.phone)} className="text-maroon underline">
                  {formatPhone(r.phone)}
                </a>
                <a href={whatsappHref(r.phone)} target="_blank" rel="noopener noreferrer" className="text-mehendi underline">
                  WhatsApp
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
