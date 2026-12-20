import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { COURSE_DAYS, PACKS, PATH_STEPS, TRACKS } from "../src/lib/courses.ts";
import { ENTRY_OFFERS, PLANS, STAGES, plansFor, rupees } from "../src/lib/plans.ts";
import { REFUNDS } from "../src/lib/refunds.ts";

test("the six course prices are the ones the founder set", () => {
  assert.deepEqual(
    plansFor("college").map((plan) => [plan.id, plan.price]),
    [
      ["year-1-2-builder", 19999], ["year-1-2-standout", 34999],
      ["year-3-4-builder", 25999], ["year-3-4-standout", 41999],
      ["working-builder", 31999], ["working-standout", 49999],
    ]
  );
  assert.deepEqual(plansFor("school").map((plan) => plan.price), [8499, 11999, 14499]);
  assert.equal(ENTRY_OFFERS.trialWeek.price, 4999);
});

test("waiting always costs more and the wider pack is never cheaper", () => {
  STAGES.slice(1).forEach((stage, i) => {
    for (const { id } of PACKS) assert.ok(stage.prices[id] > STAGES[i].prices[id], `${stage.id} ${id}`);
  });
  for (const stage of STAGES) assert.ok(stage.prices.standout > stage.prices.builder, stage.id);
});

test("every price says GST is included, and no plan carries a struck-through one", () => {
  for (const plan of PLANS) {
    assert.match(plan.unit, /GST included/, plan.id);
    assert.ok(!("listPrice" in plan), plan.id);
  }
  for (const offer of Object.values(ENTRY_OFFERS)) assert.ok(!("listPrice" in offer), offer.id);
});

test("a course is 70 days everywhere, and the public text file says the same", () => {
  assert.equal(COURSE_DAYS, 70);
  for (const plan of [...plansFor("college"), ...plansFor("school")]) assert.match(plan.unit, /^for 70 days/, plan.id);
  assert.match(readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8"), /runs for 70 days/);
});

test("the refund table covers every day of the course with no gap", () => {
  const days = REFUNDS.flatMap((row) => {
    const range = row.when.match(/^Day (\d+) to (\d+)$/);
    return range ? [[Number(range[1]), Number(range[2])]] : [];
  });
  assert.equal(days[0][0], 1);
  assert.equal(days.at(-1)[1], COURSE_DAYS);
  for (let i = 1; i < days.length; i++) assert.equal(days[i][0], days[i - 1][1] + 1);
});

test("the trial's credit line states its real price", () => {
  assert.ok(ENTRY_OFFERS.trialWeek.assurance.includes(rupees(ENTRY_OFFERS.trialWeek.price)));
});

test("ids are unique, because they are URL fragments", () => {
  const ids = [...PLANS, ...Object.values(ENTRY_OFFERS), ...STAGES, ...TRACKS].map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("both packs and both kinds of step exist", () => {
  assert.deepEqual(PACKS.map((pack) => pack.id), ["builder", "standout"]);
  assert.deepEqual([...new Set(PATH_STEPS.map((step) => step.pack))], ["builder", "standout"]);
});

test("the public text file names both packs and states their real prices", () => {
  const text = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
  for (const { id, name } of PACKS) {
    const line = text.split("\n").find((row) => row.startsWith(`- ${name}: ₹`));
    assert.ok(line, name);
    for (const stage of STAGES) assert.ok(line.includes(rupees(stage.prices[id])), `${name} ${stage.id}`);
  }
});
