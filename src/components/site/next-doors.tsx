import * as React from "react";
import Link from "next/link";

export type Door = { href: string; label: string };

/** Where to go from here, as plain links. */
export function NextDoors({ doors }: { doors: readonly Door[] }) {
  return (
    <nav aria-labelledby="next-doors" className="frame pt-[clamp(3rem,7vw,5rem)]">
      <h2 id="next-doors" className="text-data text-muted">
        Read next
      </h2>
      <ul className="mt-1 flex flex-wrap gap-x-7">
        {doors.map((door) => (
          <li key={door.href}>
            <Link
              href={door.href}
              className="inline-flex min-h-11 items-center font-medium underline decoration-line underline-offset-[6px] hover:decoration-accent-ink"
            >
              {door.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
