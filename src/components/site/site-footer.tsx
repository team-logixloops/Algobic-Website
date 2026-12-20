import * as React from "react";
import Link from "next/link";
import { BrandName } from "@/components/ui/brand-name";
import { FOOTER_NAV } from "@/lib/nav";

/** Every page on the site, in four short lists. */
export function SiteFooter() {
  return (
    <footer className="mt-[clamp(3rem,7vw,5rem)] border-t border-line [main:has([data-site-cta])+&]:mt-0">
      <nav
        aria-label="Footer"
        className="frame grid grid-cols-2 gap-x-6 gap-y-8 py-[clamp(2rem,4vw,3rem)] sm:grid-cols-4"
      >
        {FOOTER_NAV.map((group) => {
          const id = `footer-${group.heading.toLowerCase()}`;
          return (
            <div key={group.heading}>
              <p id={id} className="text-data font-semibold">
                {group.heading}
              </p>
              <ul aria-labelledby={id} className="mt-1.5 text-data">
                {group.items.map((item) => (
                  <li key={item.href}>
                    {item.live ? (
                      <Link
                        href={item.href}
                        className="inline-flex min-h-11 items-center text-muted hover:text-foreground sm:min-h-8"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="inline-flex min-h-11 items-center text-muted sm:min-h-8">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>
      <p className="frame pb-8 text-data text-muted">
        <BrandName legal />
      </p>
    </footer>
  );
}
