import Image from "next/image";
import { invitation as inv } from "@/lib/invitation-content";
import { Card, Divider } from "@/components/invitation/Reveal";
import { MonogramScroll } from "@/components/invitation/MonogramScroll";
import { Celebrations } from "@/components/invitation/Celebrations";
import { PhotoRow } from "@/components/invitation/PhotoRow";
import { RsvpForm } from "@/components/invitation/RsvpForm";
import { DateButton } from "@/components/invitation/DateButton";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function InvitationPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(inv.mapsQuery)}`;
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(inv.mapsQuery)}&z=15&output=embed`;

  const calendar = { ...inv.calendar, location: `${inv.venueName}, ${inv.venueCity}` };

  let shlokaWord = 0;

  return (
    <main className="iv-page">
      {/* 1 · Shri Ganesh */}
      <Card label="Shri Ganesh" className="iv-ganesh">
        <div className="iv-om rv" style={d(0)}>
          {inv.ganesh.image ? (
            <Image src={`/invitation/${inv.ganesh.image}`} alt="Shri Ganesh" width={220} height={220} priority />
          ) : (
            <OmMandala />
          )}
        </div>
        <h1 className="iv-deva iv-ganesh-title rv" style={d(2)}>
          {inv.ganesh.title}
        </h1>
        <Divider />
        <p className="iv-deva iv-shloka" lang="sa">
          {inv.ganesh.shloka.map((line, li) => (
            <span key={li} className="iv-shloka-line">
              {line.split(" ").map((w, wi) => (
                <span key={wi} className="iv-word" style={{ "--i": shlokaWord++ } as React.CSSProperties}>
                  {w}{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
      </Card>

      {/* 2 · Monogram scroll */}
      <Card label="Wedding invitation" className="iv-scroll-card">
        <MonogramScroll
          monogram={inv.monogram}
          groom={inv.groom}
          bride={inv.bride}
          dateLong={inv.dateLong}
          venueName={inv.venueName}
          venueCity={inv.venueCity}
          calendar={calendar}
        />
      </Card>

      {/* 3 · Blessings */}
      <Card label="With the blessings of">
        <Diya />
        <p className="iv-kicker rv" style={d(1)}>
          With the blessings of
        </p>
        <Divider />
        {inv.blessingsOf.map((n, i) => (
          <p key={n} className="iv-heading iv-elder rv" style={d(2 + i)}>
            {n}
          </p>
        ))}
        <p className="iv-small rv" style={d(4)}>
          whose love and grace guide every step of our family
        </p>
      </Card>

      {/* 4 · Families */}
      <Card label="The families">
        <p className="iv-heading iv-family rv" style={d(0)}>
          {inv.family}
        </p>
        <p className="iv-small rv" style={d(1)}>
          request the honour of your presence
          <br />
          at the wedding of
        </p>
        <Divider />
        <p className="iv-name rv" style={d(2)}>
          {inv.groom}
        </p>
        <p className="iv-amp rv" style={d(3)}>
          with
        </p>
        <p className="iv-name rv" style={d(4)}>
          {inv.bride}
        </p>
        <Divider />
        <div className="iv-small rv" style={d(5)}>
          <DateButton label={inv.dateLong} {...calendar} />
          <p>
            {inv.venueName}, {inv.venueCity}
          </p>
        </div>
      </Card>

      {/* 5 · Celebrations */}
      <Card label="The celebrations" className="iv-wide">
        <h2 className="iv-heading rv" style={d(0)}>
          The Celebrations
        </h2>
        <Divider />
        <Celebrations items={inv.celebrations} />
      </Card>

      {/* 6 · Pre-wedding shoot (hidden until photos are added) */}
      {inv.preWeddingPhotos.length > 0 && (
        <Card label="Pre-wedding shoot" className="iv-wide">
          <h2 className="iv-heading rv" style={d(0)}>
            Pre-wedding Shoot
          </h2>
          <Divider />
          <PhotoRow photos={inv.preWeddingPhotos} />
        </Card>
      )}

      {/* 7 · RSVP */}
      <Card label="RSVP">
        <h2 className="iv-heading rv" style={d(0)}>
          RSVP
        </h2>
        <p className="iv-small rv" style={d(1)}>
          Kindly let us know if you can make it
        </p>
        <Divider />
        <RsvpForm />
      </Card>

      {/* 8 · Venue */}
      <Card label="Venue">
        <h2 className="iv-heading rv" style={d(0)}>
          The Venue
        </h2>
        <Divider />
        <p className="iv-venue-name rv" style={d(1)}>
          {inv.venueName}
        </p>
        <p className="iv-small rv" style={d(2)}>
          {inv.venueCity}
        </p>
        <div className="iv-map rv" style={d(3)}>
          <iframe src={embedUrl} title={`Map of ${inv.venueName}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <a className="iv-btn rv" style={d(4)} href={mapsUrl} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
        </a>
        <p className="iv-signoff rv" style={d(5)}>
          {inv.monogram[0]} <span>&amp;</span> {inv.monogram[1]}
        </p>
      </Card>
    </main>
  );
}

/** Gold Om inside a lotus ring, drawn when no Ganesh artwork is supplied. */
function OmMandala() {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="0 0 200 200" className="iv-mandala" aria-label="Om">
      <defs>
        <linearGradient id="ivGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9cf7a" />
          <stop offset="0.5" stopColor="#b8902f" />
          <stop offset="1" stopColor="#8a6a1e" />
        </linearGradient>
      </defs>
      <g className="iv-mandala-ring" fill="none" stroke="url(#ivGold)" strokeWidth="1">
        {petals.map((a) => (
          <path key={a} transform={`rotate(${a} 100 100)`} d="M100 8 C112 26 112 40 100 52 C88 40 88 26 100 8 Z" />
        ))}
        <circle cx="100" cy="100" r="58" />
        <circle cx="100" cy="100" r="52" strokeDasharray="2 4" />
      </g>
      <text x="100" y="128" textAnchor="middle" fontSize="80" fill="url(#ivGold)" className="iv-deva">
        ॐ
      </text>
    </svg>
  );
}

function Diya() {
  return (
    <svg viewBox="0 0 80 70" className="iv-diya rv" style={d(0)} aria-hidden>
      <defs>
        <radialGradient id="ivFlame" cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="0.5" stopColor="#f2b233" />
          <stop offset="1" stopColor="#d9731f" />
        </radialGradient>
      </defs>
      <path className="iv-flame" d="M40 4 C47 16 48 26 40 34 C32 26 33 16 40 4 Z" fill="url(#ivFlame)" />
      <path d="M8 40 Q40 36 72 40 Q66 62 40 64 Q14 62 8 40 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 46 Q40 52 64 46" fill="none" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
