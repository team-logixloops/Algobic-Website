/**
 * The preloader.
 *
 * One sentence condensing out of noise, over a field of dashes blowing across
 * the screen on the mark's own diagonal. Then the ground leaves on the slash and
 * the home page is standing there.
 *
 * The code travels inside the page as a plain inline script, like the theme one
 * in `layout.tsx`, and not as a client component. A component cannot start until
 * the bundle has loaded, which on a first visit is most of a second in, and by
 * then half of this is over. Inline, it runs before the first frame.
 *
 * That also settles when it plays: when the home page is opened or refreshed. A
 * browser does not run a script that React inserts later, so coming back to the
 * home page from inside the site never covers a page already on screen.
 *
 * All of the timing lives in `globals.css`, keyed off the `data-preload`
 * attribute the head script stamps on `<html>`. The code here only draws the
 * dashes and scrambles the letters. If it failed, the sentence would still show,
 * the cover would still leave and the page would still arrive, on time.
 */

const LINE = "Everything here was noise first";

/**
 * Sent to the browser as text, so it must stand alone: nothing from outside this
 * function, no imports, no constants from above.
 */
function run() {
  const html = document.documentElement;
  const root = document.currentScript?.parentElement;
  const canvas = root?.querySelector("canvas");
  if (!root || !canvas || !html.hasAttribute("data-preload")) return;

  const release = () => html.removeAttribute("data-preload");
  /* The stylesheet decides whether there is a cover at all: someone who asks for
     less motion has none. */
  if (getComputedStyle(root).display === "none") return release();
  /* The attribute also delays the page's own arrival, so it outlives the cover.
     The last piece of the cat lands about 3.1 seconds in. */
  setTimeout(release, 3600);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const style = getComputedStyle(html);
  /* The build may write `2200ms` as `2.2s`. */
  const ms = (name: string) => {
    const raw = style.getPropertyValue(name).trim();
    return parseFloat(raw) * (raw.endsWith("ms") ? 1 : 1000);
  };
  const total = ms("--preload-total");
  const resolve = ms("--preload-resolve");
  const calm = ms("--preload-content-out") - 100;
  const ink = style.getPropertyValue("--foreground");
  const accent = style.getPropertyValue("--accent");
  const mono = `${style.getPropertyValue("--font-plex-mono")}, ui-monospace, monospace`;

  const pick = <T,>(list: ArrayLike<T>) => list[Math.floor(Math.random() * list.length)];

  /* The letters. ASCII only, so the mono face is sure to have them. */
  const noise = "!<>-_\\/[]{}=+*^?#";
  const cells = Array.from(root.querySelectorAll<HTMLElement>("[data-cell]"))
    /* Spaces never scramble. A gap that moves reads as a typo. */
    .filter((el) => el.textContent !== " ")
    .map((el) => ({
      el,
      letter: el.textContent,
      /* Every letter is noise from the first frame. Only the end is staggered. */
      end: resolve * (0.35 + Math.random() * 0.65),
      done: false,
    }));
  for (const cell of cells) {
    cell.el.setAttribute("data-dud", "");
    cell.el.textContent = pick(noise);
  }

  const paintText = (t: number) => {
    for (const cell of cells) {
      if (cell.done) continue;
      if (t >= cell.end) {
        cell.el.textContent = cell.letter;
        cell.el.removeAttribute("data-dud");
        cell.done = true;
      } else if (Math.random() < 0.28) {
        /* Held for a few frames at a time. Swapping every letter every frame is
           a grey shimmer, not noise. */
        cell.el.textContent = pick(noise);
      }
    }
  };

  /* The dashes. Mostly hyphens on purpose: the mark is horizontal bars, and an
     even split read as rain. */
  const glyphs = "------\\\\×·";
  /* Few sizes, and marks sorted by them: setting the font is the slow part. */
  const sizes = [0.72, 0.9, 1.1, 1.38, 1.85];
  type Mark = {
    x: number;
    y: number;
    speed: number;
    glyph: string;
    size: number;
    alpha: number;
    accent: boolean;
    swapAt: number;
  };
  let marks: Mark[] = [];
  let width = 0;
  let height = 0;
  let angle = 0;

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    /* The wind blows on the same angle as every slash on the site. */
    angle = (parseFloat(style.getPropertyValue("--slash-angle")) * Math.PI) / 180;

    if (marks.length) {
      /* Carried across, not rebuilt: a phone hiding its address bar lands here,
         and starting the field again would show. */
      for (const mark of marks) {
        mark.x *= w / width;
        mark.y *= h / height;
      }
    } else {
      const count = Math.min(Math.max(Math.round((w * h) / 2600), 120), 460);
      marks = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        /* Starts above the screen too: marks drift down as they travel. */
        y: Math.random() * h * 1.5 - h * 0.35,
        /* Mostly slow, with a few that tear across. */
        speed: 0.32 + Math.random() * Math.random() * 2,
        glyph: pick(glyphs),
        size: Math.floor(Math.random() * Math.random() * sizes.length),
        alpha: 0.12 + Math.random() * 0.46,
        accent: Math.random() < 0.1,
        swapAt: 0,
      })).sort((a, b) => a.size - b.size);
    }
    width = w;
    height = h;
  };

  const paintField = (t: number, dt: number) => {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    /* Two waves that never line up read as weather. One reads as a pulse. The
       wind drops to nothing as the sentence completes. */
    const gust = Math.max(
      0,
      (0.58 + Math.sin(t / 620) * 0.24 + Math.sin(t / 271) * 0.18) *
        (1 - Math.min(Math.max((t - resolve) / (calm - resolve), 0), 1))
    );
    const travel = (width / 2600) * gust * dt;
    const base = Math.min(Math.max(width / 74, 11), 22);
    const margin = base * 3;
    let size = -1;

    ctx.clearRect(0, 0, width, height);
    for (const mark of marks) {
      mark.x += travel * mark.speed * dx;
      mark.y += travel * mark.speed * dy;
      if (gust > 0 && t >= mark.swapAt) {
        mark.glyph = pick(glyphs);
        mark.swapAt = t + (70 + Math.random() * 520) / (0.35 + gust);
      }
      if (mark.x > width + margin || mark.y > height + margin) {
        mark.x = -margin;
        mark.y = Math.random() * height * 1.35 - height * 0.3;
      }

      if (mark.size !== size) {
        size = mark.size;
        ctx.font = `500 ${base * sizes[size]}px ${mono}`;
      }
      ctx.fillStyle = mark.accent ? accent : ink;

      /* A fast mark leaves two fainter copies of itself back along the wind. */
      const streak = mark.speed * gust - 0.8;
      if (streak > 0) {
        for (const g of [2, 1]) {
          const reach = base * streak * 1.4 * g;
          ctx.globalAlpha = (mark.alpha * 0.3) / g;
          ctx.fillText(mark.glyph, mark.x - dx * reach, mark.y - dy * reach);
        }
      }
      ctx.globalAlpha = mark.alpha;
      ctx.fillText(mark.glyph, mark.x, mark.y);
    }
  };

  /* The stylesheet's own clock, read rather than rebuilt, so the letters can
     never still be resolving while the cover leaves. */
  const clock = root.getAnimations()[0];
  let last = performance.now();

  const frame = (now: number) => {
    const t = Number(clock?.currentTime ?? now);
    /* Someone left before the cover did. */
    if (!root.isConnected) return release();
    paintText(t);
    if (t >= total) {
      /* A full screen canvas is four bytes a pixel, held for nothing. */
      canvas.width = canvas.height = 0;
      removeEventListener("resize", resize);
      return;
    }
    /* A tab coming back after two seconds must not throw every dash off. */
    paintField(t, Math.min(now - last, 50));
    last = now;
    requestAnimationFrame(frame);
  };

  resize();
  addEventListener("resize", resize);
  requestAnimationFrame(frame);
}

const MARKUP =
  '<div class="preloader__sheet"></div>' +
  '<div class="preloader__content">' +
  '<canvas class="preloader__field"></canvas>' +
  '<p class="preloader__line">' +
  [...LINE].map((letter) => `<span data-cell>${letter}</span>`).join("") +
  '<span class="preloader__stop">.</span></p></div>' +
  `<script>(${run.toString()})()</script>`;

/** Raw markup, because the script rewrites the letters before React arrives. */
export function Preloader() {
  return (
    <div
      className="preloader"
      aria-hidden="true"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: MARKUP }}
    />
  );
}
