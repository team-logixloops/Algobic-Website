import { COURSE_DAYS, pack, type PackId } from "@/lib/courses";

/**
 * Every plan ALGOBIC sells, and every rupee in it.
 *
 * One table feeds the pricing page, the two pack cards, the home page and the
 * `OfferCatalog` an answer engine extracts. Edit a price here and every surface
 * moves with it.
 *
 * Courses are priced by where the buyer is in life, not by subject: every track
 * costs the same. The price goes up with the year, which is the only deadline
 * on the page and it is a real one, so there is no countdown and no "seats
 * left" anywhere. Differences between prices are derived, never typed.
 *
 * Every price includes GST, so the number on the page is the number paid.
 *
 * There is no struck-through price here and no field for one. Printing one is
 * only allowed when it was really charged for the same thing, so the field
 * comes back with a receipt or not at all.
 */

/** What a course price covers, said beside every one of them. */
export const COURSE_UNIT = `for ${COURSE_DAYS} days, GST included`;
export const COURSE_LENGTH = `${COURSE_DAYS} days`;

export type AudienceId = "college" | "school" | "institutions";

export type StageId = "year-1-2" | "year-3-4" | "working";

export type Stage = {
  /** Stable forever: the URL fragment, and the `?stage=` value on `/contact`. */
  id: StageId;
  label: string;
  prices: Record<PackId, number>;
};

export const STAGES: readonly Stage[] = [
  {
    id: "year-1-2",
    label: "1st or 2nd year",
    prices: { builder: 19999, standout: 34999 },
  },
  {
    id: "year-3-4",
    label: "3rd or 4th year",
    prices: { builder: 25999, standout: 41999 },
  },
  {
    id: "working",
    label: "Working professional",
    prices: { builder: 31999, standout: 49999 },
  },
] as const;

export type Plan = {
  /** Stable forever: it is the URL fragment and the schema `@id`. */
  id: string;
  name: string;
  audience: AudienceId;
  /** The year a college price is for. */
  level?: string;
  price: number;
  /** What the price covers, in a few words. Always says GST is included. */
  unit: string;
  /** Duration and format, short. Absent on courses: they all run `COURSE_DAYS`. */
  length?: string;
  /** The headline outcome. What exists at the end. */
  ships: string;
  includes: readonly string[];
};

export const AUDIENCES: readonly { id: AudienceId; label: string; forWhom: string }[] = [
  { id: "college", label: "College and work", forWhom: "College students and working professionals" },
  { id: "school", label: "School", forWhom: "Class 4 to 12" },
  { id: "institutions", label: "Institutions", forWhom: "Trainers, schools and colleges" },
] as const;

/** The six course prices as flat plans, so a table can read them like any other. */
const COURSE_PLANS: readonly Plan[] = STAGES.flatMap((stage) =>
  (["builder", "standout"] as const).map((id) => ({
    id: `${stage.id}-${id}`,
    name: pack(id).name,
    audience: "college" as const,
    level: stage.label,
    price: stage.prices[id],
    unit: COURSE_UNIT,
    ships: pack(id).line,
    includes: pack(id).includes,
  }))
);

export const PLANS: readonly Plan[] = [
  ...COURSE_PLANS,

  /* -------------------------------------------------------------- school */
  {
    id: "class-4-5",
    name: "Class 4 and 5",
    audience: "school",
    price: 8499,
    unit: COURSE_UNIT,
    ships: "Small things that work: a story maker, a quiz, a game.",
    includes: ["AI stays on the coach's screen"],
  },
  {
    id: "class-6-8",
    name: "Class 6 to 8",
    audience: "school",
    price: 11999,
    unit: COURSE_UNIT,
    ships: "Something their friends actually use.",
    includes: ["AI stays on the coach's screen"],
  },
  {
    id: "class-9-12",
    name: "Class 9 to 12",
    audience: "school",
    price: 14499,
    unit: COURSE_UNIT,
    ships: "One serious project with their name on it.",
    includes: ["AI through a family account, with your written consent"],
  },

  /* -------------------------------------------------------- institutions */
  {
    id: "institutions-build-coach",
    name: "Build Coach Certification",
    audience: "institutions",
    price: 24498,
    unit: "one payment, GST included",
    length: "6 weeks, batch of 10",
    ships: "For trainers. Ship three builds, then get assessed on a recorded session.",
    includes: [
      "Fifteen playbooks with prompts and costs",
      "A licence to run Ship Sprints, revocable",
      "You keep 65 percent of every Sprint you run",
    ],
  },
  {
    id: "institutions-teacher-programme",
    name: "Teacher Programme",
    audience: "institutions",
    price: 98498,
    unit: "one payment, GST included",
    length: "3 days, up to 20 teachers",
    ships: "For schools. A Class 4 to 10 curriculum your teachers can run without us.",
    includes: [
      "A written safeguarding protocol",
      "Scripts for talking to parents",
      "Practice in praising the process",
      "One school Ship Sprint, run by us",
    ],
  },
  {
    id: "institutions-faculty-development",
    name: "Faculty Development",
    audience: "institutions",
    price: 198498,
    unit: "one payment, GST included",
    length: "5 days, up to 25 faculty",
    ships: "For colleges. Faculty ship three builds each, or they do not complete.",
    includes: ["One campus Ship Sprint", "Priced inside standard FDP budget norms"],
  },
] as const;

export type EntryOffer = {
  id: string;
  name: string;
  forWhom: string;
  price: number;
  length: string;
  ships: string;
  assurance?: string;
  /** Query string the band's link carries to `/contact`. */
  ask: string;
};

/** The ways in that cost less than a course. */
export const ENTRY_OFFERS = {
  trialWeek: {
    id: "trial-week",
    name: "Trial Week",
    forWhom: "Any track, tech or non-tech",
    price: 4999,
    length: "One week",
    ships: "One project, in any domain.",
    assurance: "Join after it and the full ₹4,999 comes off your course.",
    ask: "plan=trial-week",
  },
  trialBuild: {
    id: "school-trial-build",
    name: "Trial Build",
    forWhom: "Class 4 to 12",
    price: 498,
    length: "One 60 minute session",
    ships: "A live build session with a coach.",
    assurance: "It comes off the price of any school course.",
    ask: "plan=school&stage=school",
  },
  discoveryCall: {
    id: "discovery-call",
    name: "Discovery Call",
    forWhom: "Anyone, any plan",
    price: 98,
    length: "25 minutes, one to one",
    ships: "A straight answer on which course fits you.",
    ask: "plan=discovery-call",
  },
} as const satisfies Record<string, EntryOffer>;

/** Indian digit grouping: ₹1,48,498, not ₹148,498. */
const INR = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function rupees(amount: number): string {
  return `₹${INR.format(amount)}`;
}

export function plansFor(audience: AudienceId): readonly Plan[] {
  return PLANS.filter((plan) => plan.audience === audience);
}

export function cheapest(audience: AudienceId): Plan {
  return plansFor(audience).reduce((low, plan) => (plan.price < low.price ? plan : low));
}
