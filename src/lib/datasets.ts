import { SITE } from "@/lib/site";

/**
 * What we mean to measure ourselves, for `/data`.
 *
 * Never publish a number here that did not come from our own measurement. Two
 * invented figures were already pulled from our documents on 2026-07-30. Until
 * a measurement has run, the entry has no `finding` and the page says there is
 * nothing to report. Other people's figures live in `evidence.ts`.
 */

export type Dataset = {
  slug: string;
  title: string;
  /** The question the measurement settles. */
  question: string;
  /** How it is measured, clearly enough that somebody could repeat it. */
  method: string;
};

export const DATASETS: readonly Dataset[] = [
  {
    slug: "answer-engine-citations",
    title: "What AI assistants cite",
    question: "When somebody asks an AI assistant which app builder to use, which sources does the answer come from?",
    method: "We ask four assistants the same 20 questions every week and log each source they name.",
  },
  {
    slug: "real-cost-of-a-student-build",
    title: "What a student project costs",
    question: "What does it cost, in rupees, to take one small project from nothing to live and keep it there?",
    method: "We add up what every build on this site cost to make, and what it costs each month to run.",
  },
  {
    slug: "where-ai-coding-tools-fail",
    title: "Where AI coding tools fail",
    question: "When an AI builder gets something wrong, what kind of wrong is it, and how often?",
    method: "We sort and count the failures written down on every build page.",
  },
] as const;

/** The line to quote, dated to the last real update rather than to the build. */
export function citation(path: string, title: string): string {
  return `${SITE.name}. "${title}". ${SITE.url}${path}. Retrieved ${SITE.updated}.`;
}
