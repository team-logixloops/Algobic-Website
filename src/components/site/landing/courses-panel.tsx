import * as React from "react";
import Link from "next/link";
import { ActionLink } from "@/components/site/action-link";
import { Rise } from "@/components/ui/scroll-fx";
import { SIDES, tracksFor } from "@/lib/courses";
import { COURSE_LENGTH, cheapest, rupees } from "@/lib/plans";

/**
 * What is for sale, on the one page most people see.
 *
 * The same two words `/courses` opens on, at the same scale, so arriving there
 * feels like the next screen rather than another site. Each word is a link to
 * its own side. Everything a person needs to decide whether to click is here:
 * what can be learned, how it starts, and the lowest price.
 */
export function CoursesPanel() {
  return (
    <Rise stagger={0.1} y={34} className="flex flex-1 flex-col justify-center">
      <p className="font-display text-[clamp(1.5rem,8.6vw,9rem)] leading-none font-bold tracking-[-0.035em] whitespace-nowrap">
        {SIDES.map((side, i) => (
          <React.Fragment key={side.id}>
            {i > 0 ? (
              <span aria-hidden="true" className="px-[0.04em] text-accent">
                \
              </span>
            ) : null}
            <Link
              href={`/courses#${side.id}`}
              className="transition-colors duration-200 hover:text-accent-ink"
            >
              {side.label}
            </Link>
          </React.Fragment>
        ))}
      </p>

      <div className="mt-[clamp(1.75rem,4vw,3rem)] grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-6 sm:grid-cols-2">
        {SIDES.map((side) => (
          <ul key={side.id} aria-label={side.label} className="border-t border-line pt-4">
            {tracksFor(side.id).map((track) => (
              <li
                key={track.id}
                className="text-[clamp(0.9375rem,1.4vw,1.125rem)] leading-[1.75] text-muted"
              >
                {track.name}
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="mt-[clamp(1.75rem,4vw,3rem)] flex flex-wrap items-center gap-x-8 gap-y-5">
        <ActionLink href="/courses" strong>
          See how a course works
        </ActionLink>
        <p className="max-w-[44ch] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-relaxed text-muted">
          {COURSE_LENGTH}. Starts one to one, with a syllabus written for you. From{" "}
          {rupees(cheapest("college").price)} in college and{" "}
          {rupees(cheapest("school").price)} in school.
        </p>
      </div>
    </Rise>
  );
}
