import * as React from "react";
import Link from "next/link";
import { BrandMask } from "@/components/ui/brand-mask";
import { MaskThemeToggle } from "@/components/ui/mask-view-transition-theme-toggle";
import { PRIMARY_NAV } from "@/lib/nav";
import { SITE } from "@/lib/site";

const WORDMARK = "w-[8rem] text-foreground";

/**
 * The header on every page. It never animates in: it is the same bar on the
 * next page, and a bar that fades in on each one reads as a reload.
 */
export function LandingHeader({
  home = false,
  current,
}: {
  /** On `/` the wordmark is not a link. It would go where you already are. */
  home?: boolean;
  current?: string;
} = {}) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background">
      <div className="frame flex flex-col py-2.5 sm:flex-row sm:items-center sm:gap-10">
        <div className="flex items-center justify-between sm:shrink-0">
          {home ? (
            <BrandMask mark="wordmark" label={SITE.name} className={WORDMARK} />
          ) : (
            <Link href="/" aria-label={`${SITE.name} home`} className="tap-44 block">
              <BrandMask mark="wordmark" className={WORDMARK} />
            </Link>
          )}
          <MaskThemeToggle className="shard-toggle sm:hidden" />
        </div>

        <nav
          aria-label="Primary"
          className="-mx-[max(1rem,4vw)] overflow-x-auto px-[max(1rem,4vw)] [scrollbar-width:none] sm:mx-0 sm:flex-1 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex justify-between gap-x-3 sm:justify-start sm:gap-x-7">
            {PRIMARY_NAV.filter((item) => item.live).map((item) => {
              const isCurrent = item.href === current;
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center text-[0.875rem] font-medium decoration-accent decoration-2 underline-offset-8 hover:text-foreground sm:text-[0.9375rem] ${
                      isCurrent ? "text-foreground underline" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <MaskThemeToggle className="shard-toggle hidden shrink-0 sm:flex" />
      </div>
    </header>
  );
}
