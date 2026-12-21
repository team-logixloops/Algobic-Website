"use client";

import * as React from "react";

/**
 * Screens that close over each other.
 *
 * On a laptop or wider, each panel stops when it reaches the header and the next
 * one swings in over it, turning about its bottom left corner. Its leading edge
 * is the accent, so every screen arrives as the logo's own backslash and lies
 * flat. The angle gets smaller each time, and the page comes to rest.
 *
 * All of that is in `globals.css`: `position: sticky` holds a panel and a view
 * timeline turns it. An earlier version pinned panels with a scroll library,
 * which took each one out of the document and put it back, and the home page
 * seemed to load twice. Nothing here may move an element in the document.
 *
 * Below 64rem, on a very short window, on paper and for less motion, these are
 * ordinary sections one under the other.
 */
export function PanelStack({ children }: { children: React.ReactNode }) {
  /* A held panel is always "on screen" as far as the browser can tell, even with
     another one on top of it. So when someone tabs to a link, bring its panel to
     the front, or the focus would be behind the next screen. */
  function onFocus(event: React.FocusEvent<HTMLDivElement>) {
    const stack = event.currentTarget;
    const panel = event.target.closest<HTMLElement>(".panel");
    if (!panel || !event.target.matches(":focus-visible")) return;
    const style = getComputedStyle(panel);
    if (style.position !== "sticky") return;

    let top = stack.getBoundingClientRect().top + window.scrollY - parseFloat(style.top);
    for (const other of stack.children) {
      if (other === panel) break;
      top += (other as HTMLElement).offsetHeight;
    }
    window.scrollTo({ top });
  }

  return (
    <div className="panel-stack" onFocus={onFocus}>
      {children}
    </div>
  );
}

export function Panel({
  children,
  angle = 0,
  raised = false,
}: {
  children: React.ReactNode;
  /** Degrees it swings through on the way in. None for the first one. */
  angle?: number;
  /** The second ground, so an edge can be seen against the panel under it. */
  raised?: boolean;
}) {
  return (
    <div className="panel" style={{ "--angle": `${angle}deg` } as React.CSSProperties}>
      <div className="panel__leaf" data-raised={raised || undefined}>
        {children}
      </div>
    </div>
  );
}
