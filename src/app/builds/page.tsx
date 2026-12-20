import type { Metadata } from "next";
import { BuildIndex } from "@/components/site/build-index";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { BUILDS, latestBuilds } from "@/lib/builds";
import { embedJsonLd } from "@/lib/json-ld";
import { SITE } from "@/lib/site";

/** `/builds`: every build, as one plain list. */

export const metadata: Metadata = {
  /* Was "Builds", which renders as a sixteen-character title describing
     nothing. The H1 says the same thing and this now matches it. */
  title: "Every build, start to finish",
  description:
    "Every ALGOBIC build, written down from start to finish: the exact prompts, where the AI got it wrong, and what it cost in ₹.",
  /* Overridden, not inherited. The root layout canonicalises to `/`, and an
     inherited canonical would point this page at the homepage. */
  alternates: { canonical: "/builds" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `Every build, start to finish | ${SITE.signature}`,
    description:
      "Every ALGOBIC build, written down from start to finish: prompts, failures and cost in ₹.",
    url: `${SITE.url}/builds`,
    locale: SITE.locale,
    /* Restated, not inherited. Declaring `openGraph` at all replaces the
       parent's resolved block wholesale, and the root's image came from the
       `opengraph-image.png` file convention rather than from an explicit
       field, so omitting this shipped the page with no `og:image` at all.
       Confirmed by diffing the two prerendered heads. */
    images: ["/opengraph-image.png"],
  },
  /* Same trap, opposite direction: leaving `twitter` off does not fall back to
     anything sensible, it inherits the homepage's title and description
     verbatim, so a shared build link previewed as the landing page. */
  twitter: {
    card: "summary_large_image",
    title: `Every build, start to finish | ${SITE.signature}`,
    description:
      "Every ALGOBIC build, written down from start to finish: prompts, failures and cost in ₹.",
  },
};

export default function BuildsPage() {
  const count = BUILDS.length;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${SITE.url}/builds#webpage`,
      url: `${SITE.url}/builds`,
      name: `Every build, start to finish | ${SITE.name}`,
      description: metadata.description,
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@id": `${SITE.url}/#organization` },
      inLanguage: SITE.lang,
      dateModified: SITE.updated,
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${SITE.url}/builds#itemlist`,
      name: "ALGOBIC builds",
      /* Honest at zero. An ItemList claiming entries it cannot enumerate is the
         structured-data version of a placeholder card. */
      numberOfItems: count,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      itemListElement: latestBuilds(count).map((build, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE.url}/builds/${build.slug}`,
        name: build.title,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE.url}/builds#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Builds",
          item: `${SITE.url}/builds`,
        },
      ],
    },
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      {structuredData.map((node) => (
        <script
          key={node["@id"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: embedJsonLd(node) }}
        />
      ))}

      <LandingHeader current="/builds" />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "Every build," }, { text: "start to finish", accentSuffix: "\\" }]}
          label="Every build, start to finish"
          answer={
            <>
              {count} things we made, each on ₹0. Read the prompts, the steps and the
              part that broke.
            </>
          }
        />

        <section id="the-index" aria-label="All builds" className="frame pt-[clamp(2rem,4vw,3rem)]">
          <BuildIndex count={count} />
        </section>

        <NextDoors
          doors={[
            { href: "/start", label: "What to build first" },
            { href: "/tools", label: "Which tool" },
            { href: "/answers", label: "Answers" },
          ]}
        />
        <SiteCta line={<>Want to build one yourself?</>} />
      </main>

      <SiteFooter />
    </div>
  );
}
