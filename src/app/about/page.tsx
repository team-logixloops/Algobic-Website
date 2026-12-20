import type { Metadata } from "next";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { WhatThisIsNot } from "@/components/site/what-this-is-not";
import { BrandName } from "@/components/ui/brand-name";
import { JsonLd } from "@/components/ui/json-ld";
import { articleNode, breadcrumbNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";
import Link from "next/link";

/**
 * `/about`: what this is, why now, and what it is not.
 *
 * The figures live on `/data`, which owns them. This page quotes one and links.
 */

const DESCRIPTION =
  "ALGOBIC is the front door to building: courses that start one to one, and no placement promise. What it is, why now, and what it is not.";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  /* "About | ALGOBIC" is fifteen characters and describes nothing. A title has
     roughly sixty before a SERP truncates it and spending fifteen of them is
     the cheapest miss available. */
  title: "About ALGOBIC and why now",
  description: DESCRIPTION,
});

export default function AboutPage() {
  const structuredData = [
    webPageNode({
      path: "/about",
      name: `About ALGOBIC and why now | ${SITE.name}`,
      description: DESCRIPTION,
      type: "AboutPage",
    }),
    articleNode({
      path: "/about",
      headline: "What ALGOBIC is, and why now",
      description: DESCRIPTION,
    }),
    breadcrumbNode("/about", [{ name: "About", path: "/about" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "The front door", accentSuffix: "\\" }]}
          label="The front door"
          answer={
            <>
              <BrandName /> teaches you a skill by having you build something real
              with it. Tech or non-tech. No degree or coding background needed.
            </>
          }
        />

        <PageSection id="what-we-do" title="What we do">
          <div className="max-w-[60ch] space-y-4 leading-relaxed text-muted sm:text-[1.0625rem]">
            <p>
              You see an app in your feed and think: I could make that. Today you
              can. Most people still do not, because nobody shows them where to
              start.
            </p>
            <p>
              We do. You tell us what you want to learn, and we write your syllabus
              around it. You finish with something real, public and yours.
            </p>
          </div>
        </PageSection>

        <PageSection id="why-now" title="Why now">
          <p className="max-w-[60ch] leading-relaxed text-muted sm:text-[1.0625rem]">
            Between 41% and 46% of new code is now written by AI. You no longer have
            to be a developer to build. You have to know what to ask for, and how to
            check the answer.{" "}
            <Link
              href="/data"
              className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
            >
              Where our numbers come from
            </Link>
            .
          </p>
        </PageSection>

        <PageSection id="what-this-is-not" title="What this is not">
          <WhatThisIsNot />
        </PageSection>

        <NextDoors
          doors={[
            { href: "/manifesto", label: "Manifesto" },
            { href: "/start", label: "What to build first" },
            { href: "/pricing", label: "Pricing" },
          ]}
        />
        <SiteCta line={<>Want to build with us?</>} />
      </main>

      <SiteFooter />
    </div>
  );
}
