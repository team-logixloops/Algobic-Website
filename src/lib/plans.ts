import { COURSE_DAYS, pack, type PackId } from "@/lib/courses";

/**
 * Every plan ALGOBIC sells, and every rupee in it.
 *
 * One table feeds four readers: the descent on `/pricing`, the flat ledger
 * under it, the short price table on `/courses`, and the `OfferCatalog` an
 * answer engine extracts. Edit a price here and every surface moves with it.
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
  /** One line that tells the reader this is them. */
  line: string;
  prices: Record<PackId, number>;
  /** Said only where it is true for this stage, and always with the reason. */
  recommended?: { pack: PackId; reason: string };
  depth: 1 | 2 | 3;
};

export const STAGES: readonly Stage[] = [
  {
    id: "year-1-2",
    label: "1st or 2nd year",
    line: "The lowest price on this page. You also have the most time to use what you learn.",
    prices: { skilled: 19999, seen: 34999 },
    depth: 1,
  },
  {
    id: "year-3-4",
    label: "3rd or 4th year",
    line: "Interviews are close, so the builds are picked to be talked about in one.",
    prices: { skilled: 25999, seen: 41999 },
    recommended: { pack: "seen", reason: "Our pick if you interview this year" },
    depth: 2,
  },
  {
    id: "working",
    label: "Working professional",
    line: "Planned around the hours your job leaves you.",
    prices: { skilled: 31999, seen: 49999 },
    recommended: { pack: "seen", reason: "Our pick if you want to change jobs" },
    depth: 3,
  },
] as const;

export type Plan = {
  /** Stable forever: it is the URL fragment and the schema `@id`. */
  id: string;
  name: string;
  audience: AudienceId;
  /** Level or track, shown under the name. */
  level?: string;
  price: number;
  /** What the price covers, in a few words. Always says GST is included. */
  unit: string;
  /** The price broken into the unit the buyer thinks in. */
  chunk?: { amount: number; per: string };
  /** Duration and format, short. Absent on courses: they all run `COURSE_DAYS`. */
  length?: string;
  /** The headline outcome. What exists at the end. */
  ships: string;
  includes: readonly string[];
  /** The line that takes risk off the buyer. */
  assurance?: string;
  /** A rule or limit the buyer must know before paying. */
  note?: string;
  /**
   * Ground the tier sits on, from 1 to 3, each darker than the last in both
   * themes: the last step is always the darkest ground on the page.
   */
  depth: 1 | 2 | 3;
};

export type Audience = {
  id: AudienceId;
  label: string;
  /** Who the panel is for, in one line. */
  forWhom: string;
  /** One or two sentences that frame every plan in the panel. */
  lede: string;
};

export const AUDIENCES: readonly Audience[] = [
  {
    id: "college",
    label: "College and work",
    forWhom: "College students and working professionals",
    lede: "Every track costs the same, tech or non-tech. What changes the price is the year you are in on the day you join, and it only goes one way.",
  },
  {
    id: "school",
    label: "School",
    forWhom: "Class 4 to 12",
    lede: "Priced by class, tech or non-tech. It starts with a one to one session that a parent sits in on, and the path is written for your child after it.",
  },
  {
    id: "institutions",
    label: "Institutions",
    forWhom: "Trainers, schools and colleges",
    lede: "Certification for coaches, and programmes for school teachers and college faculty. Coaches and faculty ship their own builds before they certify or complete.",
  },
] as const;

/** The six course prices as flat plans, so a table can read them like any other. */
const COURSE_PLANS: readonly Plan[] = STAGES.flatMap((stage) =>
  (["skilled", "seen"] as const).map((id) => ({
    id: `${stage.id}-${id}`,
    name: pack(id).name,
    audience: "college" as const,
    level: stage.label,
    price: stage.prices[id],
    unit: COURSE_UNIT,
    ships: pack(id).line,
    includes: pack(id).includes,
    depth: stage.depth,
  }))
);

