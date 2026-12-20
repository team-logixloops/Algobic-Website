import type { Metadata } from "next";
import * as React from "react";
import Link from "next/link";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { Clauses, type ClauseItem } from "@/components/site/clause";
import { Ledger, type LedgerColumn } from "@/components/site/ledger";
import { Packs } from "@/components/site/courses/packs";
import { EntryBand } from "@/components/site/pricing/entry-band";
import { PlanDescent } from "@/components/site/pricing/plan-descent";
import { PlanSwitch, type PlanFolder } from "@/components/site/pricing/plan-switch";
import { JsonLd } from "@/components/ui/json-ld";
import {
  breadcrumbNode,
  faqNode,
  offerCatalogNode,
  webPageNode,
} from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import {
  AUDIENCES,
  type AudienceId,
  COURSE_LENGTH,
  ENTRY_OFFERS,
  PLANS,
  STAGES,
  cheapest,
  plansFor,
  rupees,
} from "@/lib/plans";
import { REFUND_HALF_UNTIL } from "@/lib/refunds";
import { SITE } from "@/lib/site";
import { BrandName } from "@/components/ui/brand-name";

const PATH = "/pricing";

const COLLEGE_FROM = cheapest("college");
const SCHOOL_FROM = cheapest("school");
const { trialWeek, trialBuild, discoveryCall } = ENTRY_OFFERS;

const DESCRIPTION = `${SITE.name} course prices in rupees. From ${rupees(
  COLLEGE_FROM.price
)} in college, ${rupees(SCHOOL_FROM.price)} in school, and a one week trial for ${rupees(
  trialWeek.price
)}. GST included.`;

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Course prices in rupees",
  description: DESCRIPTION,
});

/* ---------------------------------------------------------------------------
   The questions a buyer asks before paying.

   Plain strings, not JSX, because the same text is emitted as `FAQPage` markup
   and `faqNode` requires the markup to say exactly what the page says. Every
   answer restates a term already set elsewhere on this page or in `PLANS`;
   none of them introduces a policy.
--------------------------------------------------------------------------- */

const QUESTIONS: readonly { question: string; answer: string; body: string }[] = [
  {
    question: "Which price is mine?",
    answer: "The year you are in on the day you join.",
    body: "Join in 2nd year and you pay the 2nd year price, even if you finish in 3rd. A graduate who is not working yet writes to us and we tell you which price applies before you pay.",
  },
  {
    question: "Does a tech course cost more than a non-tech one?",
    answer: "No. Every track costs the same.",
    body: "You pay by where you are in life, not by subject. Choose the thing you want to be good at and leave the price out of it.",
  },
  {
    question: "What does the extra money buy in Skilled + Seen?",
    answer: "LinkedIn, resume, interview prep and Get seen.",
    body: "Skilled makes you good at the thing. Skilled + Seen also puts the work where people can find it and gets you ready to talk about it. If nobody needs to find you this year, take Skilled.",
  },
  {
    question: "Can I try it before I pay for a course?",
    answer: `Yes. One week, one project, ${rupees(trialWeek.price)}.`,
    body: `Pick any domain, tech or non-tech. What you make is yours either way. If you join after it, the full ${rupees(
      trialWeek.price
    )} comes off your course.`,
  },
  {
    question: "Is GST extra?",
    answer: "No. Every price here includes it.",
    body: "The number on this page is the number you pay. Nothing is added at the end.",
  },
  {
    question: "How long is a course?",
    answer: `${COURSE_LENGTH}, for every track and every class.`,
    body: "It starts on the day of your first one to one session. How many hours a week you need comes to you in writing before you pay.",
  },
  {
    question: "What if I want to stop?",
    answer: `Everything back before your first session. Half back until day ${REFUND_HALF_UNTIL}.`,
    body: `In the first 7 days you get everything except what your AI subscription cost. From day 8 to day ${REFUND_HALF_UNTIL} you get half of the course price. After that there is no refund. If we are the ones who stop, you get back the share we did not teach, whatever day it is.`,
  },
  {
    question: "Can I pay in parts?",
    answer: "Ask in the form. The split comes to you in writing first.",
    body: "Nothing is charged on this website. Before you pay, you get your dates, your teacher, your AI subscription, your total and the refund terms in writing.",
  },
  {
    question: "Which AI subscription do I get, and for how long?",
    answer: `The one your course needs, for all ${COURSE_LENGTH}.`,
    body: "A designer and a web developer do not need the same one. Yours is named in writing before you pay, and it is paid for until your course ends. Keeping it after that is your choice and your cost.",
  },
  {
    question: "Do you guarantee a job?",
    answer: "No. Nobody honest can.",
    body: "An offer is decided by a person who does not work here. What we can do is make sure you have real work to show, a profile that shows it, and practice answering questions about it.",
  },
  {
    question: "Will my child get their own AI account?",
    answer: "Not in Class 4 to 8.",
    body: "Up to Class 8 the AI stays on the coach's screen: your child gives the instructions and the coach types. From Class 9 it is used through a family account, only with a parent's written consent.",
  },
];

