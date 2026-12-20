import type { Metadata } from "next";
import * as React from "react";
import Link from "next/link";
import { PackCards } from "@/components/site/courses/pack-cards";
import { Faq, type Question } from "@/components/site/faq";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { EntryBand } from "@/components/site/pricing/entry-band";
import { PlanCard } from "@/components/site/pricing/plan-card";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { Tabs } from "@/components/site/tabs";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbNode, faqNode, offerCatalogNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import {
  AUDIENCES,
  type AudienceId,
  COURSE_LENGTH,
  ENTRY_OFFERS,
  PLANS,
  cheapest,
  plansFor,
  rupees,
} from "@/lib/plans";
import { REFUND_HALF_UNTIL } from "@/lib/refunds";
import { SITE } from "@/lib/site";

/**
 * `/pricing`: pick who you are, see what you pay.
 *
 * Every price is printed once. The catalogue below the markup carries all of
 * them for an answer engine, so the page itself does not need a second table.
 */

const PATH = "/pricing";
const { trialWeek, trialBuild, discoveryCall } = ENTRY_OFFERS;

const DESCRIPTION = `${SITE.name} course prices in rupees. From ${rupees(
  cheapest("college").price
)} in college, ${rupees(cheapest("school").price)} in school, and a one week trial for ${rupees(
  trialWeek.price
)}. GST included.`;

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Course prices in rupees",
  description: DESCRIPTION,
});

const QUESTIONS: readonly Question[] = [
  {
    question: "Which price is mine?",
    answer:
      "The year you are in on the day you join, even if you finish in the next one. Graduated and not working yet? Ask us.",
  },
  {
    question: "Is anything added at the end?",
    answer: "No. GST is included. The number on this page is the number you pay.",
  },
  {
    question: "Which AI subscription do I get?",
    answer: `The one your course needs, paid for until your ${COURSE_LENGTH} are over. We tell you which before you pay.`,
  },
  {
    question: "What if I want to stop?",
    answer: `You get everything back before your first session, and everything minus the AI cost in the first 7 days. Until day ${REFUND_HALF_UNTIL} you get half of the course price. After that, nothing, unless we are the ones who stop.`,
  },
  {
    question: "Can I pay in parts?",
    answer: "Ask us. You get the split in writing first. Nothing is charged on this website.",
  },
  {
    question: "Do you guarantee a job?",
    answer: "No. Nobody honest can.",
  },
];

const PANELS: Record<AudienceId, React.ReactNode> = {
  college: <PackCards />,
  school: (
    <>
      <div className="grid gap-5 md:grid-cols-3">
        {plansFor("school").map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
      <p className="mt-4 mb-8 text-[0.9375rem] text-muted">
        Starts one to one, with a parent in the room. Tech and non-tech cost the same.
      </p>
      <EntryBand offer={trialBuild} action="Book a session" />
    </>
  ),
  institutions: (
    <div className="grid gap-5 md:grid-cols-3">
      {plansFor("institutions").map((plan) => (
        <PlanCard key={plan.id} plan={plan} />
      ))}
    </div>
  ),
};

const FOR_WHOM = Object.fromEntries(AUDIENCES.map((item) => [item.id, item.forWhom]));

export default function PricingPage() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: `Pricing | ${SITE.name}`, description: DESCRIPTION }),
          breadcrumbNode(PATH, [{ name: "Pricing", path: PATH }]),
          offerCatalogNode({
            path: PATH,
            name: `${SITE.name} plans`,
            offers: [
              ...PLANS.map((plan) => ({
                id: plan.id,
                name: `${plan.name} (${plan.level ?? FOR_WHOM[plan.audience]})`,
                description: `${plan.ships} ${plan.length ?? COURSE_LENGTH}.`,
                category: FOR_WHOM[plan.audience],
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
          faqNode(PATH, QUESTIONS),
        ]}
      />

      <LandingHeader current={PATH} />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "Start early. Pay less", accentSuffix: "\\" }]}
          label="Start early. Pay less."
          answer={<>The price goes by your year, not by your subject.</>}
        />

        <div className="frame pt-[clamp(1.5rem,3vw,2.5rem)]">
          <h2 className="sr-only">Plans</h2>
          <Tabs
            label="Who the course is for"
            tabs={AUDIENCES.map((audience) => ({
              id: audience.id,
              label: audience.label,
              panel: PANELS[audience.id],
            }))}
          />
        </div>

        <PageSection id="try" title="Try it first">
          <EntryBand offer={trialWeek} action="Take the week" />
          <EntryBand offer={discoveryCall} action="Book the call" />
        </PageSection>

        <PageSection id="questions" title="Before you pay">
          <Faq items={QUESTIONS} />
          <p className="mt-4 text-[0.9375rem] text-muted">
            Full{" "}
            <Link
              href="/terms#refunds"
              className="font-medium text-accent-ink underline underline-offset-4"
            >
              refund terms
            </Link>
            .
          </p>
        </PageSection>

        <SiteCta
          line={<>Still deciding?</>}
          body={<>Ask. A person replies on WhatsApp.</>}
          href="/contact"
          action="Ask us"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
