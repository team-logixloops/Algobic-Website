import type { Metadata } from "next";
import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { Clauses, type ClauseItem } from "@/components/site/clause";
import { Packs } from "@/components/site/courses/packs";
import { Path } from "@/components/site/courses/path";
import { TrackSwitch } from "@/components/site/courses/track-switch";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { Ledger, type LedgerColumn } from "@/components/site/ledger";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { EntryBand } from "@/components/site/pricing/entry-band";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { BrandName } from "@/components/ui/brand-name";
import { JsonLd } from "@/components/ui/json-ld";
import { Rise } from "@/components/ui/scroll-fx";
import { IN_WRITING, TRACKS, pack } from "@/lib/courses";
import { breadcrumbNode, courseListNode, faqNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { COURSE_LENGTH, ENTRY_OFFERS, STAGES, cheapest, rupees } from "@/lib/plans";
import { SITE } from "@/lib/site";

/**
 * `/courses`: what we teach, and how.
 *
 * The page exists because people kept asking one question: what do you actually
 * teach? So it answers in that order. First the list of things you can learn,
 * then the seven steps every course runs through, then what the two packs hold,
 * then the prices, then what you are owed in writing before you pay.
 *
 * There is no syllabus here, and the page says why out loud instead of hoping
 * nobody notices. `/pricing` owns the prices; the short table below reads the
 * same data and links there.
 */

const PATH = "/courses";
const { trialWeek } = ENTRY_OFFERS;

const DESCRIPTION =
  "Tech and non-tech courses that start one to one, with a syllabus written for you and a paid AI subscription included. From web development to sales.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Courses, tech and non-tech",
  description: DESCRIPTION,
});

const PRICE_COLUMNS: readonly LedgerColumn[] = [
  { head: "You are in", rowHeader: true },
  { head: pack("skilled").name },
  { head: pack("seen").name },
] as const;

const PRICE_ROWS = STAGES.map((stage) => [
  stage.label,
  ...(["skilled", "seen"] as const).map((id) => (
    <span key={id} className="text-[clamp(0.9375rem,1.6vw,1.25rem)] font-medium text-foreground">
      {rupees(stage.prices[id])}
    </span>
  )),
]);

const QUESTIONS: readonly { question: string; answer: string; body: string }[] = [
  {
    question: "Why is there no syllabus on this page?",
    answer: "Because yours does not exist until we have talked.",
    body: "Two people can both want web development and need completely different things from it. One has never opened an editor, the other has three half-finished projects. The steps are the same for both. What goes inside them is not.",
  },
  {
    question: "So what do you actually teach?",
    answer: "The fundamentals of one skill, by making you use them.",
    body: "You learn the classic version of the skill properly, the part that does not change when the tools do. Then you use AI to go faster on top of it. You should be able to explain everything you hand in.",
  },
  {
    question: "How long does it take?",
    answer: `${COURSE_LENGTH}, whichever track you pick.`,
    body: "It starts on the day of your first one to one session. The AI subscription is paid for until the last day.",
  },
  {
    question: "Do I need any experience?",
    answer: "No. The first session finds your starting point.",
    body: "If you are a beginner the first rung is small. If you are not, you skip the part you already know, because nobody wrote your syllabus before meeting you.",
  },
  {
    question: "If AI can do it, why learn it?",
    answer: "Because somebody has to know when it is wrong.",
    body: "AI will explain anything to you for free at 3am. It will not notice that you stopped two weeks ago, and it will not tell you that the thing it just made for you is broken.",
  },
  {
    question: "Will this get me a job?",
    answer: "We do not promise one, and you should not trust anybody who does.",
    body: "You leave with work people can open, a profile that points at it, and practice talking about it. Whether someone hires you is decided by someone who does not work here.",
  },
  {
    question: "Can school students join?",
    answer: `Yes, Class 4 to 12, from ${rupees(cheapest("school").price)}.`,
    body: "A parent writes to us and sits in on the first session. Up to Class 8 the AI stays on the coach's screen, and from Class 9 it is used through a family account with a parent's written consent.",
  },
];

const FAQ: readonly ClauseItem[] = QUESTIONS.map((item) => ({
  heading: item.question,
  answer: item.answer,
  body: <p>{item.body}</p>,
}));

