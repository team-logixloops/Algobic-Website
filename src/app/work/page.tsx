import type { Metadata } from "next";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { Rows } from "@/components/site/rows";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbNode, itemListNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";
import { latestWork, WORK } from "@/lib/work";

/**
 * `/work`: founder-built case studies. Real, and not for a beginner to copy,
 * which is what keeps them apart from `/builds`.
 *
 * `WORK` is empty and the page says so. No placeholder cards and no invented
 * titles. No `HowTo` schema here either: a case study is not instructions.
 */

const DESCRIPTION =
  "Founder-built AI systems, documented with the part nobody publishes: where the model was wrong, the tell that caught it, and what it really cost.";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Case studies",
  description: DESCRIPTION,
});

const TEMPLATE = [
  { term: "The demo", detail: "A screen recording, unedited, with the failures left in." },
  { term: "How it is built", detail: "Including the parts held together with tape." },
  { term: "Where it broke", detail: "What the AI got wrong, and how we caught it." },
  { term: "What it cost", detail: "In rupees, with the AI bill included." },
] as const;

export default function WorkPage() {
  const structuredData = [
    webPageNode({
      path: "/work",
      name: `Case studies | ${SITE.name}`,
      description: DESCRIPTION,
      type: "CollectionPage",
    }),
    itemListNode({
      path: "/work",
      name: "ALGOBIC case studies",
      /* Honest at zero. An ItemList claiming entries it cannot enumerate is the
         structured data version of a placeholder card, and it is checkable in
         one fetch. */
      items: latestWork(20).map((study) => ({
        name: study.title,
        url: `/work/${study.slug}`,
        description: study.oneLine,
      })),
    }),
    breadcrumbNode("/work", [{ name: "Case studies", path: "/work" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "The part" }, { text: "nobody posts", accentSuffix: "\\" }]}
          label="The part nobody posts"
          answer={
            <>
              Bigger systems we built ourselves, with the part where the AI was wrong
              left in.
            </>
          }
        />

        {WORK.length > 0 ? (
          <PageSection id="the-index" title="Case studies">
            <Rows
              items={latestWork(20).map((study) => ({
                term: study.title,
                detail: study.oneLine,
                meta: study.stack.join(", "),
              }))}
            />
          </PageSection>
        ) : (
          <PageSection
            id="the-template"
            title="None are up yet"
            lede={<>Each one will show you four things.</>}
          >
            <Rows items={TEMPLATE} />
          </PageSection>
        )}

        <SiteCta
          line={<>Want something to read now?</>}
          href="/builds"
          action="See the builds"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
