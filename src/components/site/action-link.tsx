import * as React from "react";
import Link from "next/link";

/** The one button shape on the site. `strong` is the action we want taken. */
export function ActionLink({
  href,
  children,
  label,
  strong = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  /** Only where the visible words do not name the target, like "Choose". */
  label?: string;
  strong?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`wipe inline-flex min-h-12 items-center justify-center px-5 py-2.5 text-[0.9375rem] font-semibold text-foreground transition-colors active:translate-y-px ${
        strong ? "action-strong" : "border border-foreground/30 hover:border-foreground"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
