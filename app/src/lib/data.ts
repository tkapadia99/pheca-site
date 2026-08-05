// Placeholder/mock content for the site skeleton.
// This will be replaced by real data from the database once the data
// model + admin console are built (see design doc, Section 4 & 6).

export type EventVisibility = "public" | "members_only";

export type PhecaEvent = {
  slug: string;
  title: string;
  eventType: string;
  visibility: EventVisibility;
  startAt: string; // ISO date
  endAt: string; // ISO date
  location: string;
  price: number | null; // null = free
  description: string;
  capacity: number | null;
};

export const events: PhecaEvent[] = [
  {
    slug: "back-to-school-popsicle-social",
    title: "Back to School Popsicle Social",
    eventType: "Social",
    visibility: "public",
    startAt: "2026-08-14T16:30:00",
    endAt: "2026-08-14T18:00:00",
    location: "Preston Hollow Park Pavilion",
    price: null,
    capacity: 200,
    description:
      "Kick off the school year with popsicles, playground time, and a chance to meet other PHECA families before the first bell rings.",
  },
  {
    slug: "new-member-coffee",
    title: "New Member Coffee",
    eventType: "Social",
    visibility: "public",
    startAt: "2026-08-21T09:00:00",
    endAt: "2026-08-21T10:30:00",
    location: "The Grove Coffeehouse",
    price: null,
    capacity: 30,
    description:
      "New to the neighborhood or PHECA? Grab a coffee and get the rundown on the year ahead from the board.",
  },
  {
    slug: "fall-family-festival",
    title: "Fall Family Festival",
    eventType: "Festival",
    visibility: "public",
    startAt: "2026-10-17T10:00:00",
    endAt: "2026-10-17T13:00:00",
    location: "Preston Hollow Elementary Field",
    price: 15,
    capacity: 500,
    description:
      "Our biggest event of the year — pumpkin patch, food trucks, face painting, and a silent auction benefiting local early childhood programs.",
  },
  {
    slug: "parents-night-out",
    title: "Parents' Night Out",
    eventType: "Social",
    visibility: "members_only",
    startAt: "2026-09-11T18:30:00",
    endAt: "2026-09-11T22:00:00",
    location: "Member's Home (address emailed to registrants)",
    price: 25,
    capacity: 40,
    description:
      "A grown-ups-only evening — dinner, drinks, and a well-earned break, courtesy of your PHECA board.",
  },
  {
    slug: "toddler-storytime-series",
    title: "Toddler Storytime Series",
    eventType: "Playgroup",
    visibility: "members_only",
    startAt: "2026-09-03T10:00:00",
    endAt: "2026-09-03T11:00:00",
    location: "Preston Hollow Library",
    price: null,
    capacity: 20,
    description:
      "A weekly storytime and playgroup for our youngest members, ages 0–3. Runs every Wednesday through October.",
  },
  {
    slug: "holiday-market",
    title: "PHECA Holiday Market",
    eventType: "Festival",
    visibility: "public",
    startAt: "2026-12-05T10:00:00",
    endAt: "2026-12-05T14:00:00",
    location: "Preston Hollow Community Center",
    price: null,
    capacity: null,
    description:
      "Local makers, photos with Santa, and hot cocoa. A festive morning for the whole family.",
  },
];

export type BoardMember = {
  name: string;
  title: string;
  bio: string;
  sortOrder: number;
};

export const boardMembers: BoardMember[] = [
  {
    name: "Sarah Mitchell",
    title: "President",
    bio: "Sarah has two kids at Preston Hollow Elementary and has served on the PHECA board for three years.",
    sortOrder: 1,
  },
  {
    name: "James Whitfield",
    title: "Vice President",
    bio: "James coordinates PHECA's partnerships with local schools and early childhood programs.",
    sortOrder: 2,
  },
  {
    name: "Priya Anand",
    title: "Treasurer",
    bio: "Priya keeps the books balanced and leads the annual budget planning process.",
    sortOrder: 3,
  },
  {
    name: "Monica Reyes",
    title: "Secretary",
    bio: "Monica manages board communications and keeps meeting notes so nothing falls through the cracks.",
    sortOrder: 4,
  },
  {
    name: "David Chen",
    title: "Events Chair",
    bio: "David plans PHECA's calendar of socials, festivals, and playgroups throughout the year.",
    sortOrder: 5,
  },
  {
    name: "Laura Bennett",
    title: "Membership Chair",
    bio: "Laura welcomes new families and manages renewals so everyone stays connected.",
    sortOrder: 6,
  },
];

export type SponsorTier = "gold" | "silver" | "bronze";

export type Sponsor = {
  name: string;
  tier: SponsorTier;
  website: string;
};

export const sponsors: Sponsor[] = [
  { name: "Preston Hollow Pediatrics", tier: "gold", website: "#" },
  { name: "Northside Family Dentistry", tier: "gold", website: "#" },
  { name: "The Grove Coffeehouse", tier: "silver", website: "#" },
  { name: "Hollow Park Realty Group", tier: "silver", website: "#" },
  { name: "Little Sprouts Learning Center", tier: "silver", website: "#" },
  { name: "Bluebonnet Bakery", tier: "bronze", website: "#" },
  { name: "Preston Hollow Veterinary Clinic", tier: "bronze", website: "#" },
  { name: "Maple & Co. Photography", tier: "bronze", website: "#" },
];

export const sponsorTierLabels: Record<SponsorTier, string> = {
  gold: "Gold Sponsors",
  silver: "Silver Sponsors",
  bronze: "Bronze Sponsors",
};

export function upcomingEvents(limit?: number): PhecaEvent[] {
  const now = new Date();
  const sorted = [...events]
    .filter((e) => new Date(e.startAt) >= now)
    .sort((a, b) => +new Date(a.startAt) - +new Date(b.startAt));
  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}

export function getEventBySlug(slug: string): PhecaEvent | undefined {
  return events.find((e) => e.slug === slug);
}

export function formatEventDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatEventTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}
