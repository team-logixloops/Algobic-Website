import * as React from "react";
import { MARKS, MaskLayer } from "@/components/ui/brand-mask";

/**
 * The cat, assembling once.
 *
 * The mark is a cat coming apart into horizontal bars. Read the other way it is
 * bars gathering into an animal: scattered pieces becoming one finished thing.
 * So the artwork is cut into rows and each row slides home along its own line.
 *
 * Every row is a full copy of the mark behind a fixed window. The window never
 * moves; the copy inside it does. The resting state is the finished drawing, so
 * with motion off, or in an old browser, that is what shows.
 */

/** How far left each row starts, as a percentage of the width, top to bottom.
    Set by hand: random values give an even scatter that reads as a glitch. */
const BANDS = [
  -46, -18, -72, -9, -38, -61, -14, -29, -55, -7, -43, -24, -67, -12,
] as const;

export function AssemblingMark({ className = "" }: { className?: string }) {
  const { ink, accent, aspect } = MARKS.cat;
  const band = 100 / BANDS.length;

  return (
    <div
      aria-hidden="true"
      className={`relative ${className}`}
      style={{ aspectRatio: String(aspect) }}
    >
      {BANDS.map((from, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            /* Half a pixel of overlap, so no hairline shows between rows. */
            clipPath: `inset(calc(${i * band}% - 0.5px) 0 calc(${100 - (i + 1) * band}% - 0.5px) 0)`,
          }}
        >
          <div
            className="mark-band absolute inset-0"
            style={
              { "--from": `${from}%`, "--d": `${Math.abs(from) * 4}ms` } as React.CSSProperties
            }
          >
            <MaskLayer src={ink} color="currentColor" />
            <MaskLayer src={accent} color="var(--accent)" />
          </div>
        </div>
      ))}
    </div>
  );
}
