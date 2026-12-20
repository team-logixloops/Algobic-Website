import type { Metadata } from "next";
import * as React from "react";
import Link from "next/link";
import { Clauses, type ClauseItem } from "@/components/site/clause";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { BrandName } from "@/components/ui/brand-name";
import { SITE } from "@/lib/site";

/**
 * `/privacy`: what this site collects, why, and how to make it go away.
 *
 * Rewritten on 2026-12-21 in the same change that shipped the two forms, which
 * is what the old version of this page promised would happen. `website.md`
 * section 3 asks for six things stated plainly: what is collected, why, who
 * processes it by name, how long it is kept, how to ask for deletion, and a real
 * way to reach us. The order of the clauses is that list.
 *
 * The fields named below must match `src/lib/leads.ts` exactly. Adding a field
 * to a form without adding it here turns an honest policy into a false one.
 *
 * ⚠️ **This is a draft, not legal advice.** India's DPDP Rules, 2025 were
 * notified in November 2025 and the duties that apply to a form like ours start
 * 18 months after that, in May 2027. It is written to meet them now, and it
 * still needs a lawyer's eye.
 */

const DESCRIPTION =
  "What the contact and ambassador forms collect, why, who holds it, and how to get it deleted. No cookies, no advertising trackers, nothing sold.";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy: what we keep and why",
  description: DESCRIPTION,
  /* Indexed as of 2026-08-09. `website.md` section 2 always recorded the
     `noindex` here as a preference rather than a rule, and reversible. This
     page now carries specific, checkable claims rather than boilerplate, and a
     privacy page that can be found is worth more as visible proof than a
     private one is as saved crawl budget. */
});

