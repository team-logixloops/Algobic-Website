import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { PriceTag } from "@/components/site/pricing/price-tag";
import { pack, type PackId } from "@/lib/courses";
import {
  COURSE_LENGTH,
  COURSE_UNIT,
  STAGES,
  plansFor,
  rupees,
  seenExtra,
  waitingCost,
  type Audience,
  type Plan,
  type Stage,
} from "@/lib/plans";

/**
 * The prices as a descent.
 *
 * Each stage of a student's life sits on its own full-bleed ground and the
 * grounds darken in step, in both themes, so the last one is always the darkest
 * ground on the page. Between two stages a band draws across the width with
 * what it costs to arrive at the next one: the same course, for more money,
 * because a year went by.
 *
 * That is the argument of the pricing, made by the layout rather than by a
 * sentence, and it is the only urgency here. It needs no timer because it is
 * true: the price really is tied to the year.
 *
 * Institutions are not a descent. Their plans are separate products, so they
 * sit on one ground with hairlines between them.
 *
 * The one piece of motion is the scroll-drawn rule, the same `.draw-scroll`
 * the rest of the site already uses. Nothing fades in.
 */

/* Grounds live in `globals.css` under "The descent's grounds": the dark theme
   needs its own ramp, and that is two selectors, not a Tailwind variant per
   tier. */
const GROUND: Record<1 | 2 | 3, string> = {
  1: "depth-1 text-foreground",
  2: "depth-2 text-foreground",
  3: "depth-3 text-foreground",
};

const FRAME = "mx-auto w-full max-w-[110rem] px-[max(1rem,4vw)]";
const ANCHOR = "scroll-mt-[clamp(5.25rem,10vw,7rem)]";

/** What the same course costs once you get here, drawn across the width. */
function Later({ stage }: { stage: Stage }) {
  return (
    <div className={`${FRAME} pt-[clamp(1.5rem,4vw,2.75rem)]`}>
      <p className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5">
        <span className="gate-tag bg-accent-ink px-3 py-1 font-mono text-micro font-medium text-background">
          Later
        </span>
        <span className="font-display text-[clamp(1rem,1.7vw,1.25rem)] font-bold">
          The same course, {rupees(waitingCost(stage))} more
        </span>
      </p>
      <span
        aria-hidden="true"
        className="draw-scroll mt-[clamp(0.75rem,2vw,1.125rem)] block h-[2px] w-full bg-accent-ink"
      />
    </div>
  );
}

function Offer({ stage, id }: { stage: Stage; id: PackId }) {
  const { name } = pack(id);
  const pick = stage.recommended?.pack === id ? stage.recommended.reason : null;

  return (
    <div
      id={`${stage.id}-${id}`}
      className={`flex flex-col border-t-2 pt-[clamp(1rem,2.5vw,1.5rem)] ${ANCHOR} ${
        pick ? "border-accent-ink" : "border-line"
      }`}
    >
      <h4 className="font-display text-[clamp(1.125rem,1.9vw,1.5rem)] leading-tight font-bold">
        {name}
      </h4>

      <div className="mt-[clamp(0.75rem,1.8vw,1.125rem)]">
        <PriceTag price={stage.prices[id]} unit={COURSE_UNIT} />
      </div>

      <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">
        {id === "skilled"
          ? `One to one start, your own syllabus, the AI subscription for all ${COURSE_LENGTH}, the build ladder and feedback on every rung.`
          : `${rupees(seenExtra(stage))} more than Skilled. Adds LinkedIn, resume, interview prep and Get seen.`}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-[clamp(1.25rem,3vw,1.75rem)]">
        <ActionLink
          href={`/contact?stage=${stage.id}&plan=${id}`}
          label={`Choose ${name}, ${stage.label}`}
          strong={Boolean(pick)}
        >
          Choose {name}
        </ActionLink>
        {pick ? <p className="font-mono text-micro text-accent-ink">{pick}</p> : null}
      </div>
    </div>
  );
}

function StageStratum({ stage }: { stage: Stage }) {
  return (
    <article
      id={stage.id}
      aria-labelledby={`${stage.id}-name`}
      className={`${ANCHOR} ${GROUND[stage.depth]}`}
    >
      {waitingCost(stage) > 0 ? <Later stage={stage} /> : null}

      <div
        className={`${FRAME} grid gap-y-[clamp(1.75rem,4vw,2.5rem)] py-[clamp(2rem,5.5vw,4.25rem)] lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-x-[clamp(2rem,4.5vw,4.5rem)]`}
      >
        <div>
          <h3 id={`${stage.id}-name`} className="font-display text-display-l text-balance">
            {stage.label}
          </h3>
          <p className="mt-[clamp(0.75rem,2vw,1.125rem)] max-w-[40ch] text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed text-muted">
            {stage.line}
          </p>
        </div>

        <div className="grid gap-x-[clamp(1.5rem,3.5vw,3rem)] gap-y-[clamp(2rem,5vw,2.75rem)] sm:grid-cols-2">
          {/* The wider pack comes first on purpose. The eye sets its sense of
              the price from the first number it meets. */}
          <Offer stage={stage} id="seen" />
          <Offer stage={stage} id="skilled" />
        </div>
      </div>
    </article>
  );
}

