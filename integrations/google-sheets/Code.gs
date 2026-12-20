/**
 * ALGOBIC\ forms to Google Sheets.
 *
 * Paste this whole file into Extensions > Apps Script inside the sheet that
 * should receive the rows. Full steps are in README.md next to this file.
 *
 * Script properties (Project Settings > Script Properties):
 *   SECRET        required. Must equal SHEETS_WEBHOOK_SECRET on the website.
 *   NOTIFY_EMAIL  optional. Gets an email the moment a row lands.
 */

var TABS = {
  contact: "Contact",
  ambassadors: "Ambassadors",
};

/** Written by this script, before the columns the website sends. */
var FIRST_COLUMNS = ["Received", "Status"];

/** Yours to fill in. Created once, never written to again. */
var LAST_COLUMNS = ["Next step", "Notes"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var body = JSON.parse(e.postData.contents);
    var properties = PropertiesService.getScriptProperties();

    var secret = properties.getProperty("SECRET");
    if (!secret || body.secret !== secret) return reply({ ok: false, error: "secret" });

    var tab = TABS[body.form];
    if (!tab || !body.row || typeof body.row !== "object") {
      return reply({ ok: false, error: "shape" });
    }

    /* Two people submitting in the same second must not land on one row. */
    lock.waitLock(8000);

    if (isRepeat(body)) return reply({ ok: true, repeat: true });

    var sheet = openTab(tab, Object.keys(body.row));
    var headers = readHeaders(sheet);
    var values = headers.map(function (header) {
      if (header === "Received") return new Date();
      if (header === "Status") return "New";
      return plain(body.row[header]);
    });

    sheet.getRange(sheet.getLastRow() + 1, 1, 1, values.length).setValues([values]);
    SpreadsheetApp.flush();
    remember(body);
    notify(properties.getProperty("NOTIFY_EMAIL"), tab, body.row);

    return reply({ ok: true });
  } catch (error) {
    console.error(error);
    return reply({ ok: false, error: "script" });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the web app URL in a browser shows this, which proves it is live. */
function doGet() {
  return reply({ ok: true, service: "algobic forms" });
}

function reply(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Text stays text.
 *
 * A cell that starts with = + - or @ is run as a formula, so a stranger could
 * type one into a form and have it execute in your sheet. The leading
 * apostrophe is how Sheets marks a value as plain text; it does not show.
 */
function plain(value) {
  var text = value === undefined || value === null ? "" : String(value);
  return /^[=+\-@\t\r\n]/.test(text) ? "'" + text : text;
}

function openTab(name, rowColumns) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(name) || book.insertSheet(name);

  if (sheet.getLastRow() === 0) {
    var headers = FIRST_COLUMNS.concat(rowColumns, LAST_COLUMNS);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);
    return sheet;
  }

  /* A field added to the website later gets its own column at the end. Existing
     columns are never moved, so you can reorder or add your own freely. */
  var existing = readHeaders(sheet);
  var missing = rowColumns.filter(function (column) {
    return existing.indexOf(column) === -1;
  });
  if (missing.length) {
    sheet
      .getRange(1, existing.length + 1, 1, missing.length)
      .setValues([missing])
      .setFontWeight("bold");
  }
  return sheet;
}

function readHeaders(sheet) {
  return sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getValues()[0]
    .map(function (header) {
      return String(header).trim();
    });
}

/* The same form sent twice within two minutes is one person tapping twice. */
function repeatKey(body) {
  var digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    JSON.stringify([body.form, body.row]),
    Utilities.Charset.UTF_8
  );
  return Utilities.base64Encode(digest);
}

function isRepeat(body) {
  return CacheService.getScriptCache().get(repeatKey(body)) !== null;
}

function remember(body) {
  CacheService.getScriptCache().put(repeatKey(body), "1", 120);
}

/* The row is already saved by now, so a mail failure must not report as one. */
function notify(address, tab, row) {
  if (!address) return;
  try {
    var lines = Object.keys(row)
      .filter(function (key) {
        return row[key];
      })
      .map(function (key) {
        return key + ": " + row[key];
      });
    MailApp.sendEmail(address, "New " + tab + " row: " + row.Name, lines.join("\n"));
  } catch (error) {
    console.error(error);
  }
}
