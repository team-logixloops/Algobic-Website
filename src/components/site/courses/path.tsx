import * as React from "react";
import { PATH_STEPS, pack } from "@/lib/courses";

/**
 * The path, drawn as the slash.
 *
 * Every row is the same height and each one starts one step further right than
 * the row above it, so a single straight line runs down the left edge of all
 * seven: the wordmark's backslash, at the height of a section, with the course
 * standing on it. It changes to the second accent where the steps stop being
 * about the skill and start being about who can see it, which is also where the
 * two prices part ways.
 *
 * Equal rows come from `grid-auto-rows: 1fr`, so the line is true at any width
 * and any text length. No measuring and no JavaScript.
 */

const SKILLED_STEPS = PATH_STEPS.filter((step) => step.pack === "skilled").length;
const SEEN_STEPS = PATH_STEPS.length - SKILLED_STEPS;

function Line({ from, steps, className }: { from: number; steps: number; className: string }) {
  const share = (n: number) => `${(n / PATH_STEPS.length) * 100}%`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`path-line absolute overflow-visible ${className}`}
      style={{
        top: share(from),
        height: share(steps),
        left: `calc(var(--path-step) * ${from})`,
        width: `calc(var(--path-step) * ${steps})`,
      }}
    >
      <line
        x1="0"
        y1="0"
        x2="100"
        y2="100"
        stroke="currentColor"
        strokeWidth="5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Path() {
  return (
    <div className="path relative">
      <Line from={0} steps={SKILLED_STEPS} className="text-accent" />
      <Line from={SKILLED_STEPS} steps={SEEN_STEPS} className="text-accent-2" />

      <ol className="grid auto-rows-fr">
        {PATH_STEPS.map((step, i) => (
          <li
            key={step.name}
            style={{ marginLeft: `calc(var(--path-step) * ${i + 1})` }}
            className="pb-[clamp(1.5rem,3.5vw,2.5rem)] pl-[clamp(1rem,2.5vw,2rem)]"
          >
            <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span aria-hidden="true" className="font-mono text-data text-muted tabular-nums">
                {i + 1}
              </span>
              <span className="font-display text-[clamp(1.1875rem,2.5vw,1.875rem)] leading-tight font-bold text-foreground">
                {step.name}
              </span>
              {step.pack === "seen" ? (
                <span className="font-mono text-micro text-muted">
                  in {pack("seen").name}
                </span>
              ) : null}
            </h3>
            <p className="mt-2 max-w-[46ch] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-relaxed text-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