function PlanStratum({ plan, ground }: { plan: Plan; ground: boolean }) {
  return (
    <article
      id={plan.id}
      aria-labelledby={`${plan.id}-name`}
      className={`${ANCHOR} ${ground ? GROUND[plan.depth] : "bg-background text-foreground"}`}
    >
      <div
        className={`${FRAME} grid gap-y-[clamp(1.25rem,3vw,1.75rem)] py-[clamp(2rem,5.5vw,4.25rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-x-[clamp(2rem,4.5vw,4.5rem)] ${
          ground ? "" : "border-t border-line"
        }`}
      >
        <div className="min-w-0">
          <p className="font-mono text-micro text-accent-ink">{plan.level}</p>

          <h3 id={`${plan.id}-name`} className="mt-2 font-display text-display-l text-balance">
            {plan.name}
          </h3>

          <p className="mt-[clamp(0.75rem,2vw,1.125rem)] max-w-[52ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-snug">
            {plan.ships}
          </p>

          <ul className="mt-[clamp(1rem,2.5vw,1.5rem)] grid max-w-[64rem] gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {plan.includes.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-2.5 text-[0.9375rem] leading-relaxed text-muted"
              >
                <span
                  aria-hidden="true"
                  className="block h-[0.75rem] w-[1.5px] shrink-0 translate-y-[0.1rem] bg-accent-ink"
                  style={{ transform: "skewX(calc(-1 * var(--slash-angle)))" }}
                />
                {item}
              </li>
            ))}
          </ul>

          {plan.note ? (
            <p className="mt-[clamp(1rem,2.5vw,1.375rem)] max-w-[60ch] text-[0.9375rem] leading-relaxed font-medium">
              {plan.note}
            </p>
          ) : null}

          {plan.length ? (
            <p className="mt-[clamp(1rem,2.5vw,1.375rem)] font-mono text-micro text-muted">
              {plan.length}
            </p>
          ) : null}
        </div>

        <div className="self-start border-t border-line pt-[clamp(1.25rem,3vw,1.5rem)] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-[clamp(1.25rem,2.5vw,2rem)]">
          <PriceTag price={plan.price} unit={plan.unit} chunk={plan.chunk} />

          <div className="mt-[clamp(1.25rem,3vw,1.75rem)]">
            <ActionLink
              href={
                plan.audience === "school"
                  ? `/contact?stage=school&class=${plan.id}&plan=school`
                  : "/contact?stage=institution&plan=institution"
              }
              label={`Ask about ${plan.name}`}
            >
              {plan.audience === "school" ? `Choose ${plan.name}` : "Ask about this"}
            </ActionLink>
          </div>

          {plan.assurance ? (
            <p className="mt-4 max-w-[34ch] text-[0.875rem] leading-relaxed text-muted">
              {plan.assurance}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function PlanDescent({
  audience,
  before,
}: {
  audience: Audience;
  /** Anything that belongs above the first price, like what each pack holds. */
  before?: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${audience.id}-plans`}>
      <div className={`${FRAME} pt-[clamp(2rem,5vw,3.5rem)] pb-[clamp(1.25rem,3vw,2rem)]`}>
        <h2 id={`${audience.id}-plans`} className="eyebrow text-eyebrow">
          {audience.label}
        </h2>
        <p className="mt-3 font-display text-[clamp(1.125rem,2vw,1.5rem)] leading-tight font-bold">
          {audience.forWhom}
        </p>
        <p className="mt-3 max-w-[64ch] text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed text-muted">
          {audience.lede}
        </p>
      </div>

      {before ? <div className={`${FRAME} pb-[clamp(1.5rem,4vw,2.5rem)]`}>{before}</div> : null}

      {audience.id === "college"
        ? STAGES.map((stage) => <StageStratum key={stage.id} stage={stage} />)
        : plansFor(audience.id).map((plan) => (
            <PlanStratum key={plan.id} plan={plan} ground={audience.id === "school"} />
          ))}
    </section>
  );
}
