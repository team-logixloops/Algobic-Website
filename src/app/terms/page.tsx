import type { Metadata } from "next";
import * as React from "react";
import Link from "next/link";
import { Clauses, type ClauseItem } from "@/components/site/clause";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { Ledger } from "@/components/site/ledger";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata, updatedOn } from "@/lib/page-meta";
import { BrandName } from "@/components/ui/brand-name";
import { COURSE_DAYS } from "@/lib/courses";
import { COURSE_LENGTH, ENTRY_OFFERS } from "@/lib/plans";
import { REFUNDS } from "@/lib/refunds";
import { SITE } from "@/lib/site";

/**
 * `/terms`: what the guides promise, and what they do not.
 *
 * `website.md` section 3 requires four positions stated: that build guides are
 * provided as-is with no warranty, that third-party tools carry their own terms
 * and their own prices and their pricing changes are not ours, an IP position
 * on published builds and prompts, and that `/data` figures are our own
 * measurements with a method attached rather than guarantees.
 *
 * All four are below, in plain language, because a legal page nobody can read
 * is a trust cost rather than a trust signal. The clause shape is the same one
 * `/privacy` uses: a heading a person would search for, the position
 * in one line, and the full wording under it.
 *
 * ⚠️ Draft, not legal advice, and not a substitute for review.
 *
 * `noindex` and excluded from the sitemap, for the reasons recorded on
 * `/privacy`. Not disallowed in `robots.txt`, for the same reason.
 */

/* 148 characters. It was 169, which a SERP truncates mid-clause. */
const DESCRIPTION =
  "Build guides here are provided as-is. The tools they use carry their own terms and prices. What you build is yours, and a course follows the refund table.";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms: as-is, and yours",
  description: DESCRIPTION,
  /* Indexed as of 2026-08-09, alongside `/privacy`, for the reasons recorded
     in `sitemap.ts`. `/join` is the only route still carrying `noindex`. */
});

const CLAUSES: readonly ClauseItem[] = [
  {
    heading: "The guides are provided as-is",
    answer: "No warranty. Follow them at your own risk.",
    body: (
      <>
        <p>
          Every build write-up on this site documents something that worked when
          it was written, on the tools and versions named in it, on the date
          printed at the top. Software changes underneath a guide. A model gets
          retrained, a free tier tightens, an interface moves a button, and a
          step stops matching what you see.
        </p>
        <p>
          We correct what we find and we date every correction. We do not promise
          any guide is currently accurate, that following it produces a working
          result, or that a result it produces is fit for anything in particular.
        </p>
      </>
    ),
  },
  {
    heading: "Third-party tools are not ours",
    answer: "Their terms, their prices, their outages.",
    body: (
      <>
        <p>
          Lovable, Bolt, Replit, v0, Emergent, Supabase, Vercel, Google and every
          other service named on this site is operated by somebody else. Your use
          of them is governed by their terms, not by these. What they charge,
          what their free tier includes, and when they change either is entirely
          theirs to decide.
        </p>
        <p>
          So no page here prints their prices. A stale figure is checkable and
          wrong, and a figure we do not print cannot mislead you into a bill
          you did not expect. The only prices on this site are our own, on the
          pricing page.
        </p>
      </>
    ),
  },
  {
    heading: "What you build is yours",
    answer: "Entirely. We claim nothing in it.",
    body: (
      <p>
        Follow a guide, build the thing, ship it, sell it, put it on your resume,
        rewrite it beyond recognition. We take no ownership, no licence, no
        revenue share and no credit requirement in anything you make. There is
        nothing to sign, because we ask for no rights in it.
      </p>
    ),
  },
  {
    heading: "The write-ups and prompts on this site",
    answer: "Read them, use them, adapt them. Do not republish them wholesale.",
    body: (
      <>
        <p>
          The prompts printed on build pages exist to be copied and run. That is
          their entire purpose and using them in your own project needs no
          permission.
        </p>
        <p>
          The write-ups themselves, the screenshots, the failure transcripts and
          the page text are ours. Quote them with attribution and a link. Do not
          republish a page in full, and do not scrape the set of them into a
          competing index. The difference is between using the work and taking
          it.
        </p>
      </>
    ),
  },
  {
    heading: "Our figures are not promises",
    answer: "Sourced and dated, with no guarantee implied.",
    body: (
      <>
        <p>
          Every market figure on the{" "}
          <Link
            href="/data"
            className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
          >
            data page
          </Link>{" "}
          carries the date we checked it, and a note where nobody published how it
          was measured.
        </p>
        <p>
          A time or a cost printed on a build page describes that build. It is
          not a prediction about yours, and it is not a guarantee of any outcome.
        </p>
      </>
    ),
  },
  {
    heading: "Paying for a course",
    answer: "The price on the pricing page is the price. Nothing is charged on this site.",
    body: (
      <>
        <p>
          Every price is in rupees, GST included, on the{" "}
          <Link
            href="/pricing"
            className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
          >
            pricing page
          </Link>
          . College prices go by the year you are in on the day you join. No
          payment is taken through this website.
        </p>
        <p>
          Before you pay, you receive five things in writing: your dates, your
          teacher, your AI subscription and what it costs us, your total, and the
          refund terms printed on this page. Do not pay before you have them.
        </p>
        <p>
          The Trial Week comes off the price of a course you join after it, in
          full. So does the school Trial Build.
        </p>
      </>
    ),
  },
  {
    heading: "The AI subscription",
    answer: "Paid for by us, until your course ends.",
    body: (
      <p>
        Which one you get depends on your course, and it is named in writing
        before you pay. It runs on somebody else&apos;s service and follows that
        service&apos;s rules, including its minimum age. When your{" "}
        {COURSE_LENGTH} are over, keeping it is your choice and your cost. We
        will not sign you up for a renewal.
      </p>
    ),
  },
  {
    heading: "No job promise, ever",
    answer: "We do not guarantee employment. Nobody honest does.",
    body: (
      <p>
        This is not a placement service and it never claims a hiring outcome. A
        guarantee here would be either a lie or a refund liability, and we are
        not interested in either. What a finished build gives you is a live URL
        with your name on it, and what that is worth is decided by people who do
        not work here.
      </p>
    ),
  },
  {
    heading: "Links to other sites",
    answer: "We link out. We do not vouch for what is there.",
    body: (
      <p>
        Pages here link to tool documentation, published research and the sources
        behind figures we print. Those sites are not under our control and their
        content can change after we linked to it. A link is a citation, not an
        endorsement of everything on the far side of it.
      </p>
    ),
  },
  {
    heading: "Changes to these terms",
    answer: "Dated at the top. Bumped only on substantive change.",
    body: (
      <p>
        The date is the date this content last actually changed, set by hand
        rather than by the build. Continuing to use the site after a change means
        the current version applies. There is no account to close and no
        subscription to cancel, so leaving is closing the tab.
      </p>
    ),
  },
];

