import { COURSE_DAYS } from "@/lib/courses";

/**
 * What somebody gets back when a course stops early.
 *
 * Printed in full on `/terms`, and the same words go into the written terms a
 * buyer receives before paying. Day 1 is the day of the first one to one
 * session, because that is the day the work for one person begins.
 *
 * The last row is not generosity. A course we stop teaching is a service we did
 * not deliver, and no day on this table changes that. The sources and the risks
 * are in `algobic-os/playbook/legal.md`.
 */
export const REFUND_HALF_UNTIL = 30;

export const REFUNDS: readonly { when: string; back: string }[] = [
  { when: "Before your first session", back: "Everything" },
  { when: "Day 1 to 7", back: "Everything, minus what your AI subscription cost" },
  { when: `Day 8 to ${REFUND_HALF_UNTIL}`, back: "Half of the course price" },
  { when: `Day ${REFUND_HALF_UNTIL + 1} to ${COURSE_DAYS}`, back: "Nothing" },
  { when: "Any day, if we are the ones who stop", back: "The share we did not teach" },
] as const;
