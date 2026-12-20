/**
 * The ambassador programme.
 *
 * The name is the mark. `ALGOBIC\` ends in a slash, so an ambassador's name
 * does too, and rank is counted the way a uniform counts it: one slash, two,
 * three. It costs nothing to print, it fits in an Instagram bio, and it means
 * nothing to anybody until they ask, which is the point of it.
 *
 * The official title is "Algobic\ Ambassador": the company's name, signed the
 * way the company signs it, and a phrase a recruiter understands.
 *
 * ⚠️ No amounts here. Rewards are promised as cash, prizes and incentives, and
 * the list with the amounts goes to each person in writing when they are
 * accepted. A number printed on this page is a number owed to everybody who
 * read it. The working sheet is kept out of git: see
 * `algobic-os/playbook/ambassadors.md`.
 */

export type Rank = {
  slashes: 1 | 2 | 3;
  name: string;
  does: string;
  earns: string;
};

export const RANKS: readonly Rank[] = [
  { slashes: 1, name: "Scout", does: "You tell people.", earns: "Cash when someone you bring joins." },
  { slashes: 2, name: "Host", does: "You run sessions.", earns: "Scout rewards, plus more for every session." },
  { slashes: 3, name: "Captain", does: "You lead the campus.", earns: "The best rewards, and first pick of the prizes." },
] as const;

export const REWARDS: readonly { head: string; body: string }[] = [
  { head: "Cash rewards", body: "Real money, in rupees. No points, no coupons." },
  { head: "The coolest prizes", body: "Things you would buy for yourself." },
  { head: "Incentives that grow", body: "Every rank earns more than the last." },
] as const;

/** What every ambassador agrees to. The duty behind the first one is ours too. */
export const RULES: readonly string[] = [
  "Say you are an ambassador, every time you post or pitch.",
  "Never promise a job, a salary or a placement.",
  "No spam. People fill in the form themselves.",
  "You see the full reward list, with amounts, before you do any work.",
] as const;
