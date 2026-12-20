import * as React from "react";
import { pack, type Step } from "@/lib/courses";

/** The steps of a course, numbered because each one needs the one before it. */
export function Path({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="grid gap-x-10 gap-y-[clamp(1.25rem,3vw,2rem)] sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.name} className="flex gap-4 lg:block">
          <span
            aria-hidden="true"
            className="w-5 shrink-0 font-display text-[1.25rem] leading-7 font-bold text-accent-ink lg:block"
          >
            {i + 1}
          </span>
          <div className="lg:mt-2">
            <h3 className="text-[1.0625rem] leading-7 font-semibold">{step.name}</h3>
            <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-muted">
              {step.body}
              {step.pack === "standout" ? ` Only in ${pack("standout").name}.` : ""}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
