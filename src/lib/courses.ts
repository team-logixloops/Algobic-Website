/**
 * What ALGOBIC teaches, and how a course runs.
 *
 * Prices live in `plans.ts` and nowhere else. This file holds the three things
 * a person asks before the price: can I learn the thing I want, how does it
 * work, and what is in it.
 *
 * The syllabus is deliberately absent. It is written after the first one to one
 * session, for one person, so printing one here would be printing somebody
 * else's. The path is printed instead, because the path is the same for
 * everybody and it is the thing people are actually asking about when they ask
 * "what do you teach".
 *
 * `towards` is what a track builds towards, worded as an object a person could
 * open or hold. It is never a job, a salary or a score: the Central Consumer
 * Protection Authority's 2024 coaching guidelines bar promised outcomes, and
 * `brand.md` barred them before that.
 */

/** Every course, every track, every class. The AI subscription lasts as long. */
export const COURSE_DAYS = 70;

export type SideId = "tech" | "non-tech";

export type Track = {
  /** Stable: it is the `?track=` value on `/contact` and the schema `@id`. */
  id: string;
  name: string;
  side: SideId;
  /** The thing the track builds towards. One sentence. */
  towards: string;
};

export const SIDES: readonly { id: SideId; label: string; line: string }[] = [
  {
    id: "tech",
    label: "Tech",
    line: "Six classics, from the fundamentals up. You do not need to have written a line of code.",
  },
  {
    id: "non-tech",
    label: "Non-tech",
    line: "Six skills that get paid without writing code. Same path, same price, same standard.",
  },
] as const;

export const TRACKS: readonly Track[] = [
  {
    id: "web-development",
    name: "Web Development",
    side: "tech",
    towards: "A site on your own domain that a stranger can open and use.",
  },
  {
    id: "app-development",
    name: "App Development",
    side: "tech",
    towards: "An app running on a real phone, in somebody else's hand.",
  },
  {
    id: "python",
    name: "Python",
    side: "tech",
    towards: "Scripts that do a boring job for you while you do something else.",
  },
  {
    id: "data-analytics",
    name: "Data Analytics",
    side: "tech",
    towards: "A dashboard that answers a question somebody actually asked.",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    side: "tech",
    towards: "A model you trained, and a straight account of when it is wrong.",
  },
  {
    id: "dsa",
    name: "Data Structures and Algorithms",
    side: "tech",
    towards: "Problems solved out loud, the way an interviewer asks for them.",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    side: "non-tech",
    towards: "A campaign that ran, with the numbers it got.",
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    side: "non-tech",
    towards: "A set of work that looks like one person made it on purpose.",
  },
  {
    id: "ui-ux-design",
    name: "UI and UX Design",
    side: "non-tech",
    towards: "A design you tested on real people and changed because of them.",
  },
  {
    id: "video-editing",
    name: "Video Editing",
    side: "non-tech",
    towards: "A reel of finished edits, with a reason for every cut.",
  },
  {
    id: "content-writing",
    name: "Content and Copywriting",
    side: "non-tech",
    towards: "Published pieces with your name on them, not a folder of drafts.",
  },
  {
    id: "sales",
    name: "Sales and Communication",
    side: "non-tech",
    towards: "A pitch you have given to real people and fixed after each one.",
  },
] as const;

export function tracksFor(side: SideId): readonly Track[] {
  return TRACKS.filter((track) => track.side === side);
}

export type PackId = "skilled" | "seen";

export type Pack = {
  id: PackId;
  name: string;
  line: string;
  includes: readonly string[];
};

/**
 * The two ways to buy a course.
 *
 * The names are the argument: being skilled is one thing, being seen is the
 * other, and most courses sell only the first.
 */
export const PACKS: readonly Pack[] = [
  {
    id: "skilled",
    name: "Skilled",
    line: "The skill, and the AI to do it with.",
    includes: [
      "A one to one session before anything else",
      "A syllabus written for you, after that session",
      `A paid AI subscription for all ${COURSE_DAYS} days`,
      "The build ladder, one rung at a time",
      "Feedback from a person on every rung",
    ],
  },
  {
    id: "seen",
    name: "Skilled + Seen",
    line: "The skill, and the people who should know you have it.",
    includes: [
      "Everything in Skilled",
      "LinkedIn rebuilt around your work",
      "A resume that points at things people can open",
      "Interview prep on your own builds",
      "Get seen: how to show the work so the right people find it",
    ],
  },
] as const;

export function pack(id: PackId): Pack {
  return PACKS.find((item) => item.id === id)!;
}

export type Step = {
  name: string;
  body: string;
  /** Which pack the step belongs to. `seen` steps take the second accent. */
  pack: PackId;
};

/** The same seven steps for every track. Order is real: each needs the last. */
export const PATH_STEPS: readonly Step[] = [
  {
    name: "One to one",
    body: "We talk first. What you already know, what you want to make, and how many hours a week you really have.",
    pack: "skilled",
  },
  {
    name: "Your syllabus",
    body: "Written after that talk, for one person. It is why you will not find a syllabus on this page.",
    pack: "skilled",
  },
  {
    name: "Your AI, switched on",
    body: `A paid AI subscription, picked for your course and paid for until day ${COURSE_DAYS}. You learn to work with it the way people do in a job, and to catch it when it is wrong.`,
    pack: "skilled",
  },
  {
    name: "The build ladder",
    body: "The first rung is small enough to finish. Every rung above it is harder. You move up when the one below works and you can explain it.",
    pack: "skilled",
  },
  {
    name: "Straight feedback",
    body: "A person looks at what you made and tells you the next thing to fix. One thing, not twenty.",
    pack: "skilled",
  },
  {
    name: "Get seen",
    body: "LinkedIn and resume rebuilt around what you made. Then you learn to show the work, so people find it without you asking.",
    pack: "seen",
  },
  {
    name: "Interview prep",
    body: "Mock interviews on your own builds, until the questions stop being a surprise.",
    pack: "seen",
  },
] as const;

/**
 * What a buyer holds before any money moves.
 *
 * These are the facts this site does not state because they differ per person.
 * Promising them in writing is the honest version of leaving them blank, and it
 * is a promise: whoever answers the form sends all five, every time.
 */
export const IN_WRITING: readonly { head: string; body: string }[] = [
  {
    head: "Your dates",
    body: `The day you start, the day you finish ${COURSE_DAYS} days later, and the hours you need each week.`,
  },
  {
    head: "Your teacher",
    body: "Who it is, what they have made, and how many people share the session.",
  },
  {
    head: "Your AI",
    body: "Which subscription you get. It is paid for until your course ends.",
  },
  {
    head: "Your total",
    body: "The price on the pricing page, GST included, and how it can be split if you want to split it.",
  },
  {
    head: "Your way out",
    body: "The refund terms, the same ones printed on our terms page.",
  },
] as const;
