import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { Rows } from "@/components/site/rows";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { BUILDS, DEMOS_ONLINE, formatCost, formatDuration, getBuild } from "@/lib/builds";
import { breadcrumbNode, webPageNode } from "@/lib/json-ld";
import { SITE } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return BUILDS.map((build) => ({
    slug: build.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const build = getBuild(slug);
  if (!build) return {};

  const full = `${build.title} | ${SITE.signature}`;
  const url = `${SITE.url}/builds/${build.slug}`;

  return {
    title: build.title,
    description: build.oneLine,
    alternates: { canonical: `/builds/${build.slug}` },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      title: full,
      description: build.oneLine,
      url,
      locale: SITE.locale,
      images: ["/opengraph-image.png"],
      publishedTime: build.shipped,
      modifiedTime: build.updated,
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description: build.oneLine,
      images: ["/twitter-image.png"],
    },
  };
}

export default async function BuildDetailPage({ params }: Props) {
  const { slug } = await params;
  const build = getBuild(slug);

  if (!build) {
    notFound();
  }

  const [name, ...rest] = build.title.split(": ");
  const subtitle = rest.join(": ") || undefined;

  const structuredData = [
    webPageNode({
      path: `/builds/${build.slug}`,
      name: `${build.title} | ${SITE.name}`,
      description: build.oneLine,
      type: "WebPage",
    }),
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${SITE.url}/builds/${build.slug}#howto`,
      name: build.title,
      description: build.oneLine,
      totalTime: `PT${build.minutes}M`,
      estimatedCost: {
        "@type": "MonetaryAmount",
        currency: "INR",
        value: "0",
      },
      step: build.thePath.map((step) => ({
        "@type": "HowToStep",
        position: step.step,
        name: step.title,
        text: step.detail,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${SITE.url}/builds/${build.slug}#article`,
      headline: build.title,
      description: build.oneLine,
      url: `${SITE.url}/builds/${build.slug}`,
      inLanguage: SITE.lang,
      datePublished: build.shipped,
      dateModified: build.updated,
      author: {
        "@type": "Organization",
        name: build.builder,
        url: SITE.url,
      },
      publisher: {
        "@id": `${SITE.url}/#organization`,
      },
      isPartOf: {
        "@id": `${SITE.url}/#website`,
      },
    },
    breadcrumbNode(`/builds/${build.slug}`, [
      { name: "Builds", path: "/builds" },
      { name: build.title, path: `/builds/${build.slug}` },
    ]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader current="/builds" />

      <main className="flex-1">
        {/* Masthead */}
        <PageMasthead
          meta={`${formatDuration(build.minutes)}, ${formatCost(build.cost)}`}
          lines={[{ text: name, accentSuffix: "\\" }]}
          subtitle={subtitle}
          label={build.title}
          answer={<>{build.oneLine}</>}
        >
          <p className="text-data text-muted">
            Made with {build.tools.join(", ")}.
            {DEMOS_ONLINE ? (
              <>
                {" "}
                <a
                  href={build.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-ink underline underline-offset-4"
                >
                  Open the live demo
                </a>
                .
              </>
            ) : null}
          </p>
        </PageMasthead>

        <PageSection id="what-it-does" title="What it does">
          <p className="max-w-[64ch] leading-relaxed sm:text-[1.0625rem]">{build.whatItDoes}</p>
          <ul className="mt-5 grid list-disc gap-y-2 pl-5 leading-relaxed text-muted marker:text-accent-ink">
            {build.highlights.map((highlight) => (
              <li key={highlight} className="max-w-[64ch]">
                {highlight}
              </li>
            ))}
          </ul>
        </PageSection>

        <PageSection id="why-it-matters" title="Why it matters">
          <p className="max-w-[64ch] leading-relaxed text-muted sm:text-[1.0625rem]">
            {build.whyItMatters}
          </p>
        </PageSection>

        {build.architecture?.length ? (
          <PageSection id="architecture" title="How it fits together">
            <Rows
              items={build.architecture.map((layer) => ({ term: layer.tool, detail: layer.role }))}
            />
          </PageSection>
        ) : null}

        <PageSection id="the-path" title="How to build it">
          <ol className="border-t border-line">
            {build.thePath.map((step) => (
              <li key={step.step} className="border-b border-line py-5">
                <h3 className="flex gap-3 text-[1.0625rem] leading-snug font-semibold">
                  <span className="text-accent-ink tabular-nums">{step.step}.</span>
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[64ch] leading-relaxed text-muted">{step.detail}</p>
                {step.prompt ? (
                  <details className="group mt-3">
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium text-accent-ink [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">Show the code</span>
                      <span className="hidden group-open:inline">Hide the code</span>
                    </summary>
                    <pre className="open-in mt-2 border border-line bg-surface p-4 text-micro leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
                      <code>{step.prompt}</code>
                    </pre>
                  </details>
                ) : null}
              </li>
            ))}
          </ol>
        </PageSection>

        <PageSection id="where-it-broke" title="Where it broke">
          <Rows
            items={[
              { term: "What we saw", detail: build.whereItBroke.tell },
              { term: "Why", detail: build.whereItBroke.breakdown },
              { term: "The fix", detail: build.whereItBroke.solution },
            ]}
          />
        </PageSection>

        <PageSection id="what-it-cost" title="What it cost">
          <Rows
            items={build.costBreakdown.map((row) => ({
              term: row.item,
              detail: `${row.cost}. ${row.note}`,
            }))}
          />
        </PageSection>

        <PageSection id="make-it-yours" title="Make it yours">
          <ul className="grid list-disc gap-y-2.5 pl-5 leading-relaxed text-muted marker:text-accent-ink">
            {build.makeItYours.map((variation) => (
              <li key={variation} className="max-w-[64ch]">
                {variation}
              </li>
            ))}
          </ul>
        </PageSection>

        <NextDoors
          doors={[
            { href: "/builds", label: "All builds" },
            { href: "/start", label: "What to build first" },
            { href: "/tools", label: "Which tool" },
          ]}
        />

        <SiteCta line={<>Want to build something like this?</>} />
      </main>

      <SiteFooter />
    </div>
  );
}
