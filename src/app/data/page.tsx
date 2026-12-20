import type { Metadata } from "next";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { Rows } from "@/components/site/rows";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { citation, DATASETS } from "@/lib/datasets";
import { WHY_NOW } from "@/lib/evidence";
import { breadcrumbNode, itemListNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";

/**
 * `/data`: every figure the site prints, and what we mean to measure ourselves.
 *
 * Two different things, kept apart. The figures are other people's and live in
 * `evidence.ts` with the date we checked each one. The measurements are ours,
 * and until one has run the page says there is nothing to report. No `Dataset`
 * schema until then either: that would claim data we do not have.
 */

const DESCRIPTION =
  "Published measurements with the method under each one, plus every market figure this site prints, dated and marked with how far to trust it.";

export const metadata: Metadata = pageMetadata({
  path: "/data",
  title: "Data and method",
  description: DESCRIPTION,
});

export default function DataPage() {
  const structuredData = [
    webPageNode({
      path: "/data",
      name: `Data and method | ${SITE.name}`,
      description: DESCRIPTION,
      type: "CollectionPage",
    }),
    itemListNode({
      path: "/data",
      name: "ALGOBIC measurements",
      items: DATASETS.map((set) => ({
        name: set.title,
        description: set.question,
      })),
    }),
    breadcrumbNode("/data", [{ name: "Data", path: "/data" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "Where our" }, { text: "numbers come from", accentSuffix: "\\" }]}
          label="Where our numbers come from"
          answer={
            <>
              Every market figure this site prints, when we checked it, and how far
              to trust it.
            </>
          }
        />

        <PageSection id="figures" title="Figures we print">
          <Rows
            figures
            items={WHY_NOW.map((figure) => ({
              term: figure.figure,
              detail: figure.claim,
              meta: [
                figure.source,
                `${figure.source ? "checked" : "Checked"} ${figure.asOf}.`,
              ]
                .filter(Boolean)
                .join(", ")
                .concat(figure.caveat ? ` ${figure.caveat}` : ""),
            }))}
          />
        </PageSection>

        <PageSection
          id="the-datasets"
          title="What we are measuring"
          lede={<>Nothing to report yet. The method comes first, so you can check it.</>}
        >
          <Rows
            items={DATASETS.map((set) => ({ term: set.title, detail: set.method }))}
          />
        </PageSection>

        <PageSection id="cite-us" title="Quoting us">
          <p className="max-w-[48rem] border border-line bg-surface px-4 py-3.5 text-data leading-relaxed break-words">
            {citation("/data", "Data")}
          </p>
        </PageSection>

        <NextDoors
          doors={[
            { href: "/about", label: "About" },
            { href: "/answers", label: "Answers" },
            { href: "/builds", label: "Builds" },
          ]}
        />
        <SiteCta line={<>Think a number is wrong?</>} href="/contact" action="Tell us" />
      </main>

      <SiteFooter />
    </div>
  );
}
