import * as React from "react";

/**
 * A line of a heading that ends in the mark's own backslash. The words stay
 * still and the slash drops into place along its own angle.
 *
 * The slash is tied to the last word, or a narrow phone could break the line
 * between them.
 */
export function SlashLine({ text, slash = "\\" }: { text: string; slash?: string }) {
  const cut = text.lastIndexOf(" ") + 1;
  return (
    <>
      {text.slice(0, cut)}
      <span className="whitespace-nowrap">
        {text.slice(cut)}
        <span aria-hidden="true" className="slash-drop text-accent">
          {slash}
        </span>
      </span>
    </>
  );
}