const FAQ: readonly ClauseItem[] = QUESTIONS.map((item) => ({
  heading: item.question,
  answer: item.answer,
  body: <p>{item.body}</p>,
}));

/* ---------------------------------------------------------------------------
   Every plan as one flat table.

   The descent is for a person deciding. This is for anyone comparing, and for
   the engine that will quote it: one row per plan, both prices, no tabs to
   open. It repeats the descent on purpose, the same way `/tools` keeps its
   comparison as a real table beside the prose.
--------------------------------------------------------------------------- */

const TABLE_COLUMNS: readonly LedgerColumn[] = [
  { head: "Plan", rowHeader: true },
  { head: "For" },
  { head: "Price" },
  /* Left out on a phone, where the column that matters is the price and a
     fourth one pushes it off the screen. Every row links to the plan, which
     says the same thing. */
  { head: "Covers", className: "hidden sm:table-cell" },
] as const;

const AUDIENCE_LABEL = Object.fromEntries(
  AUDIENCES.map((audience) => [audience.id, audience.forWhom])
);

/** "Skilled, 1st or 2nd year", but just "Class 6 to 8", which says it already. */
function whoFor(plan: (typeof PLANS)[number]): string {
  return plan.audience === "college" && plan.level ? plan.level : AUDIENCE_LABEL[plan.audience];
}

const TABLE_ROWS = [
  ...PLANS.map((plan) => ({
    id: plan.id,
    name: plan.name,
    who: whoFor(plan),
    price: plan.price,
    covers: plan.length ?? COURSE_LENGTH,
  })),
  ...[trialWeek, trialBuild, discoveryCall].map((offer) => ({
    id: offer.id,
    name: offer.name,
    who: offer.forWhom,
    price: offer.price,
    covers: offer.length,
  })),
].map((row) => [
  <a
    key={`${row.id}-name`}
    href={`#${row.id}`}
    className="font-display font-bold text-foreground underline decoration-line underline-offset-4 hover:decoration-accent-ink"
  >
    {row.name}
  </a>,
  <span key={`${row.id}-for`} className="text-[0.875rem] text-muted">
    {row.who}
  </span>,
  <span key={`${row.id}-price`} className="font-mono text-data font-bold text-foreground">
    {rupees(row.price)}
  </span>,
  <span key={`${row.id}-covers`} className="font-mono text-data text-foreground">
    {row.covers}
  </span>,
]);

/* ---------------------------------------------------------------------------
   The three folders.

   Each folder holds one group's prices as files, the lowest at the back and
   the highest nearest the glass. The first one is printed as a picture rather
   than a sheet, so the lowest price is the one the eye finds in the fan.

   The artwork is generated from the brand's own colours, never fetched:
   orange ink for college, paper and orange for school, the violet for
   institutions. Each recipe runs from the darkest value in the palette to the
   lightest so the liquid shading has the whole range to work in.
--------------------------------------------------------------------------- */

const FOLDER_LOOK: Record<
  AudienceId,
  Pick<PlanFolder, "tone" | "art" | "seed">
> = {
  college: {
    tone: "dark",
    seed: 7,
    art: {
      style: "marble",
      colors: ["#0b0a0c", "#2a1406", "#9c3d06", "#ff7712", "#ffb37a", "#1a1210", "#f7f5f2"],
      scale: 0.66,
      warp: 3.2,
      angle: -0.5,
      gloss: 0.5,
      veins: 0.45,
    },
  },
  school: {
    tone: "light",
    seed: 4,
    art: {
      style: "streak",
      colors: ["#f7f5f2", "#efebe4", "#ffd2ad", "#ff9a4d", "#ff7712", "#e7dcff", "#f2eef7"],
      scale: 0.7,
      warp: 1.5,
      angle: -0.62,
      gloss: 0.2,
      veins: 0,
    },
  },
  institutions: {
    tone: "dark",
    seed: 12,
    art: {
      style: "marble",
      colors: ["#08070c", "#1c1430", "#4d2a8a", "#8847e4", "#a97cf0", "#211c2a", "#f2eef7"],
      scale: 0.72,
      warp: 3.4,
      angle: 0.8,
      gloss: 0.5,
      veins: 0.5,
    },
  },
};

/** One file per stage, not per price: six files would not fan legibly. */
function filesFor(id: AudienceId) {
  if (id === "college") {
    return STAGES.map((stage) => ({
      name: stage.label,
      meta: `from ${rupees(stage.prices.skilled)}`,
      href: `#${stage.id}`,
    }));
  }
  return plansFor(id).map((plan) => ({
    name: plan.name,
    meta: rupees(plan.price),
    href: `#${plan.id}`,
  }));
}

