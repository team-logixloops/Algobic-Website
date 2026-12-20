import type { Metadata } from "next";
import { Faq } from "@/components/site/faq";
import { LandingHeader } from "@/components/site/landing/landing-header";
import { NextDoors } from "@/components/site/next-doors";
import { PageMasthead } from "@/components/site/page-masthead";
import { SiteCta } from "@/components/site/site-cta";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { ANSWERS } from "@/lib/answers";
import { breadcrumbNode, faqNode, itemListNode, webPageNode } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/page-meta";
import { SITE } from "@/lib/site";

/**
 * `/answers`: twelve questions, each answered in 40 to 60 plain words, which is
 * the length an answer engine lifts whole.
 *
 * The page and its `FAQPage` data are built from the same strings, so the two
 * can never disagree. Each `id` is the address that answer is linked by: never
 * change one. "What should I build first?" belongs to `/start` and "which
 * tool?" to `/tools`, so neither is answered again here.
 */

const DESCRIPTION =
  "Twelve straight answers about building apps with AI: what vibe coding is, whether AI-written code is safe, how long a build takes, and what it costs in India.";

export const metadata: Metadata = pageMetadata({
  path: "/answers",
  title: "Answers about building apps with AI",
  description: DESCRIPTION,
});

export default function AnswersPage() {
  const structuredData = [
    webPageNode({
      path: "/answers",
      name: `Answers about building apps with AI | ${SITE.name}`,
      description: DESCRIPTION,
      type: "CollectionPage",
    }),
    faqNode(
      "/answers",
      ANSWERS.map((entry) => ({
        question: entry.question,
        answer: entry.answer,
      }))
    ),
    itemListNode({
      path: "/answers",
      name: "Questions about building apps with AI",
      items: ANSWERS.map((entry) => ({ name: entry.question })),
    }),
    breadcrumbNode("/answers", [{ name: "Answers", path: "/answers" }]),
  ];

  return (
    <div className="flex min-h-[100svh] flex-col">
      <JsonLd nodes={structuredData} />

      <LandingHeader current="/answers" />

      <main className="flex-1">
        <PageMasthead
          lines={[{ text: "Straight answers", accentSuffix: "\\" }]}
          label="Straight answers"
          answer={<>What people ask before they build their first app with AI.</>}
        />

        <section id="the-answers" aria-label="Questions" className="frame pt-[clamp(2rem,4vw,3rem)]">
          <Faq
            items={ANSWERS.map((entry) => ({
              id: entry.slug,
              question: entry.question,
              answer: entry.answer,
            }))}
          />
        </section>

        <NextDoors
          doors={[
            { href: "/start", label: "What to build first" },
            { href: "/tools", label: "Which tool" },
            { href: "/data", label: "Data" },
          ]}
        />
        <SiteCta line={<>Still have a question?</>} href="/contact" action="Ask us" />
      </main>

      <SiteFooter />
    </div>
  );
}
