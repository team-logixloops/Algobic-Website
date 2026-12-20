/**
 * `/start`: the five things worth building first, and the ten behind them.
 *
 * This page answers one question, and it is the only page allowed to:
 * *what do I build first?* Every other surface links here instead of
 * re-answering it, per the ownership table in `website.md` section 4.
 *
 * ### How the copy in this file is written, and why
 *
 * Every `scene` opens on a specific moment with a specific person in it, before
 * any feature is named. That is not a style preference. People do not act on
 * categories, they act on situations they recognise, and a reader who has
 * pictured their own group chat before reading the word "bot" has already
 * decided the thing is worth building. Rewritten 2026-08-09 for exactly this:
 * the first version led with what each thing *was*, which is the order a
 * product catalogue uses and the reverse of the order a person decides in.
 *
 * ⚠️ `budgetMinutes` is a budget, not a measurement. It is what the build is
 * being scoped to. When a build ships, its record moves to `builds.ts` with a
 * real `minutes` measured off the clock. The two fields are deliberately named
 * differently so nobody can copy a budget into a measurement by autocomplete.
 *
 * Every title is boring and hyper-specific on purpose. `website.md` section 3:
 * novelty is worth nothing here and search specificity is worth everything.
 * "WhatsApp bot that sends your class timetable every morning" is a page
 * somebody can find. "AI assistant" is not.
 *
 * All fifteen come from the topic bank in `content.md` section 6, which sets
 * the one rule they have to pass first: a real person in India would actually
 * use it. No todo apps, no weather apps, no clones of American SaaS.
 */

export type Starter = {
  /** Reserved for `/builds/[slug]`. A published URL never changes, so this does not. */
  slug: string;
  /** The H1 of the build page this becomes. Names the search phrase. */
  title: string;
  /** What it does, in one or two short sentences. */
  does: string;
  /** Scoped, not measured. Rendered as a budget everywhere it appears. */
  budgetMinutes: number;
  tools: readonly string[];
};

export const STARTERS: readonly Starter[] = [
  {
    slug: "whatsapp-class-timetable-bot",
    title: "WhatsApp bot that sends your class timetable every morning",
    does: "Reads one spreadsheet and posts tomorrow's classes to the group at 9pm. Nobody has to ask.",
    budgetMinutes: 90,
    tools: ["Lovable", "Google Sheets"],
  },
  {
    slug: "college-club-attendance-tracker",
    title: "Attendance tracker for one college club",
    does: "Tap names on your phone. The record is still there in March.",
    budgetMinutes: 75,
    tools: ["Bolt", "Supabase"],
  },
  {
    slug: "syllabus-pdf-to-question-bank",
    title: "Syllabus PDF turned into a question bank",
    does: "Reads your syllabus and gives you practice questions for each unit.",
    budgetMinutes: 120,
    tools: ["Claude", "Lovable"],
  },
  {
    slug: "fee-receipt-reader-spreadsheet",
    title: "Fee receipt reader that fills a spreadsheet",
    does: "Reads a folder of receipts and puts the amount, date and reference number into rows.",
    budgetMinutes: 150,
    tools: ["Replit", "Google Sheets"],
  },
  {
    slug: "hostel-lost-and-found-board",
    title: "Lost and found board for one hostel",
    does: "People post what they lost and what they found, on one page.",
    budgetMinutes: 60,
    tools: ["Lovable", "Supabase"],
  },
] as const;

/**
 * The rest of the bank, carried by the ticker on `/start`.
 *
 * Five get argued for; ten get named. Naming them is not decoration: the most
 * common way to fail at this step is picking nothing, because nothing occurred
 * to you, and ten more specific things occurring to you is the fix.
 */
export const MORE_IDEAS: readonly string[] = [
  "Which elective should I take, decided from last year's marks",
  "Local shop order form with live stock counts",
  "Study group scheduler that reads everyone's free hours",
  "Expense tracker that reads UPI screenshots",
  "Portfolio site built from a GitHub username",
  "Cricket score bot for a group chat",
  "Auto-summariser for a 400-message WhatsApp group",
  "Second-hand book marketplace for one campus",
  "Anonymous feedback box for one class",
  "Notes answer bot for one subject",
] as const;

/**
 * The three tests, and the reason this page is not a quiz.
 *
 * A quiz implies the answer depends on the person. It does not. A good first
 * build is a small useful thing somebody will use this week, and these are how
 * you check that before spending an evening on it.
 *
 * `fails` names a counterexample rather than restating the test, because the
 * counterexample is the part people recognise themselves in. Everybody has
 * started the todo app.
 */
export const PICK_TESTS: readonly {
  test: string;
  detail: string;
}[] = [
  {
    test: "Somebody uses it on Monday",
    detail:
      "Say their name out loud. No name means nobody is waiting for it.",
  },
  {
    test: "It finishes in one evening",
    detail:
      "Under four hours, with the link live. The second evening rarely comes.",
  },
  {
    /* "It stays free forever" until 2026-08-09, which promised something about
       five companies' pricing that nobody here controls. The test is the same;
       the claim is now about the build rather than about the tools' future. */
    test: "It runs on a free tier",
    detail:
      "₹0 to build and ₹0 to run, so you never have to take it down.",
  },
] as const;

/** "3h 20m", "45m". Same formatter shape as `builds.ts`, on purpose. */
export function formatBudget(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}
