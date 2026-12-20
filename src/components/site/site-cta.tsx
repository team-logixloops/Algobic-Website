import * as React from "react";
import { ActionLink } from "@/components/site/action-link";

/** The last thing on a page: one line and one button. */
export function SiteCta({
  line,
  body,
  href = "/courses",
  action = "See the courses",
}: {
  line: React.ReactNode;
  body?: React.ReactNode;
  href?: string;
  action?: string;
}) {
  return (
    <section data-site-cta aria-labelledby="site-cta" className="mt-[clamp(3.5rem,8vw,6rem)] bg-surface">
      <div className="frame flex flex-col items-start gap-5 py-[clamp(2.25rem,5vw,3.5rem)] sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div>
          <h2 id="site-cta" className="font-display text-display-l text-balance">
            {line}
          </h2>
          {body ? <p className="mt-2 max-w-[52ch] leading-relaxed text-muted">{body}</p> : null}
        </div>
        <ActionLink href={href} strong className="shrink-0">
          {action}
        </ActionLink>
      </div>
    </section>
  );
}
