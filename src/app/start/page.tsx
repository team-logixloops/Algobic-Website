import type { Metadata } from "next";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { Rows } from "@/components/site/rows";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbNode, itemListNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";
import { formatBudget, MORE_IDEAS, PICK_TESTS, STARTERS } from "@/lib/starters";

/**
 * `/start`: the one page that answers "what do I build first?".
 *
 * Every other page links here instead of answering it again. The times are
 * what each build is scoped to take, not something we measured, so they are
 * always written "about".
 */

const DESCRIPTION =
  "Five first builds worth one evening: what to build first with AI, each ₹0 to run, no coding background, each ending at a live URL you can send someone.";

export const metadata: Metadata = pageMetadata({
  path: "/start",
  title: "What to build first",
  description: DESCRIPTION,
});

export default function StartPage() {
  const structuredData = [
    webPageNode({
      path: "/start",
      name: `What to build first | ${SITE.name}`,
      description: DESCRIPTION,
      type: "CollectionPage",
    }),
    itemListNode({
      path: "/start",
      name: "Five first builds",
      items: STARTERS.map((starter) => ({
        name: starter.title,
        description: starter.does,
      })),
    }),
    breadcrumbNode("/start", [{ name: "Start", path: "/start" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader current="/start" />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "What to build" }, { text: "first", accentSuffix: "\\" }]}
          label="What to build first"
          answer={
            <>
              Pick one small thing a real person needs this week. These five cost ₹0
              and need no coding background.
            </>
          }
        />

        <PageSection id="the-five" title="Five to choose from">
          <Rows
            items={STARTERS.map((starter) => ({
              term: starter.title,
              detail: starter.does,
              meta: `About ${formatBudget(starter.budgetMinutes)}, with ${starter.tools.join(" and ")}`,
            }))}
          />
        </PageSection>

        <PageSection id="how-to-pick" title="How to pick">
          <Rows items={PICK_TESTS.map((item) => ({ term: item.test, detail: item.detail }))} />
        </PageSection>

        <PageSection id="more-ideas" title="Ten more ideas">
          <ul className="grid list-disc gap-x-12 gap-y-2.5 pl-5 leading-relaxed text-muted marker:text-accent-ink md:grid-cols-2">
            {MORE_IDEAS.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
        </PageSection>

        <NextDoors
          doors={[
            { href: "/tools", label: "Which tool" },
            { href: "/answers", label: "Answers" },
            { href: "/builds", label: "Builds" },
          ]}
        />
        <SiteCta line={<>Want someone beside you?</>} />
      </main>

      <SiteFooter />
    </div>
  );
}
