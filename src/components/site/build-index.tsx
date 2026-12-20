import Link from "next/link";
import { formatDuration, latestBuilds } from "@/lib/builds";

/** Builds as plain rows: the name, what it is, how long it took. */
export function BuildIndex({ count }: { count: number }) {
  return (
    <ul className="border-t border-line">
      {latestBuilds(count).map((build) => {
        const [name, ...rest] = build.title.split(": ");
        return (
          <li key={build.slug} className="border-b border-line">
            <Link
              href={`/builds/${build.slug}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 py-4 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-8"
            >
              <span className="text-[1.0625rem] leading-snug font-semibold underline decoration-transparent underline-offset-4 group-hover:decoration-accent-ink">
                {name}
              </span>
              <span className="col-span-2 row-start-2 text-muted sm:col-span-1 sm:row-start-1 sm:col-start-2">
                {rest.join(": ")}
              </span>
              <span className="text-data text-muted tabular-nums sm:col-start-3">
                {formatDuration(build.minutes)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
