import assert from "node:assert/strict";
import { createServer } from "node:http";
import { afterEach, beforeEach, test } from "node:test";
import { saveRow } from "../src/lib/sheets.ts";

const ROW = { Name: "Asha Rao", WhatsApp: "+91 98765 43210" };
let server, base, seen, answer;

beforeEach(async (t) => {
  t.mock?.method?.(console, "error", () => {});
  seen = [];
  /* Behaves like Apps Script: takes the POST, then redirects to the answer. */
  server = createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      seen.push({ method: req.method, url: req.url, body });
      if (req.url === "/exec") return res.writeHead(302, { Location: "/answer" }).end();
      res.writeHead(200, { "Content-Type": answer.type }).end(answer.body);
    });
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${server.address().port}`;
  process.env.SHEETS_WEBHOOK_URL = `${base}/exec`;
  process.env.SHEETS_WEBHOOK_SECRET = "s3cret";
  answer = { type: "application/json", body: '{"ok":true}' };
});

afterEach(() => new Promise((done) => server.close(done)));

test("posts the row with the secret and follows the redirect", async () => {
  assert.equal(await saveRow("contact", ROW), true);
  assert.deepEqual(JSON.parse(seen[0].body), { secret: "s3cret", form: "contact", row: ROW });
  assert.equal(seen[1].url, "/answer");
});

test("a refusal, an HTML error page and a dead server all report failure", async () => {
  answer = { type: "application/json", body: '{"ok":false,"error":"secret"}' };
  assert.equal(await saveRow("contact", ROW), false);

  answer = { type: "text/html", body: "<html>Sign in</html>" };
  assert.equal(await saveRow("contact", ROW), false);

  process.env.SHEETS_WEBHOOK_URL = "http://127.0.0.1:1/exec";
  assert.equal(await saveRow("contact", ROW), false);
});

test("missing configuration reports failure and sends nothing", async () => {
  delete process.env.SHEETS_WEBHOOK_SECRET;
  assert.equal(await saveRow("contact", ROW), false);
  assert.equal(seen.length, 0);
});
