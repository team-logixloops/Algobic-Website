import * as React from "react";
import { ActionLink } from "@/components/site/action-link";
import { rupees, type EntryOffer } from "@/lib/plans";

/** A smaller first step, in one row. */
export function EntryBand({ offer, action }: { offer: EntryOffer; action: string }) {
  return (
    <section
      id={offer.id}
      aria-labelledby={`${offer.id}-name`}
      className="flex scroll-mt-32 flex-col gap-4 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
    >
      <div>
        <h3 id={`${offer.id}-name`} className="text-[1.0625rem] font-semibold">
          {offer.name}, {rupees(offer.price)}
        </h3>
        <p className="mt-1 max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted">
          {offer.length}. {offer.ships}
          {offer.assurance ? ` ${offer.assurance}` : ""}
        </p>
      </div>
      <ActionLink href={`/contact?${offer.ask}`} className="shrink-0 self-start sm:self-auto">
        {action}
      </ActionLink>
    </section>
  );
}
