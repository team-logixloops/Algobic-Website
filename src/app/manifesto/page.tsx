import type { Metadata } from "next";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { articleNode, breadcrumbNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";

/**
 * `/manifesto`: the six lines from `SITE.manifesto`, and nothing competing with
 * them. The text is not repeated here, so it can only ever say one thing.
 */

const DESCRIPTION =
  "Six lines. The job market changed and education did not. The internet does not care about your CGPA. What matters is what you have shipped.";

export const metadata: Metadata = pageMetadata({
  path: "/manifesto",
  title: "The ALGOBIC manifesto",
  description: DESCRIPTION,
});

export default function ManifestoPage() {
  const structuredData = [
    webPageNode({
      path: "/manifesto",
      name: `The ALGOBIC manifesto | ${SITE.name}`,
      description: DESCRIPTION,
    }),
    articleNode({
      path: "/manifesto",
      headline: "The ALGOBIC manifesto",
      description: DESCRIPTION,
    }),
    breadcrumbNode("/manifesto", [{ name: "Manifesto", path: "/manifesto" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "Six lines", accentSuffix: "\\" }]}
          label="Six lines"
          answer={<>What we believe, short enough to hold us to.</>}
        />

        <ol className="frame mt-[clamp(2rem,5vw,3.5rem)] space-y-[clamp(1.25rem,3vw,2rem)]">
          {SITE.manifesto.map((line, i) => (
            <li
              key={line}
              className={`max-w-[34ch] font-display text-display-l text-balance ${
                i === SITE.manifesto.length - 1 ? "text-accent-ink" : ""
              }`}
            >
              {line}
            </li>
          ))}
        </ol>

        <NextDoors
          doors={[
            { href: "/start", label: "What to build first" },
            { href: "/about", label: "About" },
            { href: "/builds", label: "Builds" },
          ]}
        />
        <SiteCta line={<>Want to build with us?</>} />
      </main>

      <SiteFooter />
    </div>
  );
}
