import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { PACKS } from "@/lib/courses";
import { COURSE_LENGTH, STAGES, rupees } from "@/lib/plans";

/**
 * The two packs, what is in each, and every price.
 *
 * All six prices show at once. They used to sit in three bands and then again
 * in a table, and nobody could compare them without scrolling back.
 */
export function PackCards() {
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {PACKS.map((item) => (
          <section
            key={item.id}
            id={item.id}
            aria-labelledby={`pack-${item.id}`}
            className={`flex scroll-mt-32 flex-col border p-[clamp(1.25rem,2.5vw,2rem)] ${
              item.id === "standout" ? "border-foreground bg-surface" : "border-line"
            }`}
          >
            <h3 id={`pack-${item.id}`} className="font-display text-display-l">
              {item.name}
            </h3>
            <p className="mt-1.5 text-muted">{item.line}</p>

            <dl className="mt-5 border-t border-line">
              {STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-2.5"
                >
                  <dt className="text-[0.9375rem]">{stage.label}</dt>
                  <dd className="text-[1.25rem] font-semibold tabular-nums">
                    {rupees(stage.prices[item.id])}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-5 mb-6 space-y-2 text-[0.9375rem]">
              {item.includes.map((line) => (
                <li key={line} className="flex gap-3">
                  <svg aria-hidden="true" viewBox="0 0 12 10" className="mt-[0.45rem] h-2.5 w-3 shrink-0 text-accent-ink">
                    <path d="M1 5l3.5 3.5L11 1.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
                  </svg>
                  {line}
                </li>
              ))}
            </ul>

            <ActionLink
              href={`/contact?plan=${item.id}`}
              strong={item.id === "standout"}
              className="mt-auto w-full"
            >
              Choose {item.name}
            </ActionLink>
          </section>
        ))}
      </div>
      <p className="mt-4 text-[0.9375rem] text-muted">
        {COURSE_LENGTH}, GST included. Tech and non-tech cost the same.
      </p>
    </>
  );
}
