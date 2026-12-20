import type { Metadata } from "next";
import * as React from "react";
import { EnquiryForm } from "@/components/site/forms/enquiry-form";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { PageMasthead } from "@/components/site/page-masthead";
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
  title: "Contact: ask us anything",
  description: DESCRIPTION,
});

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
          lines={[{ text: "Ask us", accentSuffix: "\\" }]}
          label="Ask us"
          answer={<>Tell us what you want to learn. A person replies on WhatsApp.</>}
        />

        <div className="frame pt-[clamp(1.75rem,4vw,2.75rem)]">
          <h2 className="sr-only">Write to us</h2>
          <div className="max-w-[40rem]">
            <EnquiryForm />
            <p className="mt-8 border-t border-line pt-5 text-[0.9375rem] text-muted">
              Rather not fill in a form?{" "}
              <a
                href={SITE.instagramDm}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-accent-ink underline underline-offset-4"
              >
                Message us on Instagram
              </a>
              .
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