const FOLDERS: readonly PlanFolder[] = AUDIENCES.map((audience) => ({
  id: audience.id,
  label: audience.label,
  meta: `from ${rupees(cheapest(audience.id).price)}`,
  ...FOLDER_LOOK[audience.id],
  files: filesFor(audience.id).map((file, i) => ({
    ...file,
    /* School's own art is pale, and a file's name is set in white over its
       picture, so school borrows college's darker ink to stay readable. */
    ...(i === 0
      ? { art: FOLDER_LOOK[audience.id === "school" ? "college" : audience.id].art }
      : {}),
  })),
}));

export default function PricingPage() {
  const structuredData = [
    webPageNode({
      path: PATH,
      name: `Pricing | ${SITE.name}`,
      description: DESCRIPTION,
    }),
    breadcrumbNode(PATH, [{ name: "Pricing", path: PATH }]),
    offerCatalogNode({
      path: PATH,
      name: `${SITE.name} plans`,
      offers: [
        ...PLANS.map((plan) => ({
          id: plan.id,
          name: `${plan.name} (${whoFor(plan)})`,
          description: `${plan.ships} ${plan.length ?? COURSE_LENGTH}.`,
          category: AUDIENCE_LABEL[plan.audience],
          price: plan.price,
        })),
        ...[trialWeek, trialBuild, discoveryCall].map((offer) => ({
          id: offer.id,
          name: offer.name,
          description: `${offer.ships} ${offer.length}.`,
          category: "Entry",
          price: offer.price,
        })),
      ],
    }),
    faqNode(
      PATH,
      QUESTIONS.map((item) => ({
        question: item.question,
        answer: `${item.answer} ${item.body}`,
      }))
    ),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader current={PATH} />

      <main className="flex-1">
        <PageMasthead
          eyebrow="Pricing"
          lines={[{ text: "Start early." }, { text: "Pay less", accentSuffix: "\\" }]}
          label="Start early. Pay less."
          answer={
            <>
              Every <BrandName /> price, in rupees, on one page. All tracks cost
              the same, tech or non-tech. What changes the price is your year:{" "}
              {rupees(STAGES[0].prices.skilled)} in 1st or 2nd year,{" "}
              {rupees(STAGES[1].prices.skilled)} in 3rd or 4th, and{" "}
              {rupees(STAGES[2].prices.skilled)} once you are working. School
              courses start at {rupees(SCHOOL_FROM.price)}. Every course runs{" "}
              {COURSE_LENGTH}, and GST is included.
            </>
          }
        />

        <PlanSwitch folders={FOLDERS}>
          {AUDIENCES.map((audience) => (
            <PlanDescent
              key={audience.id}
              audience={audience}
              before={
                audience.id === "college" ? (
                  <Packs />
                ) : audience.id === "school" ? (
                  <EntryBand
                    offer={trialBuild}
                    heading="Let your child try one session first."
                    action="Book the session"
                  />
                ) : undefined
              }
            />
          ))}
        </PlanSwitch>

        <div className="mx-auto grid w-full max-w-[110rem] gap-[clamp(1rem,2.5vw,1.5rem)] px-[max(1rem,4vw)] py-[clamp(2.5rem,7vw,4.5rem)]">
          <EntryBand
            offer={trialWeek}
            heading="Not sure about us? Take one week."
            action="Take the week"
          />
          <EntryBand
            offer={discoveryCall}
            heading="Not sure what to learn?"
            action="Book the call"
          />
        </div>

        <PageSection
          id="all-plans"
          title="Every price"
          shards={3}
          lede={
            <>
              Every price in one table, for comparing side by side. Select a
              name to jump to what it includes.
            </>
          }
        >
          <div className="max-w-[76rem]">
            <Ledger
              caption={`${SITE.signature} pricing, in rupees, GST included`}
              columns={TABLE_COLUMNS}
              rows={TABLE_ROWS}
              minWidth="sm:min-w-[38rem]"
            />
          </div>
        </PageSection>

        <PageSection
          id="questions"
          title="Before you pay"
          shards={2}
          lede={
            <>
              What people ask before they pay, answered straight. The refund
              table is on the{" "}
              <Link
                href="/terms#refunds"
                className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
              >
                terms page
              </Link>
              .
            </>
          }
        >
          <div className="max-w-[64rem]">
            <Clauses items={FAQ} />
          </div>
        </PageSection>

        <div className="h-[clamp(2.5rem,7vw,4.5rem)]" />

        <NextDoors
          doors={[
            {
              href: "/courses",
              label: "Courses",
              detail: "What you can learn, and the seven steps every course follows.",
            },
            {
              href: "/start",
              label: "What to build first",
              detail: "Five first builds you can do tonight, before paying for anything.",
            },
            {
              href: "/builds",
              label: "The Wall",
              detail: "Every build we have shipped, with its prompts and its rupee cost.",
            },
          ]}
        />

        <SiteCta
          href="/contact"
          hrefLabel="Start with a question"
          line={<>The best year to start is this one.</>}
          body={
            <>
              The price follows your year, and your year only goes up. A person
              replies with dates, a teacher, the total and the refund terms in
              writing. You decide after reading them.
            </>
          }
        />
      </main>

      <SiteFooter />
    </div>
  );
}
