# Engineering

How this site is built, and the mistakes already paid for.

## Shape

- Next 16, React 19, Tailwind 4. Every page is static. The only server code is two form actions.
- **Read `node_modules/next/dist/docs/` before using a Next feature.** This version differs from what most references describe.
- Do not add a dependency without a reason that survives a day. The forms added none.
- Content and facts live in `src/lib/*.ts`. Pages read them. A price, a track or a rule typed into a page is a bug.

| Change | Edit |
|---|---|
| A price or plan | `src/lib/plans.ts` |
| A track, a pack, a step of the path | `src/lib/courses.ts` |
| Ranks, rewards, ambassador rules | `src/lib/ambassadors.ts` |
| What a form accepts | `src/lib/leads.ts` |
| Menus | `src/lib/nav.ts` |
| The date search engines see | `updated` in `src/lib/site.ts` |

`public/llms.txt` is written by hand. Change it when the offer changes.

## How a form reaches the sheet

```
browser  >  server action      >  lib/leads.ts   >  lib/sheets.ts      >  Apps Script  >  Google Sheet
            actions/forms.ts      check, tidy       post with a secret     check the secret,
                                                                           lock, write a row, email
```

- The secret and the sheet's address exist only on the server: `SHEETS_WEBHOOK_URL` and `SHEETS_WEBHOOK_SECRET`. **Without them every form honestly reports failure.** Set up steps: `integrations/google-sheets/README.md`.
- Apps Script always answers with status 200, even when it fails. Only the body `{"ok":true}` counts as saved.
- It replies with a redirect. Follow it with a GET, which `fetch` does by default.
- Text starting with `=`, `+`, `-` or `@` is escaped before it is written, so nobody can put a formula in the founder's sheet.
- A hidden field catches simple bots. They are told it worked, and nothing is saved.
- The same submission twice in a row writes one row.
- Changing `Code.gs` does nothing until you publish a **new version** of the same deployment.

**When to move off Sheets** (our call): more than about 50 leads a day, a second person working the list, or anything that needs a login. Sheets is a fine inbox and a poor database.

## Never

- Commit `.env.local` or print a secret in a log.
- Log names, phone numbers or messages. The server log records only that something failed.
- Trust the browser. Every value is checked again on the server against a fixed list.
- Tell a visitor something was saved when it might not have been.

## Running it here

The founder's machine has 16 GB and `next dev` has run it out of memory twice.

```
npx next build                  about 20 seconds
npx next start -p 3000
npm test                        under 2 seconds, no network
npx tsc --noEmit
npx eslint
```

To try the forms without Google, point `SHEETS_WEBHOOK_URL` at a small local server that answers `{"ok":true}`.

## Mistakes already made

| What happened | Why | The rule |
|---|---|---|
| People without JavaScript could not see the non-tech tracks or the school prices | Tailwind hides `[hidden]` with `!important` inside a layer, and that beats an `!important` outside it | Override it from inside `@layer base`. Test with scripts off |
| Our own error messages never appeared | The browser's `required` check stepped in first, one bubble at a time | `noValidate` once scripts have loaded, the browser's check before that |
| A refused field scrolled underneath the sticky header | Focus scrolls to the top edge of the window, not of the content | `scroll-mt` on every control |
| "the door.ALGOBIC\" | JSX drops the space at a line break before an element | Write `{" "}`, and read the built page |
| A form emptied itself after a failed send | React resets a form after its `action` runs | Keep values in state and call the action from `onSubmit` |
| Dashes kept returning | They arrive with pasted or generated text | Search for both dash characters before each commit |

## Before every push

1. Build, types, lint, tests.
2. Search the repo for em and en dashes. The count must be zero.
3. Open the changed pages on a phone size and look.
4. If a form changed, send a real message through it and find the row.
5. After the deploy, send one more on the live site.

## Sources

- [Apps Script web apps](https://developers.google.com/apps-script/guides/web), [its content service and the redirect](https://developers.google.com/apps-script/guides/content), [its daily limits](https://developers.google.com/apps-script/guides/services/quotas)
