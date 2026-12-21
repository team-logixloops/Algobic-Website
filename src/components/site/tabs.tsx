"use client";

import * as React from "react";

export type Tab = { id: string; label: string; panel: React.ReactNode };

/**
 * One set of things at a time, and a URL for each.
 *
 * `#school` opens the school tab, and so does a link to anything inside it.
 * With no script every panel shows, one under the other: the rule for that is
 * in `globals.css`.
 */
export function Tabs({ label, tabs }: { label: string; tabs: readonly Tab[] }) {
  const [active, setActive] = React.useState(0);
  /* A panel slides in when someone opens it, never when the page loads. */
  const [touched, setTouched] = React.useState(false);
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([]);

  React.useEffect(() => {
    function fromHash() {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const target = hash ? document.getElementById(hash) : null;
      const panel = target?.closest<HTMLElement>("[data-tab-panel]");
      const index = tabs.findIndex((tab) => tab.id === panel?.id);
      if (!target || index < 0) return;
      setActive(index);
      /* A hidden panel has no box to scroll to until the next frame. */
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  function select(index: number) {
    if (index !== active) setTouched(true);
    setActive(index);
    /* `replaceState`, not `location.hash`: no jump, no history entry. */
    window.history.replaceState(null, "", `#${tabs[index].id}`);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    select(next);
    buttons.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex gap-x-6 border-b border-line sm:gap-x-8"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(node) => {
              buttons.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={tab.id}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={`relative -mb-px min-h-12 cursor-pointer pt-2 pb-[0.6875rem] text-left text-base font-semibold transition-colors sm:text-[1.125rem] ${
              i === active ? "text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {tab.label}
            <span
              aria-hidden="true"
              className="nav-rule absolute inset-x-0 bottom-0 block h-[3px] bg-accent"
            />
          </button>
        ))}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          id={tab.id}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          data-tab-panel
          hidden={i !== active}
          className={`scroll-mt-40 pt-[clamp(1.25rem,3vw,2rem)] ${touched ? "swap-in" : ""}`}
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
