# Design

Working rules for anything a visitor sees. The design system itself, colours, type, the slash, motion, is in [`../design.md`](../design.md). This file is how to use it without spoiling it.

## The test

Cover the logo. If the screen could belong to another company, it is not finished.

## Where the character comes from

One idea, used with nerve: the backslash. It divides, it points, it counts, it signs. Before adding a new device, ask whether the slash already does it.

| Job | How the slash does it | Where |
|---|---|---|
| Sign a title | Every page heading ends on the accent backslash | `page-masthead.tsx` |
| Count rank | `Scout\`, `Host\\`, `Captain\\\` | `/ambassadors` |
| Make it yours | Your name appears with a slash as you type it | `forms/ambassador-form.tsx` |

The slash is the one bold thing. Everything around it stays quiet: plain Inter for reading, one orange button per screen, a closed list where there are many answers. (Our call, 2026-12-21, after the founder found the pages cluttered.)

**Things that make a page look generated.** Avoid all of them: a grid of three cards with icons, a gradient behind a centred headline, a pill above the title, emoji as bullets, glowing borders, every section fading up the same way, the same padding on every section, a testimonial carousel, "Trusted by" logos.

## Page shape

- **Few words.** A page heading, one sentence under it, then the thing itself. If a section needs a paragraph to explain why it exists, cut the section.
- **Small type.** Headings top out at 4rem on a laptop. Body text is 16 to 17px.
- **Motion is welcome, clutter is not.** See [Motion](#motion) below.
- **Many answers fold.** Questions, legal clauses and code samples sit closed, with the answer or the position visible.

- One question per section, in the order the reader asks it. The order is in [marketing.md](marketing.md).
- One main action per screen. A second may exist, outlined, never filled.
- Show the price early. Hiding it costs trust and wastes both sides' time.
- Put the proof beside the claim, not in a separate section.
- The ending is an ending: one line, one button, then the footer.

## Motion

The founder likes motion and loves the preloader. What they did not like was a page they could not read, and a home page that seemed to load twice. Taking all the motion out was the wrong fix and lasted a day. (2026-12-21, D-013.)

One idea, from the logo: **loose bars gather in from the left, and the name ends in a slash.** So everything that moves on its own does one of those two things.

| What | Where | Phone |
|---|---|---|
| Preloader: a sentence comes out of noise, the cover leaves on the slash | Home page, when it is opened or refreshed. Not when coming back from inside the site | 1.5 seconds instead of 2.2 |
| The slash drops into the end of the heading | Every page | Yes |
| The line under the heading and the buttons slide in | Every page | Only behind the preloader |
| The cat puts itself together | Home page | No, the cat is not shown there |
| Each screen stops at the header and the next one swings in over it, its edge drawing the slash | Home page, on windows at least 1024px wide and 576px tall | No, plain sections |
| Lists gather as they come up the page, and one line runs through the numbered steps | Courses, builds, ambassadors, fact lists. On the home page only the line, because the swing already brings the list | No |
| An opened tab or answer slides in | Anywhere that folds | Yes, it answers a tap |
| Buttons and cards fill along the slash, rows draw a line | Under a pointer | No |

Rules:

- **Once.** Nothing may play twice in one load. Count `animationstart` per element before shipping.
- **CSS only.** No scroll library, and nothing taken out of the document and put back. That is what replayed the whole home page four seconds in. Panels are held with `position: sticky`.
- **A home page panel must fit one screen** at 1024 by 576, header included. Anything taller is covered by the next panel before it can be read.
- **Headings never hide.** The words are there on the first frame. Only the slash moves.
- **Prices never wait** on a page people open to see the price.
- **Phones get very little.** No scroll motion below 48rem.
- Someone who asks for less motion gets none, and no cover. A printed page and a page with no script are complete.

## Phones first

Most of our readers hold a phone, often a cheap one on mobile data.

- Check at **320, 390, 768, 1366 by 657 and 1440**. The fourth is a small laptop with browser bars, and it is where main buttons fall below the fold.
- Nothing scrolls sideways except on purpose. **If a table must scroll, the column people came for stays on screen.** An early draft of `/pricing` had a price table whose price column was off the edge of every phone.
- Tap targets 44px or more. Body type 16px in form fields, or iPhones zoom the page.
- The sticky header covers about 90px. Anything that receives focus or a jump link needs `scroll-mt` to clear it.

## Forms

| Rule | How sure |
|---|---|
| Fewer fields. Every one removed raises completion | Strong |
| One column, label above the field, always visible. A placeholder is not a label | Strong |
| One field for a full name, one for a phone number. Do not split them | Strong |
| Say "(optional)" on the optional ones, and have two at most | Fair |
| The easy questions first, the phone number after | Our call |
| Show all errors at once, under their fields, saying how to fix each, and move focus to the first | Strong |
| Never empty a form because sending failed | Strong |
| "Not sure yet" is a real answer, and the default | Our call |

In a published test, forms that followed the basic guidelines were completed correctly first time by 78% of people, against 42% for those that did not.

## Choosing between two things

When content splits in two, like tech and non-tech, use plain tabs when people know which one is theirs. Use two sections when they need to compare. Keep both halves in the page either way, so search engines and people without scripts get everything, and make each half linkable (`/courses#non-tech`).

## Access

- 4.5:1 for text, 3:1 for large text, control edges and focus rings. Work it out, do not squint. `--accent` on paper is 2.44:1, so it is for decoration only. Use `--accent-ink` for anything that must be read.
- An unselected tab is not a disabled one. It still needs 3:1.
- Headings step down one level at a time. One `h1`.
- Respect `prefers-reduced-motion`. Everything still reads with motion off and with scripts off.

## Before calling it done

1. Screenshot every changed page at the five sizes, light and dark, and **look at each one**.
2. Use the form the way an impatient person would: empty, wrong, twice, offline.
3. Tab through it without a mouse.
4. Read every word aloud.
5. Take one thing away.

## Sources

- [Nielsen Norman Group on form design](https://www.nngroup.com/articles/web-form-design/) and [progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
- [Baymard on the number of form fields](https://baymard.com/blog/checkout-flow-average-form-fields) and [single input fields on phones](https://baymard.com/blog/mobile-form-usability-single-input-fields)
