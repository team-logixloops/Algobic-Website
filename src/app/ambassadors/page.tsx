import type { Metadata } from "next";
import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { Clauses } from "@/components/site/clause";
import { AmbassadorForm } from "@/components/site/forms/ambassador-form";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteFooter } from "@/components/site/site-footer";
import { BrandName } from "@/components/ui/brand-name";
import { JsonLd } from "@/components/ui/json-ld";
import { Rise } from "@/components/ui/scroll-fx";
import { RANKS, REWARDS, RULES } from "@/lib/ambassadors";
import { breadcrumbNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";

/**
 * `/ambassadors`: put a slash on your name.
 *
 * What it is worth comes before what it asks for, because that is the order a
 * student reads in. The rules come before the form, because an ambassador who
 * promises somebody a job costs more than ten who never applied.
 */

const PATH = "/ambassadors";

const DESCRIPTION =
  "Become the ALGOBIC ambassador on your campus. Cash rewards, the coolest prizes, and a slash on your name for every rank: Scout, Host, Captain.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Campus ambassadors",
  description: DESCRIPTION,
});

export default function AmbassadorsPage() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd
        nodes={[
          webPageNode({
            path: PATH,
            name: `Campus ambassadors | ${SITE.name}`,
            description: DESCRIPTION,
          }),
          breadcrumbNode(PATH, [{ name: "Ambassadors", path: PATH }]),
        ]}
      />

      <LandingHeader />

      <main className="flex-1">
        <PageMasthead
          eyebrow="Ambassadors"
          lines={[{ text: "Put a slash" }, { text: "on your name", accentSuffix: "\\" }]}
          label="Put a slash on your name"
          answer={
            <>
              An <BrandName /> Ambassador is the person on campus who gets other
              people to start. You bring them in, you get cash rewards, the
              coolest prizes and incentives that grow with your rank. Your name
              gets a slash at the end, like ours. Then two. Then three.
            </>
          }
        >
          <ActionLink href="#apply" strong>
            Apply
          </ActionLink>
        </PageMasthead>

        <PageSection
          id="ranks"
          title="The ranks"
          shards={3}
          lede={<>Three ranks. You move up by what you do, not by how long you have been here.</>}
        >
          <Rise stagger={0.1} y={34} select="[data-rank]">
            <ol>
              {RANKS.map((rank) => (
                <li
                  key={rank.name}
                  data-rank
                  className="grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-3 border-t border-line py-[clamp(1.5rem,4vw,2.75rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end"
                >
                  <h3 className="font-display text-[clamp(2.25rem,7vw,5.5rem)] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-foreground">
                    {rank.name}
                    <span aria-hidden="true" className="tracking-[-0.12em] text-accent">
                      {"\\".repeat(rank.slashes)}
                    </span>
                    <span className="sr-only">
                      , {rank.slashes} {rank.slashes === 1 ? "slash" : "slashes"}
                    </span>
                  </h3>
                  <div className="max-w-[48ch]">
                    <p className="text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed text-foreground">
                      {rank.does}
                    </p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{rank.earns}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Rise>
        </PageSection>

        <PageSection id="rewards" title="What you get" shards={2}>
          <div className="ground-flip grid bg-background md:grid-cols-3">
            {REWARDS.map((reward, i) => (
              <div
                key={reward.head}
                className={`px-[clamp(1.125rem,3vw,2.25rem)] py-[clamp(1.5rem,4vw,3rem)] ${
                  i > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""
                }`}
              >
                <h3 className="font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-tight font-bold text-balance text-foreground">
                  {reward.head}
                </h3>
                <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">
                  {reward.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-[clamp(1rem,2.5vw,1.5rem)] max-w-[60ch] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-relaxed text-muted">
            The full list, with the amounts, comes to you in writing when you are
            accepted and before you do any work. And you can put{" "}
            <strong className="font-semibold whitespace-nowrap text-foreground">
              <BrandName legal /> Ambassador
            </strong>{" "}
            on your resume, because you will have done something to earn it.
          </p>
        </PageSection>

        <PageSection id="rules" title="Four rules" shards={1}>
          <div className="max-w-[64rem]">
            <Clauses
              items={RULES.map((rule) => ({
                heading: rule.head,
                answer: rule.answer,
                body: <p>{rule.body}</p>,
              }))}
            />
          </div>
        </PageSection>

        <div className="scroll-mt-24" id="apply">
          <PageSection
            id="application"
            title="Apply"
            shards={0}
            lede={<>Any college, any course, any year. You need to be 18 or older.</>}
          >
            <div className="max-w-[42rem]">
              <AmbassadorForm />
            </div>
          </PageSection>
        </div>

        <div className="h-[clamp(3rem,8vw,5.5rem)]" />

        <NextDoors
          doors={[
            {
              href: "/courses",
              label: "Courses",
              detail: "What you would be telling people about.",
            },
            {
              href: "/pricing",
              label: "Pricing",
              detail: "Every price in rupees, so you never have to guess at one.",
            },
            {
              href: "/contact",
              label: "Contact",
              detail: "Something to ask before you apply? Ask it.",
            },
          ]}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
