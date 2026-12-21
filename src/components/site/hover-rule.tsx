/**
 * The accent line that draws along the bottom of a row under the pointer. The
 * row needs `group relative`. It covers the row's own hairline, so it adds
 * nothing to the page at rest.
 */
export function HoverRule() {
  return (
    <span
      aria-hidden="true"
      className="nav-rule absolute inset-x-0 -bottom-px block h-0.5 bg-accent"
    />
  );
}