const CLAUSES: readonly ClauseItem[] = [
  {
    heading: "What this site collects about you",
    answer: "Only what you type into a form and send.",
    body: (
      <>
        <p>
          There are two forms. The{" "}
          <Link
            href="/contact"
            className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
          >
            contact form
          </Link>{" "}
          asks for your name, your WhatsApp number, where you are in life, the
          course and plan you are curious about, and, if you like, an email and a
          message. A parent is also asked which class their child is in. We do
          not ask for the child&apos;s name.
        </p>
        <p>
          The{" "}
          <Link
            href="/ambassadors"
            className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
          >
            ambassador form
          </Link>{" "}
          asks for your name, WhatsApp number, email, college, city, year, what
          you would do in your first week, and, if you like, a link to your
          profile.
        </p>
        <p>
          If you send neither, all we ever record is that a page was opened, with
          nothing attached to you.
        </p>
      </>
    ),
  },
  {
    heading: "Why we ask for it",
    answer: "To reply to you. Nothing else.",
    body: (
      <p>
        We use it to answer your question, talk about a course, or decide on your
        application. We do not sell it, rent it, share it with advertisers or add
        you to a broadcast list. Sending a form means you agree to be contacted
        about that one thing by WhatsApp, phone or email, and you can take that
        back at any time.
      </p>
    ),
  },
  {
    heading: "Who holds it",
    answer: "Google and Vercel carry it. Only we read it.",
    body: (
      <p>
        What you send passes through Vercel, which hosts this website, and is
        saved in a private Google Sheet. If we reply on WhatsApp, Meta carries
        that message. All three can process data outside India. We do not give
        any of them permission to use it for anything of their own.
      </p>
    ),
  },
  {
    heading: "How long we keep it",
    answer: "Up to 12 months, unless you join.",
    body: (
      <p>
        A message or an application is deleted within 12 months of the day you
        sent it. If you join a course or become an ambassador, we keep what we
        need for that while it lasts, and for as long afterwards as tax and
        accounting law requires.
      </p>
    ),
  },
  {
    heading: "If you are under 18",
    answer: "A parent or guardian has to write to us.",
    body: (
      <p>
        Both forms are for people aged 18 or older. For a school course, a parent
        fills in the contact form and gives consent in writing before anything
        about the child is recorded. If we find out that somebody under 18 sent
        us their own details, we delete them.
      </p>
    ),
  },
  {
    heading: "Cookies and tracking",
    answer: "No cookies. No cross-site tracking. No advertising pixels.",
    body: (
      <>
        <p>
          This site sets no cookies at all, which is why there is no consent
          banner. It runs no session recording, no advertising pixel, no
          retargeting tag and no social embed.
        </p>
        <p>
          One thing is stored on your device: your light or dark theme choice,
          saved by your browser under the key{" "}
          <code className="font-mono text-[0.95em] text-foreground">
            algobic-theme
          </code>
          . It never leaves the device, it is not readable by us, and clearing
          your browser storage removes it.
        </p>
      </>
    ),
  },
  {
    heading: "The analytics script, named",
    answer: "Plausible. Cookieless, no personal data, EU-hosted.",
    body: (
      <>
        <p>
          Page views are counted by{" "}
          <a
            href="https://plausible.io/privacy-focused-web-analytics"
            className="group inline-flex items-baseline gap-1.5 text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
          >
            Plausible
            <span aria-hidden="true" className="slash-glyph">
              \
            </span>
          </a>
          , loaded from{" "}
          <code className="font-mono text-[0.95em] text-foreground">
            plausible.io
          </code>
          . It records the page address, the site you arrived from, and a coarse
          browser, operating system, device type and country. It sets no cookie,
          stores no IP address, builds no profile, and does not follow you to
          any other website.
        </p>
        <p>
          It answers one question: which pages people actually reach. That
          decides which build gets written next, and it is the only reason a
          third-party script is worth loading here at all.
        </p>
        <p>
          If you would rather not be counted, any content blocker stops it. So
          does your browser&apos;s Do Not Track setting. Nothing on this site
          breaks when it is blocked, because nothing here depends on it.
        </p>
      </>
    ),
  },
  {
    heading: "Fonts and assets",
    answer: "Self-hosted. One external origin on the whole site.",
    body: (
      <p>
        Typefaces are self-hosted rather than fetched from a font CDN, so
        loading a page does not tell a font provider that you visited. The
        content security policy on every response pins images, fonts and styles
        to this origin and permits exactly one external origin,{" "}
        <code className="font-mono text-[0.95em] text-foreground">
          plausible.io
        </code>
        , for the script above. All of it is checkable in your browser&apos;s
        network tab in about ten seconds.
      </p>
    ),
  },
  {
    heading: "If you message us on Instagram",
    answer: "Meta processes it, under Meta's policy, not this one.",
    body: (
      <p>
        A message you send on Instagram is handled by Meta on their
        infrastructure and under their terms, exactly as any other Instagram
        message is. If you would rather we did not keep it, say so in the thread
        and it gets deleted from our side. Meta&apos;s own retention is theirs,
        and we cannot speak for it.
      </p>
    ),
  },
  {
    heading: "How to see it, fix it or delete it",
    answer: "Write to us. A person does it.",
    body: (
      <>
        <p>
          Use the{" "}
          <Link
            href="/contact"
            className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
          >
            contact form
          </Link>{" "}
          or message{" "}
          <a
            href={SITE.instagramDm}
            target="_blank"
            rel="noreferrer noopener"
            className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
          >
            @{SITE.instagramHandle} on Instagram
          </a>{" "}
          from the number or account you used, and say what you want: a copy, a
          correction, or everything deleted. We confirm when it is done.
        </p>
        <p>
          If we handle it badly, India&apos;s Digital Personal Data Protection Act,
          2023 gives you the right to complain to the Data Protection Board of
          India.
        </p>
      </>
    ),
  },
  {
    heading: "Changes to this page",
    answer: "Dated at the top. Never edited quietly.",
    body: (
      <p>
        The date at the top of this page is the date its content last actually
        changed, bumped by hand rather than by the build, which is the only way
        the date means anything. Substantive changes are made in the same commit
        as whatever caused them.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  const structuredData = [
    webPageNode({
      path: "/privacy",
      name: `Privacy: what we keep and why | ${SITE.name}`,
      description: DESCRIPTION,
    }),
    breadcrumbNode("/privacy", [{ name: "Privacy", path: "/privacy" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader />

      <main className="flex-1">
        <PageMasthead
          eyebrow="Privacy"
          lines={[{ text: "Asked for," }, { text: "not taken", accentSuffix: "\\" }]}
          label="Asked for, not taken"
          answer={
            <>
              We hold only what you type into a form and choose to send. It is
              used to reply to you, kept in a private Google Sheet, never sold,
              and deleted within 12 months unless you join. No cookies, no
              advertising trackers. One script counts page views and cannot
              identify you.
            </>
          }
        />

        <PageSection
          id="the-policy"
          title="In full"
          shards={2}
          lede={
            <>
              Plain answers, in the order people ask them. The mono line under each heading
              is the answer; the paragraph is why. A policy nobody can read is a
              trust cost, not a trust signal.
            </>
          }
        >
          <div className="max-w-[74rem]">
            <Clauses items={CLAUSES} />
          </div>
        </PageSection>

        <PageSection id="the-caveat" title="One caveat" shards={0}>
          <div className="max-w-[62ch] space-y-4 text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-relaxed text-muted">
            <p>
              This page is written by the people who built the site, not by a
              lawyer. It is an accurate description of what the site does. It is
              not legal advice.
            </p>
            <p>
              <BrandName legal />, a {SITE.parent} company, India. Reachable through
              the{" "}
              <Link
                href="/contact"
                className="group inline-flex items-baseline gap-1.5 text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
              >
                contact page
                <span aria-hidden="true" className="slash-glyph">
                  \
                </span>
              </Link>
              .
            </p>
          </div>
        </PageSection>

        <div className="h-[clamp(2.5rem,7vw,4.5rem)]" />

        <NextDoors
          doors={[
            {
              href: "/terms",
              label: "Terms",
              detail:
                "What the build guides promise, what they do not, and who owns what you build.",
            },
            {
              href: "/pricing",
              label: "Pricing",
              detail: "Every price in rupees, on one page.",
            },
            {
              href: "/about",
              label: "About",
              detail: "Who is behind this and what it refuses to be.",
            },
          ]}
        />
        <SiteCta
          action={false}
          line={<>Your number is not a product.</>}
          body={
            <>
              You gave it to us so we could answer you. That is the only thing it
              gets used for, and one message makes us forget it.
            </>
          }
        />
      </main>

      <SiteFooter />
    </div>
  );
}
