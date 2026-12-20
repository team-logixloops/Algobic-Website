import type { Metadata } from "next";
import * as React from "react";
import Link from "next/link";
import { PackCards } from "@/components/site/courses/pack-cards";
import { Path } from "@/components/site/courses/path";
import { Tracks } from "@/components/site/courses/tracks";
import { Faq, type Question } from "@/components/site/faq";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { PATH_STEPS, TRACKS } from "@/lib/courses";
import { breadcrumbNode, courseListNode, faqNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { COURSE_LENGTH, ENTRY_OFFERS, cheapest, rupees } from "@/lib/plans";
import { SITE } from "@/lib/site";

/**
 * `/courses`: what you can learn, how it runs, what it costs.
 *
 * There is no syllabus here on purpose. Each one is written for one person,
 * after the first session, and the first question on the page says so.
 */

const PATH = "/courses";

const DESCRIPTION =
  "Tech and non-tech courses that start one to one, with a syllabus written for you and a paid AI subscription included. From web development to sales.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Courses, tech and non-tech",
  description: DESCRIPTION,
});

const QUESTIONS: readonly Question[] = [
  {
    question: "Where is the syllabus?",
    answer:
      "Yours does not exist until we have talked. We write it after your first one to one session, so it starts where you are.",
  },
  {
    question: "Do I need experience?",
    answer: "No. The first session finds your starting point, and the first build is small.",
  },
  {
    question: "If AI can do it, why learn it?",
    answer:
      "Because somebody has to know when it is wrong. You learn the fundamentals first, then use AI to go faster.",
  },
  {
    question: "Will this get me a job?",
    answer:
      "Nobody honest can promise that. You leave with work people can open, and practice talking about it.",
  },
  {
    question: "Can school students join?",
    answer: `Yes, from Class 4 to 12, from ${rupees(
      cheapest("school").price
    )}. A parent writes to us and sits in on the first session.`,
  },
];

export default function CoursesPage() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd
        nodes={[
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
          faqNode(PATH, QUESTIONS),
        ]}
      />

      <LandingHeader current={PATH} />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "Pick a skill", accentSuffix: "\\" }]}
          label="Pick a skill"
          answer={
            <>
              {TRACKS.length} courses, tech and non-tech. Each one runs{" "}
              {COURSE_LENGTH} and starts one to one.
            </>
          }
        />

        <div className="frame pt-[clamp(1.5rem,3vw,2.5rem)]">
          <h2 className="sr-only">What you can learn</h2>
          <Tracks />
        </div>

        <PageSection id="path" title="How every course works">
          <Path steps={PATH_STEPS} />
        </PageSection>

        <PageSection
          id="prices"
          title="Builder or Standout"
          lede={<>The price goes by the year you are in when you join.</>}
        >
          <PackCards />
          <p className="mt-1.5 text-[0.9375rem] text-muted">
            <Link
              href={`/pricing#${ENTRY_OFFERS.trialWeek.id}`}
              className="font-medium text-accent-ink underline underline-offset-4"
            >
              Try one week for {rupees(ENTRY_OFFERS.trialWeek.price)}
            </Link>{" "}
            or{" "}
            <Link
              href="/pricing#school"
              className="font-medium text-accent-ink underline underline-offset-4"
            >
              see school prices
            </Link>
            .
          </p>
        </PageSection>

        <PageSection id="questions" title="Questions">
          <Faq items={QUESTIONS} />
        </PageSection>

        <SiteCta
          line={<>Not sure what to pick?</>}
          body={<>Ask. A person replies on WhatsApp.</>}
          href="/contact"
          action="Ask us"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
