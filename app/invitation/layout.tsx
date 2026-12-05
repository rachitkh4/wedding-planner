import type { Metadata, Viewport } from "next";
import { Cinzel_Decorative, Cormorant_Garamond, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { invitation } from "@/lib/invitation-content";
import "./invitation.css";

const cinzel = Cinzel_Decorative({
  variable: "--iv-font-display",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});
const cormorant = Cormorant_Garamond({
  variable: "--iv-font-text",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
// Cormorant has no Devanagari; Tiro is a print-style Sanskrit face for the Ganesh card.
const tiro = Tiro_Devanagari_Sanskrit({
  variable: "--iv-font-deva",
  subsets: ["devanagari", "latin"],
  weight: "400",
});

const couple = `${invitation.groom} & ${invitation.bride}`;

export const metadata: Metadata = {
  title: `${couple} · Wedding Invitation`,
  description: `You are invited to the wedding of ${couple} · ${invitation.dateLong} · ${invitation.venueName}, ${invitation.venueCity}`,
};

export const viewport: Viewport = {
  themeColor: "#fbf5e6",
  width: "device-width",
  initialScale: 1,
};

export default function InvitationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`iv-root ${cinzel.variable} ${cormorant.variable} ${tiro.variable}`}>{children}</div>
  );
}
