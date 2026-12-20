import type { Row } from "@/lib/leads";

/**
 * Hands a form to the Google Sheet.
 *
 * The sheet has an Apps Script attached to it, deployed as a web app, and this
 * posts one row to that script. No Google SDK, no service account and no new
 * dependency: the script runs as the sheet's owner, so the only credential on
 * this side is a shared secret. Setup is in `integrations/google-sheets`.
 *
 * Server only. Neither variable is prefixed `NEXT_PUBLIC_`, so Next never
 * inlines them into a browser bundle, and the only importer is a server action.
 *
 * This reports failure and never hides it. A form that says "sent" when the
 * row went nowhere loses a customer who believes they are waiting for a reply.
 */

export type SheetForm = "contact" | "ambassadors";

/* Apps Script usually answers in one to three seconds and sometimes much later
   on a cold start. Past this, the person is better served by the fallback. */
const TIMEOUT_MS = 12_000;

export async function saveRow(form: SheetForm, row: Row): Promise<boolean> {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_WEBHOOK_SECRET;

  if (!url || !secret) {
    console.error("[forms] SHEETS_WEBHOOK_URL or SHEETS_WEBHOOK_SECRET is not set. Nothing was saved.");
    return false;
  }

  try {
    /* Apps Script answers a POST with a redirect to a one-time URL that holds
       the response, so `redirect: "follow"` is required rather than default
       politeness. */
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, form, row }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    /* A script that throws, or one deployed with the wrong access setting,
       still answers 200 with an HTML page. Only an explicit `ok` counts. */
    const body: unknown = await response.json();
    const ok = typeof body === "object" && body !== null && "ok" in body && body.ok === true;
    if (!ok) console.error(`[forms] the sheet refused a ${form} row`, response.status, body);
    return ok;
  } catch (error) {
    /* The error only. Never the row: logs are not where people's phone numbers
       belong. */
    console.error(`[forms] could not reach the sheet for a ${form} row`, error);
    return false;
  }
}
