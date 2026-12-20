import type { Metadata } from "next";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbNode, itemListNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";
import { TOOL_FACTS } from "@/lib/tool-facts";
import Link from "next/link";

/**
 * `/tools`: which one to open first.
 *
 * Two things are missing on purpose. No prices: all five change theirs, and a
 * wrong number is worse than none. No winner: there is only a best one for the
 * thing being built tonight. What a first app costs is answered on `/answers`.
 */

const DESCRIPTION =
  "Lovable, Bolt, Replit, v0 and Emergent compared on one decision: which AI app builder to open first, what each is best at, and where each one stops.";

export const metadata: Metadata = pageMetadata({
  path: "/tools",
  /* Not "Which tool", which is the nav label. `design.md` section 7: the title
     does the keyword work and the H1 does the human work, and "Which tool |
     ALGOBIC" was a title that matched no search anybody performs. 44 characters
     with the brand appended, comfortably inside what a SERP renders. */
  title: "Which AI app builder to open first",
  description: DESCRIPTION,
});

export default function ToolsPage() {
  const structuredData = [
    webPageNode({
      path: "/tools",
      name: `Which AI app builder to open first | ${SITE.name}`,
      description: DESCRIPTION,
      type: "CollectionPage",
    }),
    itemListNode({
      path: "/tools",
      name: "AI app builders compared",
      items: TOOL_FACTS.map((tool) => ({
        name: tool.name,
        description: `${tool.when} Where it stops: ${tool.stopsAt}`,
      })),
    }),
    breadcrumbNode("/tools", [{ name: "Tools", path: "/tools" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader current="/tools" />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "Which tool to" }, { text: "open first", accentSuffix: "\\" }]}
          label="Which tool to open first"
          answer={
            <>
              Five AI app builders, and they are not the same. Find the line that
              sounds like you, and open that one.
            </>
          }
        />

        <PageSection id="the-table" title="Open it when">
          {/* A real table: it reads correctly aloud, and answer engines can lift
              it. Three short columns, so it fits a phone without scrolling. */}
          <table className="w-full border-t border-line text-left">
            <thead>
              <tr className="border-b border-line text-data text-muted">
                <th scope="col" className="w-[24%] py-3 pr-3 font-medium sm:w-[17rem]">
                  Tool
                </th>
                <th scope="col" className="py-3 pr-4 font-medium sm:pr-8">
                  Open it when
                </th>
                <th scope="col" className="w-[36%] py-3 font-medium">
                  Where it stops
                </th>
              </tr>
            </thead>
            <tbody>
              {TOOL_FACTS.map((tool) => (
                <tr
                  key={tool.name}
                  className="border-b border-line align-top text-[0.9375rem] leading-relaxed text-muted sm:text-base"
                >
                  <th scope="row" className="py-4 pr-3 font-semibold text-foreground">
                    {tool.name}
                  </th>
                  <td className="py-4 pr-4 sm:pr-8">{tool.when}</td>
                  <td className="py-4">{tool.stopsAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 max-w-[60ch] leading-relaxed text-muted">
            All five let you try before you pay. Their prices change too often to
            print, so check each site.{" "}
            <Link
              href="/answers#cost-to-build-an-app-with-ai-india"
              className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
            >
              What a first app costs in India
            </Link>
            .
          </p>
        </PageSection>

        <NextDoors
          doors={[
            { href: "/start", label: "What to build first" },
            { href: "/answers", label: "Answers" },
            { href: "/builds", label: "Builds" },
          ]}
        />
        <SiteCta line={<>Not sure which tool?</>} href="/contact" action="Ask us" />
      </main>

      <SiteFooter />
    </div>
  );
}
