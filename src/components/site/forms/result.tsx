"use client";

import * as React from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";

const BUTTON =
  "wipe inline-flex min-h-12 items-center justify-center gap-2 border border-foreground px-6 py-3 text-base font-semibold";

/** Submit, plus the truth about what happened if it did not go through. */
export function Submit({
  pending,
  failed,
  children,
}: {
  pending: boolean;
  failed: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <button
        type="submit"
        disabled={pending}
        className={`${BUTTON} w-full cursor-pointer bg-foreground text-background transition-colors duration-200 hover:text-foreground focus-visible:text-foreground disabled:cursor-progress disabled:opacity-60 sm:w-auto`}
      >
        {pending ? "Sending" : children}
        <span aria-hidden="true" className="slash-glyph">
          \
        </span>
      </button>

      <div role="alert">
        {failed && !pending ? (
          <p className="mt-4 max-w-[52ch] border-l-[3px] border-accent-ink pl-4 text-[0.9375rem] leading-relaxed text-foreground">
            That did not go through, and nothing was saved. What you typed is
            still here, so you can try again. Or{" "}
            <a
              href={SITE.instagramDm}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-accent-ink underline underline-offset-4"
            >
              message @{SITE.instagramHandle} on Instagram
            </a>
            .
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Replaces the form once the sheet has confirmed the row. Takes focus, so a
    screen reader hears it and a phone scrolls to it. */
export function Sent({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  const ref = React.useRef<HTMLHeadingElement>(null);
  React.useEffect(() => ref.current?.focus(), []);

  return (
    <div className="border-t-[3px] border-accent pt-[clamp(1.25rem,3vw,2rem)]">
      <h3
        ref={ref}
        tabIndex={-1}
        className="scroll-mt-32 font-display text-display-l text-balance text-foreground outline-none"
      >
        {title}
      </h3>
      <div className="mt-4 max-w-[52ch] space-y-3 text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed text-muted">
        {children}
      </div>
    </div>
  );
}

export function PrivacyLine() {
  return (
    <p className="max-w-[60ch] text-[0.875rem] leading-relaxed text-muted">
      We use this to reply to you and for nothing else. It is kept in a private
      Google Sheet and deleted within 12 months unless you join. Want it gone
      sooner? Say so and it is.{" "}
      {/* A new tab, so reading the policy does not empty a half-filled form. */}
      <Link
        href="/privacy"
        target="_blank"
        className="text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
      >
        Privacy policy
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
    </p>
  );
}
