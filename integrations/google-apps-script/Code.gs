// Portfolio contact form backend: stores every message as a row in a Google Sheet and emails it to you.
//
// Setup (about 5 minutes, free). Use a browser window signed in ONLY to the account that owns the sheet
// (an incognito / private window is easiest): with several Google accounts signed in, Apps Script often fails to open.
//   1. Go to https://script.google.com and click "New project".
//   2. Replace the editor contents with this file and click Save (the disk icon). Name it e.g. "Portfolio contact".
//   3. In the toolbar's function menu pick "setup" and click Run. Authorise when asked: Google warns because the
//      script is yours and unverified, so choose Advanced > Go to Portfolio contact (unsafe) > Allow.
//      This adds the header row to the sheet; the log should say "Sheet ready".
//   4. Deploy > New deployment > gear icon > Web app.
//        Execute as: Me        Who has access: Anyone
//      Click Deploy and copy the Web app URL (ends in /exec).
//   5. Open that URL in a browser: it should say "Contact form is running".
//   6. Paste the URL into contact.formUrl in src/content.ts, then build and deploy the site.
// After editing this script later: Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.
// The URL stays the same.

var CONFIG = {
  // The Google Sheet that stores the messages: the long id in its URL, docs.google.com/spreadsheets/d/<id>/edit
  sheetId: "1FJ_u-dxnBQ7sBqwTWXi6Q4J4_Lc1YOdFAnduOvs18tU",
  sheetName: "Contact requests",
  notifyEmail: "tulasiramtarunrongali@gmail.com",
  maxPerEmailPerHour: 3,
  maxTotalPerHour: 30,
};
var FIELDS = ["firstName", "lastName", "email", "phone", "reason", "message"];
var LABELS = { firstName: "First name", lastName: "Last name", email: "Email", phone: "Phone", reason: "Reason", message: "Message" };
var MAX_LEN = { firstName: 60, lastName: 60, email: 120, phone: 30, reason: 120, message: 2000 };

/** Run once from the editor: authorises the script and adds the header row. */
function setup() {
  getSheet();
  Logger.log("Sheet ready");
}

/** The storage sheet, created with a header row on first use. */
function getSheet() {
  var book = CONFIG.sheetId ? SpreadsheetApp.openById(CONFIG.sheetId) : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(CONFIG.sheetName) || book.insertSheet(CONFIG.sheetName);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Received"].concat(FIELDS.map(function (k) { return LABELS[k]; }), ["Status"]));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, FIELDS.length + 2).setFontWeight("bold");
  }
  return sheet;
}

/** Health check: open the /exec URL in a browser to confirm the deployment works. */
function doGet() {
  return reply("Contact form is running");
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return reply("ok"); // honeypot: pretend success to bots

  var v = {};
  FIELDS.forEach(function (k) { v[k] = String(p[k] || "").slice(0, MAX_LEN[k]).trim(); });
  if (!v.firstName || !v.lastName || !v.reason || !v.message ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email) || !/^[0-9+()\- ]{6,}$/.test(v.phone)) {
    return reply("invalid");
  }

  // Rate limits, per sender and overall, so the form cannot be used to flood your inbox.
  var cache = CacheService.getScriptCache(), hour = Math.floor(Date.now() / 3600000);
  var keys = ["e:" + v.email.toLowerCase() + ":" + hour, "t:" + hour];
  var limits = [CONFIG.maxPerEmailPerHour, CONFIG.maxTotalPerHour];
  for (var i = 0; i < keys.length; i++) {
    if (Number(cache.get(keys[i]) || 0) >= limits[i]) return reply("limited");
  }
  keys.forEach(function (k) { cache.put(k, String(Number(cache.get(k) || 0) + 1), 3700); });

  // Store first, so a message is never lost even if the email fails.
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet().appendRow([new Date()].concat(FIELDS.map(function (k) { return neutralise(v[k]); }), ["New"]));
  } finally {
    lock.releaseLock();
  }

  var name = v.firstName + " " + v.lastName;
  MailApp.sendEmail({
    to: CONFIG.notifyEmail || Session.getEffectiveUser().getEmail(),
    replyTo: v.email,
    name: "Portfolio contact form",
    subject: "Portfolio enquiry from " + name + ": " + v.reason,
    body: FIELDS.map(function (k) { return LABELS[k] + ": " + v[k]; }).join("\n") + "\n\nReply to this email to answer " + name + ".",
    htmlBody:
      "<table style=\"font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse\">" +
      FIELDS.map(function (k) {
        return "<tr><td style=\"padding:6px 14px 6px 0;color:#666;vertical-align:top\">" + LABELS[k] +
          "</td><td style=\"padding:6px 0;white-space:pre-wrap\">" + esc(v[k]) + "</td></tr>";
      }).join("") +
      "</table><p style=\"font-family:Arial,sans-serif;font-size:13px;color:#666\">Reply to this email to answer " + esc(name) + ".</p>",
  });
  return reply("ok");
}

// Stop spreadsheet formula injection: text starting with = + - @ is stored as plain text.
function neutralise(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function reply(s) { return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.TEXT); }
