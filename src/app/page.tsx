import * as React from "react";
import Link from "next/link";
import { ActionLink } from "@/components/site/action-link";
import { HoverRule } from "@/components/site/hover-rule";
import { Path } from "@/components/site/courses/path";
import { Tracks } from "@/components/site/courses/tracks";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { PageSection } from "@/components/site/page-section";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { AssemblingMark } from "@/components/ui/assembling-mark";
import { JsonLd } from "@/components/ui/json-ld";
import { Panel, PanelStack } from "@/components/ui/panel-stack";
import { Preloader } from "@/components/ui/preloader";
import { SlashLine } from "@/components/ui/slash-line";
import { BUILDS, latestBuilds } from "@/lib/builds";
import { PACKS, PATH_STEPS } from "@/lib/courses";
import { webPageNode } from "@/lib/json-ld";
import { COURSE_LENGTH, STAGES, cheapest, rupees } from "@/lib/plans";
import { SITE } from "@/lib/site";

/**
 * The home page answers four questions in the order people ask them: what is
 * this, what can I learn, how does it work, what does it cost. Then proof, then
 * one button.
 *
 * It arrives once: the preloader leaves on the slash, and the page underneath
 * comes in behind it. It used to look like it loaded twice, because a scroll
 * library lifted eight pinned panels out of the document four seconds in and put
 * them back, and the browser replayed every entrance. The panels are back on
 * laptops, held by CSS alone. Nothing on this page may move an element in the
 * document.
 */

/** The first four steps of the path, which every course shares. */
const SHORT_PATH = PATH_STEPS.slice(0, 4);

const PRICES = [
  ...PACKS.map((pack) => ({
    name: pack.name,
    line: pack.line,
    from: STAGES[0].prices[pack.id],
    href: `/pricing#${pack.id}`,
  })),
  {
    name: "School",
    line: "Class 4 to 12, with a parent in the first session.",
    from: cheapest("school").price,
    href: "/pricing#school",
  },
];

export default function Home() {
  return (
    <div className="covered flex min-h-[100svh] flex-col">
      <Preloader />
      <JsonLd
        nodes={[webPageNode({ path: "/", name: SITE.title, description: SITE.about })]}
      />

      <LandingHeader home />

      <main className="flex-1">
        <PanelStack>
          <Panel>
            <section className="frame grid items-center gap-x-16 gap-y-8 pt-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
              <div>
                <h1
                  aria-label="Learn it by building it"
                  className="font-display text-display-xl text-balance"
                >
                  <SlashLine text="Learn it by building it" />
                </h1>
                <p
                  data-answer-block
                  className="arrive mt-[clamp(1rem,2vw,1.25rem)] max-w-[44ch] text-pretty text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-relaxed text-muted"
                >
                  Tech and non-tech courses that start one to one. {COURSE_LENGTH}, with
                  a paid AI subscription included.
                </p>
                <div
                  className="arrive mt-[clamp(1.25rem,2.5vw,1.75rem)] flex flex-wrap gap-3"
                  style={{ "--d": "90ms" } as React.CSSProperties}
                >
                  <ActionLink href="/courses" strong>
                    See the courses
                  </ActionLink>
                  <ActionLink href="/pricing">See prices</ActionLink>
                </div>
              </div>
              <AssemblingMark className="mx-auto hidden w-full max-w-[24rem] text-foreground md:block" />
            </section>
          </Panel>

          <Panel angle={16} raised>
            <PageSection id="learn" title="What you can learn">
              <Tracks />
            </PageSection>
          </Panel>

          <Panel angle={12}>
            <PageSection id="how" title="How it works">
              <Path steps={SHORT_PATH} />
            </PageSection>
          </Panel>

          <Panel angle={8} raised>
            <PageSection
              id="cost"
              title="What it costs"
              lede={<>The price goes by your year. Earlier is cheaper.</>}
            >
              <ul className="grid gap-5 md:grid-cols-3">
                {PRICES.map((item, i) => (
                  <li
                    key={item.name}
                    className="gather"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <Link
                      href={item.href}
                      className="wipe flex h-full flex-col border border-line p-[clamp(1.25rem,2.5vw,1.75rem)] transition-colors hover:border-foreground"
                    >
                      <span className="text-[1.125rem] font-semibold">{item.name}</span>
                      <span className="mt-1 mb-5 text-[0.9375rem] text-muted">{item.line}</span>
                      <span className="mt-auto text-data text-muted">from</span>
                      <span className="text-[1.75rem] leading-tight font-semibold tabular-nums">
                        {rupees(item.from)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </PageSection>
          </Panel>

          <Panel angle={4}>
            <PageSection
              id="built"
              title={`${BUILDS.length} builds, free to read`}
              lede={<>Things we made, with the prompts and the parts that broke.</>}
            >
              <ul className="border-t border-line">
                {latestBuilds(3).map((build) => (
                  <li key={build.slug} className="gather border-b border-line">
                    <Link
                      href={`/builds/${build.slug}`}
                      className="group relative flex min-h-14 items-center py-3 font-medium"
                    >
                      {build.title}
                      <HoverRule />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/builds"
                className="mt-2 inline-flex min-h-11 items-center font-medium text-accent-ink underline underline-offset-4"
              >
                See all {BUILDS.length}
              </Link>
            </PageSection>
          </Panel>
        </PanelStack>

        <SiteCta
          line={<>Not sure what to pick?</>}
          body={<>Ask. A person replies on WhatsApp.</>}
          href="/contact"
          action="Ask us"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
