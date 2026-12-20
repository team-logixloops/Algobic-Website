import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { PriceTag } from "@/components/site/pricing/price-tag";
import type { EntryOffer } from "@/lib/plans";

/** A cheaper first step, set as a band so it never competes with a course. */
export function EntryBand({
  offer,
  heading,
  action,
}: {
  offer: EntryOffer;
  heading: string;
  action: string;
}) {
  return (
    <aside
      id={offer.id}
      aria-labelledby={`${offer.id}-heading`}
      className="scroll-mt-[clamp(5.25rem,10vw,7rem)]"
    >
      <div className="grid gap-[clamp(1.25rem,3vw,2rem)] border border-line p-[clamp(1.25rem,3.5vw,2.25rem)] md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="font-mono text-micro text-accent-ink">{offer.forWhom}</p>
          <h3
            id={`${offer.id}-heading`}
            className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] leading-tight font-bold text-balance"
          >
            {heading}
          </h3>
          <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-muted">
            {offer.name}: {offer.length.toLowerCase()}. {offer.ships}
            {offer.assurance ? ` ${offer.assurance}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <PriceTag price={offer.price} unit="GST included" />
          <ActionLink href={`/contact?${offer.ask}`}>{action}</ActionLink>
        </div>
      </div>
    </aside>
  );
}
