import * as React from "react";

/**
 * The shape `/privacy` and `/terms` are set in.
 *
 * The answer is always visible. The full wording opens under it, so a reader
 * can scan the whole page and still get every word of the one clause they need.
 */

export type ClauseItem = {
  heading: string;
  /** The position itself, readable on its own. */
  answer: string;
  body: React.ReactNode;
};

export function Clauses({ items }: { items: readonly ClauseItem[] }) {
  return (
    <div className="max-w-[48rem] border-t border-line">
      {items.map((item) => (
        <details key={item.heading} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block text-[1.0625rem] leading-snug font-semibold">
                {item.heading}
              </span>
              <span className="mt-1 block leading-relaxed text-muted">{item.answer}</span>
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="size-3 shrink-0 text-accent-ink transition-transform duration-200 group-open:rotate-45"
            >
              <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </summary>
          <div className="open-in max-w-[62ch] space-y-3 pb-5 leading-relaxed text-muted">
            {item.body}
          </div>
        </details>
      ))}
    </div>
  );
}
