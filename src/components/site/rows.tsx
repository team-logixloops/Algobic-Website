import * as React from "react";

export type Row = {
  term: React.ReactNode;
  detail: React.ReactNode;
  /** One small line of facts under the detail, like a date or a cost. */
  meta?: React.ReactNode;
};

/** A name on the left, what it means on the right. The one list shape here. */
export function Rows({
  items,
  figures = false,
}: {
  items: readonly Row[];
  /** For lists of numbers: the number is the thing being read, so it is larger. */
  figures?: boolean;
}) {
  return (
    <dl className="border-t border-line">
      {items.map((item, i) => (
        <div
          key={i}
          className="gather border-b border-line py-4 sm:grid sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-8 sm:py-5"
        >
          <dt
            className={
              figures
                ? "font-display text-[1.5rem] leading-tight whitespace-nowrap"
                : "text-[1.0625rem] leading-snug font-semibold"
            }
          >
            {item.term}
          </dt>
          <dd className="mt-1 max-w-[60ch] leading-relaxed text-muted sm:mt-0">
            {item.detail}
            {item.meta ? <span className="mt-1 block text-micro">{item.meta}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