export default function CoursesPage() {
  const structuredData = [
    webPageNode({
      path: PATH,
      name: `Courses | ${SITE.name}`,
      description: DESCRIPTION,
      type: "CollectionPage",
    }),
    courseListNode({
      path: PATH,
      name: `${SITE.name} courses`,
      courses: TRACKS.map((track) => ({
        id: track.id,
        name: track.name,
        description: `Builds towards: ${track.towards}`,
      })),
    }),
    breadcrumbNode(PATH, [{ name: "Courses", path: PATH }]),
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
          eyebrow="Courses"
          lines={[{ text: "Get skilled." }, { text: "Get seen", accentSuffix: "\\" }]}
          label="Get skilled. Get seen."
          answer={
            <>
              Pick one thing to get good at, tech or non-tech. <BrandName /> starts
              with a one to one session, writes the syllabus for you after it,
              and hands you a ladder of things to build with a paid AI
              subscription included. Then it makes sure the right people can see
              what you made. Every course runs {COURSE_LENGTH}.
            </>
          }
        >
          <ActionLink href="/contact" strong>
            Start with a question
          </ActionLink>
        </PageMasthead>

        <section
          aria-labelledby="learn-heading"
          className="mx-auto w-full max-w-[110rem] px-[max(1rem,4vw)] pt-[clamp(2.5rem,7vw,5rem)]"
        >
          <h2 id="learn-heading" className="eyebrow text-eyebrow mb-[clamp(1rem,2.5vw,1.5rem)]">
            Pick a side
          </h2>
          <TrackSwitch />
        </section>

        <PageSection
          id="path"
          title="The path"
          shards={3}
          lede={
            <>
              Every course runs on the same seven steps, whatever you are
              learning, and lasts {COURSE_LENGTH}. You do not move to the next one until this one is done.
            </>
          }
        >
          <Path />
        </PageSection>

        <PageSection
          id="packs"
          title="What you get"
          shards={2}
          lede={
            <>
              Being good and being known for it are two different jobs. You can
              buy the first one, or both.
            </>
          }
        >
          <Packs />

          <p className="mt-[clamp(1.25rem,3vw,2rem)] max-w-[64ch] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-relaxed text-muted">
            Why we bother with the second: in an experiment across more than 20
            million LinkedIn members, loose acquaintances helped people change
            jobs more than close friends did. You cannot become an acquaintance
            of somebody who has never seen your work.{" "}
            <a
              href="https://news.mit.edu/2022/weak-ties-linkedin-employment-0915"
              target="_blank"
              rel="noreferrer noopener"
              className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
            >
              MIT News on the study, 2022
            </a>
          </p>
        </PageSection>

        <PageSection
          id="prices"
          title="What it costs"
          shards={2}
          lede={
            <>
              Every track costs the same. The price depends on the year you are
              in on the day you join, so the cheapest time to start is now.
            </>
          }
        >
          <div className="max-w-[60rem]">
            <Ledger
              caption={`Any track, ${COURSE_LENGTH}, GST included`}
              columns={PRICE_COLUMNS}
              rows={PRICE_ROWS}
              minWidth="min-w-0"
            />
            <div className="mt-[clamp(1.25rem,3vw,2rem)] flex flex-wrap items-center gap-x-6 gap-y-4">
              <ActionLink href="/pricing">See every price</ActionLink>
              <p className="text-[0.9375rem] text-muted">
                School courses start at {rupees(cheapest("school").price)}.
              </p>
            </div>
          </div>

          <div className="mt-[clamp(2rem,5vw,3rem)] max-w-[60rem]">
            <EntryBand
              offer={trialWeek}
              heading="Not sure about us? Take one week."
              action="Take the week"
            />
          </div>
        </PageSection>

        <PageSection
          id="in-writing"
          title="Before you pay"
          shards={1}
          lede={
            <>
              You get five things in writing first. If one of them is missing, do
              not pay us.
            </>
          }
        >
          <Rise stagger={0.06} y={26} select="[data-row]">
            <dl className="max-w-[60rem]">
              {IN_WRITING.map((item) => (
                <div
                  key={item.head}
                  data-row
                  className="flex flex-col gap-1 border-t border-line py-[clamp(0.875rem,2.2vw,1.375rem)] sm:flex-row sm:gap-[clamp(1.5rem,4vw,3rem)]"
                >
                  <dt className="shrink-0 font-display text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-tight font-bold text-foreground sm:w-[13rem]">
                    {item.head}
                  </dt>
                  <dd className="max-w-[52ch] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-relaxed text-muted">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>
          </Rise>
        </PageSection>

        <PageSection id="questions" title="Straight answers" shards={1}>
          <div className="max-w-[64rem]">
            <Clauses items={FAQ} />
          </div>
        </PageSection>

        <div className="h-[clamp(2.5rem,7vw,4.5rem)]" />

        <NextDoors
          doors={[
            {
              href: "/pricing",
              label: "Pricing",
              detail: "Every price in rupees, for college, work, school and institutions.",
            },
            {
              href: "/builds",
              label: "The Wall",
              detail: "What we have shipped ourselves, with the prompts and the parts that broke.",
            },
            {
              href: "/start",
              label: "What to build first",
              detail: "Not ready to pay for anything? Five builds you can do tonight for ₹0.",
            },
          ]}
        />

        <SiteCta
          href="/contact"
          hrefLabel="Start with a question"
          line={<>You know what you want to be good at.</>}
          body={
            <>
              Tell us in one line. A person reads it and tells you straight
              whether we are the right place for it.
            </>
          }
        />
      </main>

      <SiteFooter />
    </div>
  );
}
