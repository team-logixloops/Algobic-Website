/**
 * `/tools`: which one to open first.
 *
 * No prices, because all five change theirs and a wrong number is worse than
 * none. No winner, because there is only a best one for the thing being built
 * tonight. What is here is about the shape of each product, which is checkable
 * and slow to change. Checked against each product's own documentation on
 * 2026-08-09. At that date all five had a free tier or trial credits.
 */

export type ToolFact = {
  name: string;
  /** The situation it fits, said to the reader. */
  when: string;
  /** Where it stops. No vendor writes this column, so it is why we do. */
  stopsAt: string;
};

export const TOOL_FACTS: readonly ToolFact[] = [
  {
    name: "Lovable",
    when: "You want it to look right the first time.",
    stopsAt: "Heavy backend logic.",
  },
  {
    name: "Bolt",
    when: "You want it running tonight, and you will fix the looks tomorrow.",
    stopsAt: "Visual polish is up to you.",
  },
  {
    name: "Replit",
    when: "You want to read the code, change it and host it in one place.",
    stopsAt: "The first result needs more correcting.",
  },
  {
    name: "v0",
    when: "You have an app already, and one screen in it is bad.",
    stopsAt: "One screen. It is not for whole apps.",
  },
  {
    name: "Emergent",
    when: "You want to pay in ₹ and get support in Indian hours.",
    stopsAt: "The newest of the five, so fewer people have written about its faults.",
  },
] as const;
