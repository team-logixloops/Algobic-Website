# The playbook

What this company has learned about selling, teaching, pricing, design and engineering, written down so nobody learns it twice. This page is loaded at the start of every session. The files below are opened when the work touches them.

| File | Open it before you |
|---|---|
| [sales.md](sales.md) | reply to a lead, write a follow-up, take a call |
| [marketing.md](marketing.md) | write a page, a post, an ad or a headline |
| [pricing.md](pricing.md) | change a price, add a plan, run an offer, promise an AI subscription |
| [teaching.md](teaching.md) | write a syllabus, plan a build ladder, train a coach |
| [ambassadors.md](ambassadors.md) | accept an ambassador, set or pay a reward |
| [design.md](design.md) | add a page, a section, a form or a control |
| [engineering.md](engineering.md) | touch code, the forms, the sheet or a deploy |
| [legal.md](legal.md) | make a claim, collect data, publish a testimonial, write refund terms |

The older files one folder up still hold: `brand.md` is who we are, `design.md` is the design system, `website.md` is the page map and search plan, `decisions.md` is why. If two files disagree, the newest entry in `decisions.md` wins.

## What we sell, in five lines

1. Fundamental courses, six tech and six non-tech. Same path, same price, 70 days, for every track.
2. **Skilled** is the course plus a paid AI subscription that lasts until the course ends. **Skilled + Seen** adds LinkedIn, resume, interview prep and getting found.
3. The price follows the year the buyer is in. Earlier is cheaper. School is priced by class. GST is always included.
4. The syllabus is written after a one to one session, so it is never published. The seven steps are published instead.
5. Nobody pays before they have five things in writing: dates, teacher, AI subscription, total, refund terms.

Prices live in `src/lib/plans.ts`. Tracks, packs, the path and the length live in `src/lib/courses.ts`. Refund terms live in `src/lib/refunds.ts`. Never type any of them into a page.

**This repository is public.** Margins, ambassador amounts and what each track teaches live in `algobic-os/private/`, which git ignores. Never copy them into a file git tracks, a page or a commit message.

## Rules that do not bend

**Words**
- No em-dashes and no en-dashes, anywhere. Use a full stop, a colon, a comma, or "to" in a range.
- Write like a person talking. If a sentence could sit on any other company's site, delete it.
- The name carries its backslash wherever a reader sees it: `ALGOBIC\`, "Algobic\ Ambassador". Use `<BrandName />`.

**Claims**
- Never promise a job, a salary, a rank or a placement. Not on a page, not on WhatsApp, not through an ambassador.
- No countdowns, no "seats left", no "offer ends tonight". The only deadline we use is real: the price goes up with the year.
- No struck-through prices. One may only appear if people really paid it.
- A number gets a source or it does not get printed. No invented students, reviews or results.

**Selling**
- Answer a lead the same hour. Nothing else on this list is worth as much.
- If a course is wrong for someone, say so.

**Building**
- Phones first. Nothing may scroll sideways at 320px, and the price must be visible without scrolling.
- Text clears 4.5:1 contrast, large text and control edges clear 3:1, tap targets are 44px.
- A form never says "sent" unless the sheet confirmed the row.
- Work on `main`. Do not run `next dev` on the founder's machine, it runs out of memory: use `npx next build` then `npx next start`.

## How to keep this useful

Each file marks how sure we are:

- **Strong**: more than one good study, or a rule we read at a reliable source.
- **Fair**: one good study, or several decent secondary sources.
- **Weak**: repeated often, never traced to its origin.
- **Our call**: a judgement with no outside evidence. Change it when the results say so.

When our own numbers disagree with a study, our numbers win. Write down what happened, the date, and the sample size, then change the rule.

Last full review: 2026-12-21.