export default function TermsPage() {
  const structuredData = [
    webPageNode({
      path: "/terms",
      name: `Terms: as-is, and yours | ${SITE.name}`,
      description: DESCRIPTION,
    }),
    breadcrumbNode("/terms", [{ name: "Terms", path: "/terms" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "The terms", accentSuffix: "\\" }]}
          label="The terms"
          meta={`Updated ${updatedOn()}`}
          answer={
            <>
              What you build is yours. The free guides come as they are. Courses
              follow the refund table below.
            </>
          }
        />

        <PageSection
          id="refunds"
          title="If you stop early"
          lede={<>The same for every course.</>}
        >
          <div className="max-w-[48rem]">
            <Ledger
              caption={`Refunds on a ${COURSE_DAYS} day course`}
              columns={[{ head: "When", rowHeader: true }, { head: "You get back" }]}
              rows={REFUNDS.map((row) => [row.when, row.back])}
              minWidth="min-w-0"
            />

            <div className="mt-6 max-w-[62ch] space-y-3 leading-relaxed text-muted">
              <p>
                Day 1 is your first one to one session. To stop, write to us on the{" "}
                <Link
                  href="/contact"
                  className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
                >
                  contact page
                </Link>
                . No reason needed. The day you write is the day that counts, and
                the money goes back the way you paid it, within 10 working days.
              </p>
              <p>
                What your AI subscription cost is written in your terms before you
                pay. If you pay in parts, the same terms say how this table works
                with your split.
              </p>
              <p>
                The {ENTRY_OFFERS.trialWeek.name}, the {ENTRY_OFFERS.trialBuild.name}{" "}
                and the {ENTRY_OFFERS.discoveryCall.name} are refunded in full until
                they start, and not after. Institution plans carry their own refund
                terms in their agreement.
              </p>
              <p>
                None of this takes away a right the law gives you. Where the law
                gives you more, the law wins.
              </p>
            </div>
          </div>
        </PageSection>

        <PageSection id="the-terms" title="Everything else">
          <Clauses items={CLAUSES} />
        </PageSection>

        <p className="frame mt-8 text-data leading-relaxed text-muted">
          <span className="block max-w-[62ch]">
            Written by the people who built this site, and not yet reviewed by a
            lawyer. The terms of a course are also sent to you in writing before you
            pay. <BrandName legal />, a {SITE.parent} company, governed by the laws of
            India.
          </span>
        </p>

        <NextDoors
          doors={[
            {
              href: "/privacy",
              label: "Privacy",
            },
            {
              href: "/data",
              label: "Data",
            },
            {
              href: "/builds",
              label: "Builds",
            },
          ]}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
