// Paste the ID from your Google Sheet's URL: docs.google.com/spreadsheets/d/<ID>/edit
// Do not commit the real ID to a public repository.
const SPREADSHEET_ID = 'PASTE_SPREADSHEET_ID_HERE';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attending', 'Guest Count', 'Message'],
    row: (p) => [new Date(), clean(p.name), clean(p.status), Number(p.guestCount) || 0, clean(p.message)],
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish'],
    row: (p) => [new Date(), clean(p.name), clean(p.wish)],
  },
};

// Run this once from the editor: it asks for permission and creates both sheets.
function setup() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach((key) => getOrCreateSheet(spreadsheet, SHEETS[key]));
}

// Receives the RSVP and wishes forms from the website.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const params = (e && e.parameter) || {};
    const config = SHEETS[String(params.sheet || '').toLowerCase()];
    if (!config) throw new Error('Invalid sheet. Use rsvp or wishes.');

    const payload = JSON.parse(params.payload || '{}');
    if (!clean(payload.name)) throw new Error('Name is required.');

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    getOrCreateSheet(spreadsheet, config).appendRow(config.row(payload));
    SpreadsheetApp.flush();
    return json({ ok: true });
  } catch (error) {
    return json({ ok: false, error: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to check that it is live.
function doGet() {
  return json({ ok: true, service: 'wedding-forms' });
}

// Creates the sheet and its header row when they do not exist yet.
function getOrCreateSheet(spreadsheet, config) {
  const sheet = spreadsheet.getSheetByName(config.name) || spreadsheet.insertSheet(config.name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    sheet
      .getRange(1, 1, 1, config.headers.length)
      .setFontWeight('bold')
      .setBackground('#1b3f66')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, config.headers.length, 170);
  }
  return sheet;
}

// Trims guest text and stops it from being run as a spreadsheet formula.
function clean(value) {
  const text = String(value === null || value === undefined ? '' : value).trim().slice(0, 1000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
