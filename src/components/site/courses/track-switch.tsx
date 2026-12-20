"use client";

import * as React from "react";
import Link from "next/link";
import { SIDES, tracksFor, type SideId } from "@/lib/courses";

/**
 * Tech\Non-tech.
 *
 * The switch is the wordmark's own grammar: two words with the accent backslash
 * standing between them, set as wide as the screen. The side you are on is in
 * ink, the other waits in grey, and the slash is the divide.
 *
 * Both panels are rendered on the server and stay in the document, so a crawler
 * reads all twelve tracks and a reader without JavaScript gets both lists (the
 * `html:not(.js)` rule in `globals.css`). `#non-tech` links straight to that
 * side.
 */
export function TrackSwitch() {
  const [active, setActive] = React.useState<SideId>("tech");
  const tabs = React.useRef<Partial<Record<SideId, HTMLButtonElement | null>>>({});

  React.useEffect(() => {
    function fromHash() {
      const side = SIDES.find((item) => item.id === window.location.hash.slice(1));
      if (side) setActive(side.id);
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function select(id: SideId) {
    setActive(id);
    /* `replaceState`, not `location.hash`: no jump, no history entry. */
    window.history.replaceState(null, "", `#${id}`);
  }

  /* Two tabs, so either arrow means "the other one". */
  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const other = active === "tech" ? "non-tech" : "tech";
    select(other);
    tabs.current[other]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Kind of course"
        onKeyDown={onKeyDown}
        className="flex items-baseline font-display text-[clamp(1.5rem,8.6vw,9rem)] leading-none font-bold tracking-[-0.035em] whitespace-nowrap"
      >
        {SIDES.map((side, i) => {
          const selected = side.id === active;
          return (
            <React.Fragment key={side.id}>
              {i > 0 ? (
                <span aria-hidden="true" className="px-[0.04em] text-accent">
                  \
                </span>
              ) : null}
              <button
                ref={(node) => {
                  tabs.current[side.id] = node;
                }}
                type="button"
                role="tab"
                id={`tab-${side.id}`}
                aria-selected={selected}
                aria-controls={side.id}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(side.id)}
                className={`relative min-h-12 cursor-pointer pb-[0.16em] transition-colors duration-200 ${
                  selected ? "text-foreground" : "text-muted/80 hover:text-foreground"
                }`}
              >
                {side.label}
                <span
                  aria-hidden="true"
                  className="nav-rule absolute inset-x-0 bottom-0 h-[3px] bg-accent-ink"
                />
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {SIDES.map((side) => (
        <div
          key={side.id}
          id={side.id}
          role="tabpanel"
          aria-labelledby={`tab-${side.id}`}
          data-side-panel
          hidden={side.id !== active}
          className="scroll-mt-[clamp(12rem,24vw,20rem)] pt-[clamp(1.25rem,3vw,2rem)]"
        >
          <p className="max-w-[60ch] text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed text-foreground">
            {side.line}
          </p>

          <ul className="mt-[clamp(1.25rem,3vw,2rem)] grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {tracksFor(side.id).map((track) => (
              <li key={track.id} className="flex">
                <Link
                  href={`/contact?track=${track.id}`}
                  className="slab wipe relative flex w-full flex-col overflow-hidden bg-background px-[clamp(0.875rem,2vw,1.5rem)] py-[clamp(1.125rem,2.75vw,2rem)]"
                >
                  <span
                    aria-hidden="true"
                    className="slab__lead absolute top-0 left-0 block h-[3px] w-[clamp(2.5rem,7vw,4.5rem)] bg-accent"
                  />
                  <span
                    aria-hidden="true"
                    className="slab__edge absolute top-0 bottom-0 left-0 block w-[3px] bg-accent-2"
                  />
                  <span className="slab__shift block">
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-[clamp(1.125rem,1.8vw,1.5rem)] leading-tight font-bold text-balance text-foreground">
                        {track.name}
                      </span>
                      <span aria-hidden="true" className="slash-glyph shrink-0">
                        \
                      </span>
                    </span>
                    <span className="mt-[clamp(0.5rem,1.3vw,0.875rem)] block max-w-[38ch] text-[0.9375rem] leading-relaxed text-muted">
                      {track.towards}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="mt-[clamp(1rem,2.5vw,1.5rem)] max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted">
        Not on the list?{" "}
        <Link
          href="/contact?track=something-else"
          className="font-medium text-accent-ink underline decoration-line underline-offset-4 hover:decoration-accent-ink"
        >
          Name the thing you want to learn
        </Link>
        . The syllabus is written for one person, so this list is a start and not
        a limit.
      </p>
    </div>
  );
}
