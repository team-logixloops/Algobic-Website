import { Rows } from "@/components/site/rows";

/** From `brand.md`, "What we are not". Every row is a real position. */
export const REFUSALS = [
  {
    term: "Not a video library",
    detail: "No playlist to fall behind on. Your course starts with a conversation.",
  },
  {
    term: "Not a placement service",
    detail: "We never promise a job.",
  },
  {
    term: "Not for engineers only",
    detail: "Commerce, design or second-year CSE. The path is the same.",
  },
  {
    term: "Not a tool",
    detail: "Lovable, Bolt and Replit are tools. We teach you which one to open, and how.",
  },
] as const;

export function WhatThisIsNot() {
  return <Rows items={REFUSALS} />;
}
