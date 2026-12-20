import * as React from "react";

export type HeadlineLine = {
  text: string;
  /** Set straight after the text, in the accent: the mark's own backslash. */
  accentSuffix?: string;
};

/**
 * The top of every page: what this is, one sentence, and at most one action.
 *
 * The heading is plain text with no entrance. It used to be split into letters
 * that a script hid and then raised, so every page drew its title, lost it and
 * drew it again.
 */
export function PageMasthead({
  lines,
  label,
  answer,
  subtitle,
  meta,
  children,
}: {
  lines: readonly HeadlineLine[];
  /** The heading as one sentence, without the decorative backslash. */
  label: string;
  answer: React.ReactNode;
  /** The rest of a long title, set smaller inside the heading. */
  subtitle?: string;
  /** Facts worth having above the title, like a build's time and cost. */
  meta?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="frame pt-[clamp(2rem,5vw,4rem)]">
      {meta ? <p className="mb-3 text-data text-muted">{meta}</p> : null}

      <h1 aria-label={label} className="max-w-[20ch] font-display text-display-xl text-balance">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line.text}
            {line.accentSuffix ? (
              <span aria-hidden="true" className="text-accent">
                {line.accentSuffix}
              </span>
            ) : null}
          </span>
        ))}
        {subtitle ? (
          <span className="mt-2 block max-w-[34ch] text-display-l text-muted">{subtitle}</span>
        ) : null}
      </h1>

      {/* `data-answer-block` is read by the `speakable` selector in
          `webPageNode`: the one paragraph written to be quoted whole. */}
      <p
        data-answer-block
        className="mt-[clamp(1rem,2vw,1.25rem)] max-w-[60ch] text-pretty text-[clamp(1.0625rem,1.4vw,1.1875rem)] leading-relaxed text-muted"
      >
        {answer}
      </p>

      {children ? <div className="mt-[clamp(1.25rem,2.5vw,1.75rem)]">{children}</div> : null}
    </section>
  );
}