export const PLANS: readonly Plan[] = [
  ...COURSE_PLANS,

  /* -------------------------------------------------------------- school */
  {
    id: "class-4-5",
    name: "Class 4 and 5",
    audience: "school",
    level: "First builds",
    price: 8499,
    unit: COURSE_UNIT,
    ships: "Small things that work. A story maker, a talking quiz, a game they can hand to a cousin.",
    includes: [
      "A one to one session first, with you in the room",
      "A path written for your child",
      "A build ladder at their pace",
      "How to stay safe online",
    ],
    note: "AI stays on the coach's screen. Your child never needs an account.",
    depth: 1,
  },
  {
    id: "class-6-8",
    name: "Class 6 to 8",
    audience: "school",
    level: "Real users",
    price: 11999,
    unit: COURSE_UNIT,
    ships: "Something their friends actually use. A website, a class helper, a channel worth following.",
    includes: [
      "A one to one session first, with you in the room",
      "A path written for your child",
      "A build ladder that ends with real users",
      "How to take feedback and fix one thing at a time",
    ],
    note: "AI stays on the coach's screen. Your child gives the instructions, the coach types.",
    depth: 2,
  },
  {
    id: "class-9-12",
    name: "Class 9 to 12",
    audience: "school",
    level: "Work with their name on it",
    price: 14499,
    unit: COURSE_UNIT,
    ships: "One serious project, tech or non-tech, that they can open and explain to anybody.",
    includes: [
      "A one to one session first, with a parent in the room",
      "A path written for your child",
      "A build ladder with harder rungs",
      "How to present the work and answer questions on it",
    ],
    note: "AI is used through a family account, only with a parent's written consent.",
    depth: 3,
  },

  /* -------------------------------------------------------- institutions */
  {
    id: "institutions-build-coach",
    name: "Build Coach Certification",
    audience: "institutions",
    level: "Mentor track",
    price: 24498,
    unit: "one payment, GST included",
    length: "6 weeks, batch of 10",
    ships: "Ship three builds yourself, then get assessed on a recorded coaching session.",
    includes: [
      "Fifteen playbooks with prompts, break points and rupee costs",
      "A licence to run Ship Sprints, revocable",
    ],
    assurance: "You keep 65 percent of every Ship Sprint you run.",
    depth: 1,
  },
  {
    id: "institutions-teacher-programme",
    name: "Teacher Programme",
    audience: "institutions",
    level: "School educators",
    price: 98498,
    unit: "one payment, GST included",
    chunk: { amount: 4925, per: "a teacher" },
    length: "3 days, up to 20 teachers",
    ships: "A Class 4 to 10 curriculum your teachers can run without us.",
    includes: [
      "A written safeguarding protocol",
      "Parent communication scripts",
      "Process praise drilling",
      "One school Ship Sprint, run by us",
    ],
    depth: 1,
  },
  {
    id: "institutions-faculty-development",
    name: "Faculty Development",
    audience: "institutions",
    level: "Higher education FDP",
    price: 198498,
    unit: "one payment, GST included",
    chunk: { amount: 7940, per: "a faculty member" },
    length: "5 days, up to 25 faculty",
    ships: "Faculty ship three builds each, or they do not complete.",
    includes: ["One campus Ship Sprint"],
    assurance: "Priced inside standard FDP budget norms, so it can be paid from an existing FDP budget.",
    depth: 1,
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
    ships: "One project, in any domain you pick.",
    assurance:
      "You keep what you make. Join after it and the full ₹4,999 comes off your course.",
    ask: "plan=trial-week",
  },
  trialBuild: {
    id: "school-trial-build",
    name: "Trial Build",
    forWhom: "Class 4 to 12",
    price: 498,
    length: "One 60 minute session",
    ships: "A live build session with a coach.",
    assurance: "Comes off the price of any school course.",
    ask: "plan=school&stage=school",
  },
  discoveryCall: {
    id: "discovery-call",
    name: "Discovery Call",
    forWhom: "Anyone, any plan",
    price: 98,
    length: "25 minutes, one to one",
    ships: "A straight answer on which course fits you, including none of them.",
    ask: "plan=discovery-call",
  },
} as const satisfies Record<string, EntryOffer>;

/** Indian digit grouping: ₹1,48,498, not ₹148,498. */
const INR = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function rupees(amount: number): string {
  return `₹${INR.format(amount)}`;
}

/** What the second pack adds to the bill at this stage. */
export function seenExtra(stage: Stage): number {
  return stage.prices.seen - stage.prices.skilled;
}

/** What waiting until this stage costs, against the stage before it. */
export function waitingCost(stage: Stage, packId: PackId = "skilled"): number {
  const before = STAGES[STAGES.indexOf(stage) - 1];
  return before ? stage.prices[packId] - before.prices[packId] : 0;
}

export function plansFor(audience: AudienceId): readonly Plan[] {
  return PLANS.filter((plan) => plan.audience === audience);
}

export function cheapest(audience: AudienceId): Plan {
  return plansFor(audience).reduce((low, plan) => (plan.price < low.price ? plan : low));
}
