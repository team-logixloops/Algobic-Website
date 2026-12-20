import * as React from "react";

/** A titled block. Space separates it from the last one, not a rule or a label. */
export function PageSection({
  id,
  title,
  lede,
  children,
  className = "",
}: {
  id: string;
  title: string;
  lede?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`frame scroll-mt-10 pt-[clamp(3rem,7vw,5.5rem)] ${className}`}
    >
      <h2 id={`${id}-heading`} className="font-display text-display-l text-balance">
        {title}
      </h2>
      {lede ? (
        <p className="mt-2.5 max-w-[60ch] text-base leading-relaxed text-muted sm:text-[1.0625rem]">
          {lede}
        </p>
      ) : null}
      <div className="mt-[clamp(1.25rem,3vw,2rem)]">{children}</div>
    </section>
  );
}
