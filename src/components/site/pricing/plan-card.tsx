import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { rupees, type Plan } from "@/lib/plans";

/** One school or institution plan: name, price, what it is, one button. */
export function PlanCard({ plan }: { plan: Plan }) {
  const school = plan.audience === "school";
  return (
    <section
      id={plan.id}
      aria-labelledby={`${plan.id}-name`}
      className="flex scroll-mt-32 flex-col border border-line p-[clamp(1.25rem,2.5vw,1.75rem)]"
    >
      <h3 id={`${plan.id}-name`} className="text-[1.125rem] leading-snug font-semibold">
        {plan.name}
      </h3>
      <p className="mt-2 text-[1.75rem] leading-none font-semibold tabular-nums">
        {rupees(plan.price)}
      </p>
      <p className="mt-2 text-data text-muted">{plan.length ?? plan.unit}</p>
      <p className="mt-4 leading-relaxed">{plan.ships}</p>
      <ul className="mt-3 mb-6 space-y-1.5 text-[0.9375rem] leading-relaxed text-muted">
        {plan.includes.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <ActionLink
        href={
          school
            ? `/contact?stage=school&class=${plan.id}&plan=school`
            : "/contact?stage=institution&plan=institution"
        }
        label={`${school ? "Choose" : "Ask about"} ${plan.name}`}
        className="mt-auto w-full"
      >
        {school ? "Choose" : "Ask about this"}
      </ActionLink>
    </section>
  );
}
