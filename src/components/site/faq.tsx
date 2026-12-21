"use client";

import * as React from "react";

export type Question = {
  question: string;
  answer: string;
  /** Makes the question linkable. A link to it opens it. */
  id?: string;
};

/**
 * Questions that open when asked.
 *
 * `<details>`, so it works with no script, the browser's own find opens the
 * right one, and the answers are in the document for anything that reads it.
 * The script only does one thing: a link to a question opens that question.
 */
export function Faq({ items }: { items: readonly Question[] }) {
  const root = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target instanceof HTMLDetailsElement && root.current?.contains(target)) {
        target.open = true;
        target.scrollIntoView();
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <div ref={root} className="max-w-[48rem] border-t border-line">
      {items.map((item) => (
        <details
          key={item.question}
          id={item.id}
          className="group scroll-mt-32 border-b border-line"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 text-[1.0625rem] font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="size-3 shrink-0 text-accent-ink transition-transform duration-200 group-open:rotate-45"
            >
              <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </summary>
          <p className="open-in max-w-[62ch] pb-5 leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
