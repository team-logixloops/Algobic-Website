import assert from "node:assert/strict";
import { test } from "node:test";
import { isTrapped, normalisePhone, parseAmbassador, parseEnquiry, TRAP_FIELD } from "../src/lib/leads.ts";

function form(values) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const ENQUIRY = { name: "Asha Rao", phone: "98765 43210", stage: "year-1-2", consent: "yes" };
const AMBASSADOR = {
  name: "Asha Rao",
  phone: "9876543210",
  email: "asha@example.com",
  college: "Example College",
  city: "Nagpur",
  year: "2",
  plan: "I would show three builds to my section on Friday.",
  consent: "yes",
};

test("an Indian number normalises however it was typed", () => {
  for (const typed of ["9876543210", "98765 43210", "098765-43210", "+91 9876543210", "91 98765 43210", "+91-98765-43210"]) {
    assert.equal(normalisePhone(typed), "+91 98765 43210", typed);
  }
});

test("numbers nobody could ring are refused", () => {
  for (const typed of ["", "12345", "1234567890", "98765432101", "+91 12345 67890", "call me"]) {
    assert.equal(normalisePhone(typed), null, typed);
  }
});

test("a number from abroad needs its plus sign", () => {
  assert.equal(normalisePhone("+44 7700 900123"), "+447700900123");
  assert.equal(normalisePhone("44 7700 900123"), null);
});

test("the smallest valid enquiry becomes a full row", () => {
  const parsed = parseEnquiry(form(ENQUIRY));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.row, {
    Name: "Asha Rao",
    WhatsApp: "+91 98765 43210",
    Email: "",
    "Who they are": "1st or 2nd year",
    Class: "",
    Track: "Not sure yet",
    Plan: "Not sure yet",
    Message: "",
  });
});

test("labels reach the sheet, not internal ids", () => {
  const { row } = parseEnquiry(form({ ...ENQUIRY, track: "web-development", plan: "seen" }));
  assert.equal(row.Track, "Web Development");
  assert.equal(row.Plan, "Skilled + Seen");
});

test("every missing required field gets its own message", () => {
  const parsed = parseEnquiry(form({}));
  assert.equal(parsed.ok, false);
  assert.deepEqual(Object.keys(parsed.errors).sort(), ["consent", "name", "phone", "stage"]);
});

test("a parent must give the class, and nobody else is asked for it", () => {
  assert.ok(parseEnquiry(form({ ...ENQUIRY, stage: "school" })).errors.class);
  assert.equal(parseEnquiry(form({ ...ENQUIRY, stage: "school", class: "class-6-8" })).row.Class, "Class 6 to 8");
  assert.equal(parseEnquiry(form({ ...ENQUIRY, class: "class-6-8" })).row.Class, "");
});

test("values outside the lists never reach the sheet", () => {
  assert.ok(parseEnquiry(form({ ...ENQUIRY, stage: "=HYPERLINK(1)" })).errors.stage);
  assert.equal(parseEnquiry(form({ ...ENQUIRY, track: "<script>" })).row.Track, "Not sure yet");
});

test("text is capped and stripped of control characters, line breaks survive", () => {
  const { row } = parseEnquiry(form({ ...ENQUIRY, message: `a\u0000b\r\nc${"x".repeat(5000)}` }));
  assert.equal(row.Message.length, 1500);
  assert.ok(row.Message.startsWith("a b\nc"));
});

test("an ambassador needs an email, a college, a city, a year and a real answer", () => {
  assert.equal(parseAmbassador(form(AMBASSADOR)).ok, true);
  for (const key of ["email", "college", "city", "year", "plan", "consent"]) {
    const { [key]: _dropped, ...rest } = AMBASSADOR;
    assert.deepEqual(Object.keys(parseAmbassador(form(rest)).errors), [key], key);
  }
  assert.ok(parseAmbassador(form({ ...AMBASSADOR, plan: "posters" })).errors.plan);
});

test("the trap catches a filled hidden field only", () => {
  assert.equal(isTrapped(form(ENQUIRY)), false);
  assert.equal(isTrapped(form({ ...ENQUIRY, [TRAP_FIELD]: "22" })), true);
});
