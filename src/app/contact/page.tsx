import type { Metadata } from "next";
import * as React from "react";
import { EnquiryForm } from "@/components/site/forms/enquiry-form";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { PageSection } from "@/components/site/page-section";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";

/**
 * `/contact`: where every button on the site ends up.
 *
 * `website.md` section 8 rejected a contact page as thin content. That was
 * written when the page would have held one email address. It holds the form
 * now, and the form is the only thing on it: no closing pitch and no second
 * action, because a person here has already decided to write.
 */

const PATH = "/contact";

const DESCRIPTION =
  "Ask about a course, a price or a trial week. Tell us what you want to be good at and a person replies on WhatsApp. Nothing is charged on this site.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Contact: start with a question",
  description: DESCRIPTION,
});

const NEXT = [
  {
    head: "A person reads it",
    body: "Not a bot and not a call centre.",
  },
  {
    head: "You get a straight answer",
    body: "On WhatsApp. If a course is wrong for you, that is the answer.",
  },
  {
    head: "Then the details, in writing",
    body: "Dates, teacher, AI subscription, total and refund terms. You read them, then you decide.",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd
        nodes={[
          webPageNode({
            path: PATH,
            name: `Contact | ${SITE.name}`,
            description: DESCRIPTION,
            type: "ContactPage",
          }),
          breadcrumbNode(PATH, [{ name: "Contact", path: PATH }]),
        ]}
      />

      <LandingHeader current={PATH} />

      <main className="flex-1">
        <PageMasthead
          eyebrow="Contact"
          lines={[{ text: "Start with" }, { text: "a question", accentSuffix: "\\" }]}
          label="Start with a question"
          answer={
            <>
              Tell us who you are and what you want to be good at. Seven short
              fields, two of them optional. You do not need to know which course
              or which plan, that is what we are for.
            </>
          }
        />

        <PageSection id="form" title="Write to us" shards={2}>
          <div className="grid gap-[clamp(2.5rem,6vw,5rem)] xl:grid-cols-[minmax(0,42rem)_minmax(0,1fr)]">
            <EnquiryForm />

            <div className="max-w-[42rem]">
              <h3 className="font-display text-[clamp(1.125rem,1.9vw,1.5rem)] leading-tight font-bold">
                What happens next
              </h3>
              <ol className="mt-[clamp(1rem,2.5vw,1.5rem)]">
                {NEXT.map((step, i) => (
                  <li
                    key={step.head}
                    className="flex gap-4 border-t border-line py-[clamp(0.875rem,2.2vw,1.25rem)]"
                  >
                    <span aria-hidden="true" className="font-mono text-data text-accent-ink tabular-nums">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{step.head}</p>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="border-t border-line pt-[clamp(0.875rem,2.2vw,1.25rem)] text-[0.9375rem] leading-relaxed text-muted">
                Rather not fill in a form?{" "}
                <a
                  href={SITE.instagramDm}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
                >
                  Message @{SITE.instagramHandle} on Instagram
                </a>
                .
              </p>
            </div>
          </div>
        </PageSection>

        <div className="h-[clamp(3rem,8vw,5.5rem)]" />

        <NextDoors
          doors={[
            {
              href: "/courses",
              label: "Courses",
              detail: "What you can learn, and the seven steps every course follows.",
            },
            {
              href: "/pricing",
              label: "Pricing",
              detail: "Every price in rupees, on one page.",
            },
            {
              href: "/ambassadors",
              label: "Ambassadors",
              detail: "Want to bring us to your campus instead? Cash, prizes and a slash on your name.",
            },
          ]}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
