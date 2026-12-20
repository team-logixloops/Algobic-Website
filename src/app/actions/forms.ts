"use server";

import {
  isTrapped,
  parseAmbassador,
  parseEnquiry,
  type FormState,
  type Parsed,
} from "@/lib/leads";
import { saveRow, type SheetForm } from "@/lib/sheets";

/**
 * The two public endpoints on this site.
 *
 * Both are open on purpose: anybody may send us a message. So neither trusts
 * anything it receives, and both are limited to one effect, which is adding a
 * single row to a sheet. Next checks `Origin` against `Host` before either one
 * runs.
 */
async function submit(
  form: FormData,
  parse: (form: FormData) => Parsed,
  sheet: SheetForm
): Promise<FormState> {
  /* Reported as a failure, not as a fake success: if a person ever trips this,
     they get pointed at Instagram instead of waiting for a reply that was never
     coming. */
  if (isTrapped(form)) return { status: "failed", errors: {} };

  const parsed = parse(form);
  if (!parsed.ok) return { status: "invalid", errors: parsed.errors };

  const saved = await saveRow(sheet, parsed.row);
  return { status: saved ? "sent" : "failed", errors: {} };
}

export async function sendEnquiry(_previous: FormState, form: FormData): Promise<FormState> {
  return submit(form, parseEnquiry, "contact");
}

export async function applyAsAmbassador(_previous: FormState, form: FormData): Promise<FormState> {
  return submit(form, parseAmbassador, "ambassadors");
}
