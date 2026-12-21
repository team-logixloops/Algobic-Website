import type { Metadata } from "next";
import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { AmbassadorForm } from "@/components/site/forms/ambassador-form";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteFooter } from "@/components/site/site-footer";
import { BrandName } from "@/components/ui/brand-name";
import { JsonLd } from "@/components/ui/json-ld";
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
          lines={[{ text: "Put a slash" }, { text: "on your name", accentSuffix: "\\" }]}
          label="Put a slash on your name"
          answer={
            <>
              Be the <BrandName legal /> Ambassador on your campus. Bring people in,
              and earn cash, prizes and a rank.
            </>
          }
        >
          <ActionLink href="#application" strong>
            Apply
          </ActionLink>
        </PageMasthead>

        <PageSection id="rewards" title="What you get">
          <ul className="grid gap-x-10 gap-y-6 md:grid-cols-3">
            {REWARDS.map((reward, i) => (
              <li
                key={reward.head}
                className="gather border-t-[3px] border-accent pt-4"
                style={{ "--i": i } as React.CSSProperties}
              >
                <h3 className="text-[1.125rem] font-semibold">{reward.head}</h3>
                <p className="mt-1 text-muted">{reward.body}</p>
              </li>
            ))}
          </ul>
        </PageSection>

        <PageSection id="ranks" title="Three ranks">
          <ol className="border-t border-line">
            {RANKS.map((rank) => (
              <li
                key={rank.name}
                className="gather grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-baseline"
              >
                <h3 className="font-display text-display-l whitespace-nowrap">
                  {rank.name}
                  <span aria-hidden="true" className="tracking-[-0.12em] text-accent">
                    {"\\".repeat(rank.slashes)}
                  </span>
                  <span className="sr-only">
                    , {rank.slashes} {rank.slashes === 1 ? "slash" : "slashes"}
                  </span>
                </h3>
                <p>
                  {rank.does} <span className="text-muted">{rank.earns}</span>
                </p>
              </li>
            ))}
          </ol>
        </PageSection>

        <PageSection id="rules" title="Four rules">
          <ol className="max-w-[48rem] list-decimal space-y-2 pl-5 leading-relaxed marker:font-semibold marker:text-accent-ink">
            {RULES.map((rule) => (
              <li key={rule} className="pl-2">
                {rule}
              </li>
            ))}
          </ol>
        </PageSection>

        <PageSection
          id="application"
          title="Apply"
          lede={<>Any college, any course, any year. You need to be 18 or older.</>}
        >
          <div className="max-w-[40rem]">
            <AmbassadorForm />
          </div>
        </PageSection>
      </main>

      <SiteFooter />
    </div>
  );
}
