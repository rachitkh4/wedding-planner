import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  ListChecks,
  Wallet,
  Receipt,
  Users,
  Store,
  ShoppingBag,
  CalendarDays,
  StickyNote,
  UserPlus,
  Smartphone,
  Plane,
  BedDouble,
  Megaphone,
  BookHeart,
  MailOpen,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/checklist", label: "Checklist", icon: ListChecks },
  { href: "/budget", label: "Budget", icon: Wallet },
  { href: "/expenses", label: "Expenses", icon: Receipt },
  { href: "/guests", label: "Guests", icon: Users },
  { href: "/vendors", label: "Vendors", icon: Store },
  { href: "/shopping", label: "Shopping", icon: ShoppingBag },
  { href: "/itinerary", label: "Itinerary", icon: CalendarDays },
  { href: "/guest-app", label: "Guest App", icon: Smartphone },
  { href: "/invitation-rsvps", label: "Card RSVPs", icon: MailOpen },
  { href: "/arrivals", label: "Arrivals", icon: Plane },
  { href: "/stay", label: "Stay", icon: BedDouble },
  { href: "/announcements", label: "Announcements", icon: Megaphone },
  { href: "/guest-content", label: "Guest Content", icon: BookHeart },
  { href: "/notes", label: "My Notes", icon: StickyNote },
  { href: "/invite-manage", label: "Invite", icon: UserPlus },
];
