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
  {
    slashes: 1,
    name: "Scout",
    does: "You tell people. Your section, your hostel, your group chats. You know who has been meaning to start something.",
    earns: "Cash when somebody you bring in joins a course.",
  },
  {
    slashes: 2,
    name: "Host",
    does: "You get people in a room. A build night, a session between classes, a table at the fest.",
    earns: "Everything a Scout earns, plus rewards for what you run.",
  },
  {
    slashes: 3,
    name: "Captain",
    does: "You run the campus. Scouts and Hosts come to you first, and you come to us.",
    earns: "The best rewards on the list, and the first pick of the prizes.",
  },
] as const;

export const REWARDS: readonly { head: string; body: string }[] = [
  {
    head: "Cash rewards",
    body: "Real money, in rupees. Not points, not coupons.",
  },
  {
    head: "The coolest prizes",
    body: "Things you would have bought for yourself. No keychains, no pens with our name on them.",
  },
  {
    head: "Incentives that climb",
    body: "Every slash you add to your name makes the same work worth more.",
  },
] as const;

export const RULES: readonly { head: string; answer: string; body: string }[] = [
  {
    head: "Say you are an ambassador",
    answer: "Every time you post or pitch.",
    body: "You earn from this, and the person listening deserves to know it. It is also what India's advertising rules ask of anyone who is paid to recommend something.",
  },
  {
    head: "Never promise a job",
    answer: "Or a salary, or a placement, or a seat that is about to run out.",
    body: "We do not say it, so you cannot either. If you do not know an answer, say that and send them to us.",
  },
  {
    head: "No spam",
    answer: "Ten real conversations beat a thousand forwards.",
    body: "Do not message strangers in bulk, and do not hand us anybody's number without asking them first. They fill in the form themselves.",
  },
  {
    head: "You see the reward list first",
    answer: "In writing, with amounts, before you do any work.",
    body: "Read it, ask about it, then decide. If the list ever changes, what you have already earned does not.",
  },
] as const;
