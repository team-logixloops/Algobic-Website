import * as React from "react";
import { PACKS } from "@/lib/courses";

/**
 * Skilled, and Skilled + Seen.
 *
 * The second one sits on the opposite theme's ground, so it is the lit half of
 * the pair: being seen, shown rather than described. Used on `/courses` to
 * explain the two and on `/pricing` so nobody has to leave the prices to
 * remember what they buy.
 */
export function Packs({ headingLevel = "h3" }: { headingLevel?: "h3" | "h4" }) {
  const Heading = headingLevel;

  return (
    <div className="grid border border-line md:grid-cols-2">
      {PACKS.map((item) => (
        <section
          key={item.id}
          aria-labelledby={`pack-${item.id}`}
          className={`px-[clamp(1.125rem,3vw,2.25rem)] py-[clamp(1.5rem,3.5vw,2.5rem)] ${
            item.id === "seen" ? "ground-flip bg-background text-foreground" : ""
          }`}
        >
          <Heading
            id={`pack-${item.id}`}
            className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-bold text-foreground"
          >
            {item.name}
          </Heading>
          <p className="mt-2 text-[clamp(1rem,1.4vw,1.125rem)] leading-snug text-foreground">
            {item.line}
          </p>

          <ul className="mt-[clamp(1.125rem,2.5vw,1.625rem)] space-y-3">
            {item.includes.map((line) => (
              <li
                key={line}
                className="flex items-baseline gap-3 text-[0.9375rem] leading-relaxed text-muted"
              >
                <span
                  aria-hidden="true"
                  className="block h-[0.75rem] w-[1.5px] shrink-0 translate-y-[0.1rem] bg-accent-ink"
                  style={{ transform: "skewX(calc(-1 * var(--slash-angle)))" }}
                />
                {line}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
