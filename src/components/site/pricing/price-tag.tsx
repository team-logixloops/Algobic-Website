import * as React from "react";
import { rupees } from "@/lib/plans";

/** A price, and what it covers. One number, never a crossed-out one beside it. */
export function PriceTag({
  price,
  unit,
  chunk,
}: {
  price: number;
  unit: string;
  chunk?: { amount: number; per: string };
}) {
  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-2.5">
        <span className="font-display text-[clamp(2.125rem,4.4vw,3.25rem)] leading-none font-bold tracking-[-0.03em] tabular-nums">
          {rupees(price)}
        </span>
        <span className="text-[0.9375rem] text-muted">{unit}</span>
      </p>

      {chunk ? (
        <p className="mt-2.5 font-mono text-data">
          That is {rupees(chunk.amount)} {chunk.per}
        </p>
      ) : null}
    </div>
  );
}
