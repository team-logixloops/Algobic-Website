# Pricing

What we charge, why, and what is left after costs. The numbers on the site come from `src/lib/plans.ts`. This file explains them.

## The prices

| | Builder | Standout | Standout adds |
|---|---|---|---|
| 1st or 2nd year | ₹19,999 | ₹34,999 | ₹15,000 |
| 3rd or 4th year | ₹25,999 | ₹41,999 | ₹16,000 |
| Working professional | ₹31,999 | ₹49,999 | ₹18,000 |

School: Class 4 and 5 ₹8,499, Class 6 to 8 ₹11,999, Class 9 to 12 ₹14,499.
Every course is 70 days, and every price includes GST. Both are the founder's decisions from 2026-12-21, and both are said beside the price.

Ways in: Trial Week ₹4,999, school Trial Build ₹498, Discovery Call ₹98.

These are the founder's own numbers. The round ones lost ₹1 (₹20,000 became ₹19,999) and nothing got dearer.

## The tactics, and how much to trust them

| Tactic | What the research found | Used here |
|---|---|---|
| **Prices ending in 9** | 69 studies, about 40,000 people. The price looks clearly lower (g = 0.67), but the lift in buying is small (g = 0.13), and one large online test found nothing. | Yes. Costs ₹1. Expect little. |
| **Dearer option first** | The first number seen sets the scale for the next. Widely accepted, not tested on our page. | Not now. Builder comes first, so the cheaper card is read first. Worth testing the other order once there is traffic. |
| **A decoy plan** nobody is meant to pick | Works in the lab, weak or absent in real shops. | No. It also clutters the page. |
| **Nudging to the middle** | Sturdier than decoys. Needs three real options. | Not built. Two packs is simpler to choose from. |
| **Struck-through prices** | Help only when the discount is large and real. Overused, they lower what people think the thing is worth. | None anywhere. The last five came off on 2026-12-21. One comes back only with a receipt for it. |
| **Countdowns, low stock** | Banned for coaching ads in India when false, and listed as a dark pattern. | Never. |
| **A real reason to act now** | No single study. Sound, because it is true. | The price rises ₹6,000 at each stage. |
| **Credit the trial** | Takes the risk out of trying. Our call. | The full ₹4,999 comes off the course. |
| **One price for every track** | Removes a comparison that helps nobody. Our call. | Yes. |

## What is left after costs

The table is in `algobic-os/private/margins.md`, kept out of git because the repository is public. Open it before changing a price or choosing an AI plan. Two rules come out of it:

- **Never offer a year of AI at these prices.** A year costs more than the whole first year course. The AI lasts as long as the course: 70 days, which is three monthly payments on most plans.
- **Buy the AI month by month.** Someone who leaves early then costs us one month, not three.

## The market around us

- The median fee across 67 Indian coding bootcamps that publish one is ₹85,000. (Fair: one comparison site.)
- Coding Blocks sold a five month classroom web course at ₹24,999.
- So ₹19,999 to ₹49,999 is low for something one to one, and normal for something recorded. Say "one to one" early, or people compare us with the wrong thing.

## Before changing a price

1. Run the private margin table with the new number.
2. Change it in `src/lib/plans.ts` only. The pages, the table and the search data follow.
3. Run `npm test`. The tests check that prices rise with the year and that Standout costs more than Builder.
4. Anyone already in conversation gets the price they were told.
5. Write down the date and the old price in `decisions.md`.

## Still open

- Which AI plan each track gets. It depends on the course, so write it per track before the first sale of that track.
- Whether the split costs extra. It should not.
- "GST included" is printed on the site. Every invoice has to show it, and only a business registered for GST may charge it. Confirm the registration with a CA before the first invoice.

## Sources

- Charm pricing meta-analysis, Troll and others, 69 studies (item 20.500.11880/37531 at [universaar](https://universaar.uni-saarland.de/)), [the online test that found nothing](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9387778/)
- [The Limits of Attraction, on decoys](https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/The-Limits-of-Attraction.pdf), [2022 replication](https://ideas.repec.org/a/zag/market/v34y2022i1p9-24.html)
- [Reference price meta-analysis](https://scholar.smu.edu/business_marketing_research/23), [what misused discounts do to a brand](https://www.frontiersin.org/articles/10.3389/fpsyg.2025.1497372/full)
- [Bootcamp fees in India](https://www.bootcampguide.com/blog/coding-bootcamp-fees-india)
- [Claude Pro price in India](https://swapbiswas.com/blog/claude-pro-price-in-india/), [GST on foreign AI subscriptions](https://aiproducts.in/blog/gst-on-foreign-ai-subscriptions-reverse-charge/)
- [ClearTax on GST for education](https://cleartax.in/s/gst-educational-institutions)
