/* Runs the real Code.gs against a small stand-in for Google's services. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../integrations/google-sheets/Code.gs", import.meta.url), "utf8");

class Sheet {
  grid = [];
  getLastRow() { return this.grid.length; }
  getLastColumn() { return Math.max(0, ...this.grid.map((row) => row.length)); }
  setFrozenRows() {}
  getRange(row, column, rows, columns) {
    const range = {
      getValues: () => [Array.from({ length: columns }, (_, i) => this.grid[row - 1]?.[column - 1 + i] ?? "")],
      setValues: ([values]) => {
        this.grid[row - 1] ??= [];
        values.forEach((value, i) => (this.grid[row - 1][column - 1 + i] = value));
        return range;
      },
      setFontWeight: () => range,
    };
    return range;
  }
}

let tabs, mail, properties, gs, mailFails;

beforeEach(() => {
  tabs = {};
  mail = [];
  mailFails = false;
  properties = { SECRET: "s3cret", NOTIFY_EMAIL: "owner@example.com" };
  const cache = new Map();
  gs = vm.createContext({
    console: { error() {} },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key) => properties[key] ?? null }) },
    CacheService: { getScriptCache: () => ({ get: (k) => cache.get(k) ?? null, put: (k, v) => cache.set(k, v) }) },
    Utilities: {
      DigestAlgorithm: {}, Charset: {},
      computeDigest: (_a, text) => createHash("sha256").update(text).digest(),
      base64Encode: (bytes) => Buffer.from(bytes).toString("base64"),
    },
    ContentService: { MimeType: {}, createTextOutput: (text) => ({ setMimeType: () => JSON.parse(text) }) },
    MailApp: { sendEmail: (...args) => { if (mailFails) throw new Error("quota"); mail.push(args); } },
    SpreadsheetApp: {
      flush() {},
      getActiveSpreadsheet: () => ({
        getSheetByName: (name) => tabs[name] ?? null,
        insertSheet: (name) => (tabs[name] = new Sheet()),
      }),
    },
  });
  vm.runInContext(source, gs);
});

const post = (body) => gs.doPost({ postData: { contents: JSON.stringify(body) } });
const row = (extra = {}) => ({ Name: "Asha", WhatsApp: "+91 98765 43210", ...extra });

test("the first submission creates the tab, its headers and one row", () => {
  assert.equal(post({ secret: "s3cret", form: "contact", row: row() }).ok, true);
  const [headers, first] = tabs.Contact.grid;
  assert.deepEqual(Array.from(headers), ["Received", "Status", "Name", "WhatsApp", "Next step", "Notes"]);
  assert.equal(first[1], "New");
  assert.equal(first[2], "Asha");
  assert.equal(mail.length, 1);
});

test("a wrong or missing secret writes nothing", () => {
  assert.equal(post({ secret: "guess", form: "contact", row: row() }).ok, false);
  delete properties.SECRET;
  assert.equal(post({ form: "contact", row: row() }).ok, false);
  assert.deepEqual(tabs, {});
});

test("formulas arrive as text", () => {
  post({ secret: "s3cret", form: "contact", row: row({ Message: '=IMPORTXML("http://x")' }) });
  const first = tabs.Contact.grid[1];
  assert.equal(first[4], '\'=IMPORTXML("http://x")');
  assert.equal(first[3], "'+91 98765 43210");
});

test("the same form twice is one row, a changed one is two", () => {
  post({ secret: "s3cret", form: "contact", row: row() });
  assert.equal(post({ secret: "s3cret", form: "contact", row: row() }).repeat, true);
  post({ secret: "s3cret", form: "contact", row: row({ Name: "Ravi" }) });
  assert.equal(tabs.Contact.grid.length, 3);
});

test("a new website field gets a column and moved columns still line up", () => {
  post({ secret: "s3cret", form: "ambassadors", row: row() });
  tabs.Ambassadors.grid[0] = ["Notes", "Name", "Received", "WhatsApp", "Status", "Next step"];
  post({ secret: "s3cret", form: "ambassadors", row: row({ City: "Nagpur" }) });
  const [headers, , latest] = tabs.Ambassadors.grid;
  assert.equal(headers.at(-1), "City");
  assert.equal(latest[1], "Asha");
  assert.equal(latest[4], "New");
  assert.equal(latest.at(-1), "Nagpur");
});

test("a failed notification does not lose or fail the row", () => {
  mailFails = true;
  assert.equal(post({ secret: "s3cret", form: "contact", row: row() }).ok, true);
  assert.equal(tabs.Contact.grid.length, 2);
});

test("an unknown form and broken JSON are refused", () => {
  assert.equal(post({ secret: "s3cret", form: "payroll", row: row() }).ok, false);
  assert.equal(gs.doPost({ postData: { contents: "{" } }).ok, false);
});
