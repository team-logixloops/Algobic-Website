import { TRACKS } from "@/lib/courses";
import { STAGES } from "@/lib/plans";

/**
 * What the two forms accept, and the row each one becomes.
 *
 * Pure functions with no I/O, so every rule here is covered by
 * `tests/leads.test.mjs`. The browser's own `required` and `pattern` checks are
 * a courtesy to the person typing; this is the check that counts, because a
 * server action is a public endpoint and anyone can post to it.
 *
 * Both forms ask for as little as they can. No date of birth, no address, and
 * never a child's name: a parent writes for a child, and the only thing we ask
 * about the child is the class they are in.
 */

export type Option = { value: string; label: string };

export const STAGE_OPTIONS: readonly Option[] = [
  ...STAGES.map((stage) => ({ value: stage.id as string, label: stage.label })),
  { value: "school", label: "Parent of a school student" },
  { value: "institution", label: "School, college or trainer" },
];

export const CLASS_OPTIONS: readonly Option[] = [
  { value: "class-4-5", label: "Class 4 or 5" },
  { value: "class-6-8", label: "Class 6 to 8" },
  { value: "class-9-12", label: "Class 9 to 12" },
];

export const NOT_SURE: Option = { value: "not-sure", label: "Not sure yet" };

export const TRACK_OPTIONS: readonly Option[] = [
  NOT_SURE,
  ...TRACKS.map((track) => ({ value: track.id, label: track.name })),
  { value: "something-else", label: "Something else" },
];

export const PLAN_OPTIONS: readonly Option[] = [
  NOT_SURE,
  { value: "trial-week", label: "Trial Week" },
  { value: "skilled", label: "Skilled" },
  { value: "seen", label: "Skilled + Seen" },
  { value: "school", label: "School course" },
  { value: "institution", label: "Programme for an institution" },
  { value: "discovery-call", label: "Discovery Call" },
];

export const YEAR_OPTIONS: readonly Option[] = [
  { value: "1", label: "1st year" },
  { value: "2", label: "2nd year" },
  { value: "3", label: "3rd year" },
  { value: "4", label: "4th year or later" },
  { value: "pg", label: "Postgraduate" },
];

/** The hidden field only a bot fills in. Never a name a browser would autofill. */
export const TRAP_FIELD = "fax_extension";

export type FormState = {
  status: "idle" | "invalid" | "sent" | "failed";
  errors: Readonly<Record<string, string>>;
};

export const IDLE: FormState = { status: "idle", errors: {} };

/** Column name to value, in the order the sheet should show them. */
export type Row = Record<string, string>;

export type Parsed =
  | { ok: true; row: Row }
  | { ok: false; errors: Record<string, string> };

/* Control characters out, whitespace collapsed, length capped. The cap is a
   ceiling on what one request can push into the sheet, not a design limit. */
function text(form: FormData, name: string, max: number): string {
  const raw = form.get(name);
  if (typeof raw !== "string") return "";
  return raw
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ")
    .replace(/[ ]{2,}/g, " ")
    .trim()
    .slice(0, max);
}

function choice(form: FormData, name: string, options: readonly Option[]): string {
  const value = text(form, name, 60);
  return options.find((option) => option.value === value)?.label ?? "";
}

/**
 * An Indian mobile number however it was typed, or an international one with
 * its plus sign. Returns null for anything that could not be rung.
 */
export function normalisePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  const local = digits.replace(/^(?:0|91)(?=[6-9]\d{9}$)/, "");
  if (/^[6-9]\d{9}$/.test(local)) return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;

  const abroad = input.trim().startsWith("+") && !digits.startsWith("91");
  return abroad && digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function isTrapped(form: FormData): boolean {
  return text(form, TRAP_FIELD, 10) !== "";
}

function checkPerson(form: FormData, errors: Record<string, string>) {
  const name = text(form, "name", 80);
  if (name.length < 2) errors.name = "Type your name.";

  const phone = normalisePhone(text(form, "phone", 30));
  if (!phone) errors.phone = "Type a 10 digit mobile number, or start with + and your country code.";

  if (form.get("consent") !== "yes") {
    errors.consent = "Tick this so we are allowed to contact you.";
  }

  return { name, phone: phone ?? "" };
}

export function parseEnquiry(form: FormData): Parsed {
  const errors: Record<string, string> = {};
  const { name, phone } = checkPerson(form, errors);

  const email = text(form, "email", 120);
  if (email && !isEmail(email)) errors.email = "That email looks incomplete. Fix it or leave it empty.";

  const stage = choice(form, "stage", STAGE_OPTIONS);
  if (!stage) errors.stage = "Pick the one that fits you today.";

  const isSchool = form.get("stage") === "school";
  const schoolClass = isSchool ? choice(form, "class", CLASS_OPTIONS) : "";
  if (isSchool && !schoolClass) errors.class = "Pick the class your child is in.";

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    row: {
      Name: name,
      WhatsApp: phone,
      Email: email,
      "Who they are": stage,
      Class: schoolClass,
      Track: choice(form, "track", TRACK_OPTIONS) || NOT_SURE.label,
      Plan: choice(form, "plan", PLAN_OPTIONS) || NOT_SURE.label,
      Message: text(form, "message", 1500),
    },
  };
}

export function parseAmbassador(form: FormData): Parsed {
  const errors: Record<string, string> = {};
  const { name, phone } = checkPerson(form, errors);

  const email = text(form, "email", 120);
  if (!isEmail(email)) errors.email = "Type an email we can send the reward list to.";

  const college = text(form, "college", 140);
  if (college.length < 2) errors.college = "Type your college name.";

  const city = text(form, "city", 60);
  if (city.length < 2) errors.city = "Type your city.";

  const year = choice(form, "year", YEAR_OPTIONS);
  if (!year) errors.year = "Pick your year.";

  const plan = text(form, "plan", 1500);
  if (plan.length < 20) errors.plan = "Give us a real answer, at least one full sentence.";

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    row: {
      Name: name,
      WhatsApp: phone,
      Email: email,
      College: college,
      City: city,
      Year: year,
      Profile: text(form, "profile", 200),
      "First week": plan,
    },
  };
}
