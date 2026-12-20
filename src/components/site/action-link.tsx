import * as React from "react";
import Link from "next/link";

/**
 * The button that moves a person to the next step.
 *
 * One component, so every ask on the site is the same size, has the same 44px
 * floor and hovers the same way. `strong` fills it: use it once per block, on
 * the choice being recommended.
 */
export function ActionLink({
  href,
  children,
  label,
  strong = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  /** Only when the visible words do not say enough on their own. */
  label?: string;
  strong?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`wipe inline-flex min-h-12 items-center justify-center gap-2 border border-foreground px-5 py-3 text-[0.9375rem] font-semibold ${
        strong
          ? /* The wipe fills with `--surface`, which is nearly `--background`,
               so the label has to turn back to ink as the fill arrives. */
            "bg-foreground text-background transition-colors duration-200 hover:text-foreground focus-visible:text-foreground"
          : "text-foreground"
      } ${className}`}
    >
      {children}
      <span aria-hidden="true" className="slash-glyph">
        \
      </span>
    </Link>
  );
}
