import * as React from "react";
import Link from "next/link";
import { HoverRule } from "@/components/site/hover-rule";
import { Tabs } from "@/components/site/tabs";
import { SIDES, tracksFor, type SideId } from "@/lib/courses";

/** Six things to learn. Each one opens the form with itself already chosen. */
function TrackList({ side }: { side: SideId }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {tracksFor(side).map((track, i) => (
        <li
          key={track.id}
          className="gather border-b border-line"
          style={{ "--i": i % 3 } as React.CSSProperties}
        >
          <Link href={`/contact?track=${track.id}`} className="group relative block py-4">
            <span className="block text-[1.0625rem] font-semibold">
              {track.name}
            </span>
            <span className="mt-0.5 block text-[0.9375rem] text-muted">{track.towards}</span>
            <HoverRule />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The tech and non-tech halves, one at a time. `#non-tech` opens the second. */
export function Tracks() {
  return (
    <>
      <Tabs
        label="Kind of course"
        tabs={SIDES.map((side) => ({
          id: side.id,
          label: side.label,
          panel: <TrackList side={side.id} />,
        }))}
      />
      <p className="mt-4 text-[0.9375rem] text-muted">
        Want something else?{" "}
        <Link
          href="/contact?track=something-else"
          className="font-medium text-accent-ink underline underline-offset-4"
        >
          Tell us
        </Link>
        .
      </p>
    </>
  );
}
