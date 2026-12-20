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

export const SIDES: readonly { id: SideId; label: string }[] = [
  { id: "tech", label: "Tech" },
  { id: "non-tech", label: "Non-tech" },
] as const;

export const TRACKS: readonly Track[] = [
  {
    id: "web-development",
    name: "Web Development",
    side: "tech",
    towards: "A site on your own domain.",
  },
  {
    id: "app-development",
    name: "App Development",
    side: "tech",
    towards: "An app running on a real phone.",
  },
  {
    id: "python",
    name: "Python",
    side: "tech",
    towards: "Scripts that do boring jobs for you.",
  },
  {
    id: "data-analytics",
    name: "Data Analytics",
    side: "tech",
    towards: "A dashboard that answers a real question.",
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    side: "tech",
    towards: "A model you trained and can explain.",
  },
  {
    id: "dsa",
    name: "Data Structures and Algorithms",
    side: "tech",
    towards: "Problems solved out loud, interview style.",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    side: "non-tech",
    towards: "A campaign you ran, with its numbers.",
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    side: "non-tech",
    towards: "A set of work that looks like yours.",
  },
  {
    id: "ui-ux-design",
    name: "UI and UX Design",
    side: "non-tech",
    towards: "A design tested on real people.",
  },
  {
    id: "video-editing",
    name: "Video Editing",
    side: "non-tech",
    towards: "A reel of finished edits.",
  },
  {
    id: "content-writing",
    name: "Content and Copywriting",
    side: "non-tech",
    towards: "Published pieces with your name on them.",
  },
  {
    id: "sales",
    name: "Sales and Communication",
    side: "non-tech",
    towards: "A pitch you have given to real people.",
  },
] as const;

export function tracksFor(side: SideId): readonly Track[] {
  return TRACKS.filter((track) => track.side === side);
}

export type PackId = "builder" | "standout";

export type Pack = {
  id: PackId;
  name: string;
  line: string;
  includes: readonly string[];
};

/**
 * The two ways to buy a course, named for what you are at the end of it.
 * Builder is the skill. Standout is the skill, and people who know you have it.
 */
export const PACKS: readonly Pack[] = [
  {
    id: "builder",
    name: "Builder",
    line: "Learn the skill.",
    includes: [
      "A one to one session first",
      "A syllabus made for you",
      `A paid AI subscription for all ${COURSE_DAYS} days`,
      "Real builds, each one checked by a person",
    ],
  },
  {
    id: "standout",
    name: "Standout",
    line: "Learn the skill and get noticed for it.",
    includes: [
      "Everything in Builder",
      "Your LinkedIn, rebuilt",
      "Your resume, rebuilt",
      "Interview practice on your own builds",
      "Help getting your work seen",
    ],
  },
] as const;

export function pack(id: PackId): Pack {
  return PACKS.find((item) => item.id === id)!;
}

export type Step = {
  name: string;
  body: string;
  /** Which pack the step belongs to. */
  pack: PackId;
};

/** The same seven steps for every track. Order is real: each needs the last. */
export const PATH_STEPS: readonly Step[] = [
  { name: "We talk", body: "One to one. What you know and what you want to make.", pack: "builder" },
  { name: "You get a syllabus", body: "Made for you, after we talk.", pack: "builder" },
  { name: "You get your AI", body: "Paid for by us until your course ends.", pack: "builder" },
  { name: "You climb the build ladder", body: "Start small. Each build is harder than the last.", pack: "builder" },
  { name: "You get feedback", body: "A person checks every build.", pack: "builder" },
  { name: "You get noticed", body: "LinkedIn and resume, rebuilt around your work.", pack: "standout" },
  { name: "You practise interviews", body: "Mock interviews on your own builds.", pack: "standout" },
] as const;
