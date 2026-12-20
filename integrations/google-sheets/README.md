# Connect the website forms to Google Sheets

Takes about ten minutes. Do it once. You need the Google account that should own the data.

The contact form fills a tab called **Contact**. The ambassador form fills a tab called **Ambassadors**. Both tabs create themselves on the first submission.

## 1. Make the sheet

1. Go to [sheets.new](https://sheets.new) and name it, for example `Algobic leads`.
2. Open **Extensions > Apps Script**.
3. Delete what is in `Code.gs`, paste in everything from [`Code.gs`](Code.gs), and save.

## 2. Set the secret

The secret stops strangers from writing to your sheet directly.

1. Make a long random one. In any terminal: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
2. In Apps Script, open **Project Settings** (the gear), scroll to **Script Properties**, and add:

| Property | Value |
|---|---|
| `SECRET` | the random text from step 1 |
| `NOTIFY_EMAIL` | optional, the address that should be told the moment somebody writes in |

Turn `NOTIFY_EMAIL` on. The faster a person hears back, the likelier they are to join.

## 3. Deploy it

1. Click **Deploy > New deployment**, choose the type **Web app**.
2. Execute as: **Me**. Access: **Anyone**. (Not "Anyone with Google account": the website is not signed in to Google.)
3. Click **Deploy** and approve the permissions. Google warns that the app is unverified, because you wrote it. Choose **Advanced**, then continue.
4. Copy the web app URL. It ends in `/exec`.

Open that URL in a browser. You should see `{"ok":true,"service":"algobic forms"}`.

## 4. Give both values to the website

In Vercel: **Project > Settings > Environment Variables**, for Production and Preview:

| Name | Value |
|---|---|
| `SHEETS_WEBHOOK_URL` | the `/exec` URL |
| `SHEETS_WEBHOOK_SECRET` | the same random text as `SECRET` |

Redeploy. Environment variables only reach new deployments.

To test on your own machine, put the same two lines in a file called `.env.local` at the root of the repo. It is already ignored by git. Never commit it.

## 5. Check it

Send yourself one message through `/contact` and one through `/ambassadors`. Both should appear within a few seconds.

## If something is wrong

| What you see | Why |
|---|---|
| The form says it did not go through | One of the two variables is missing, or you did not redeploy after adding it |
| Log says `refused` with `secret` | `SECRET` and `SHEETS_WEBHOOK_SECRET` are different |
| Log says it could not read the response | Access is not set to **Anyone** |
| You changed `Code.gs` and nothing changed | Use **Deploy > Manage deployments > Edit > New version**. A brand new deployment gets a new URL |

The website never claims a message was sent unless the sheet confirmed it. When the sheet is unreachable, the visitor keeps everything they typed and is offered Instagram instead.

## Looking after the data

- The sheet holds names and phone numbers. Share it with people, never with "anyone with the link".
- `/privacy` promises that messages are deleted within 12 months unless the person joins. Put a reminder in your calendar.
- If someone asks for their row to be deleted, delete it and tell them it is done.
- A free Google account can send 100 of these emails a day. Rows keep landing after that; only the emails stop.
