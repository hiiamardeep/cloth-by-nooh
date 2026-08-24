/*
NOOH CLOTHING — Google Sheets CMS API

1. Open your NOOH Google Sheet.
2. Extensions -> Apps Script.
3. Delete the default code and paste this file.
4. Deploy -> New deployment -> Web app.
5. Execute as: Me
6. Who has access: Anyone
7. Copy the Web App URL into js/config.js.

PUBLIC SHEETS:
- Business
- Collection
- Services
- Offers
- Hero

PRIVATE:
- Orders is NEVER returned by doGet().
- Appointment submissions are appended to Orders by doPost().
*/

const SHEET_ID = "PASTE_YOUR_GOOGLE_SHEET_ID_HERE";

const PUBLIC_SHEETS = [
  "Business",
  "Collection",
  "Services",
  "Offers",
  "Hero"
];

function doGet() {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);

    const result = {
      ok: true,
      business: {},
      collection: [],
      services: [],
      offers: [],
      hero: {}
    };

    result.business = readKeyValueSheet_(ss, "Business");

    result.collection = readRows_(ss, "Collection")
      .filter(row => isActive_(row.active));

    result.services = readRows_(ss, "Services")
      .filter(row => isActive_(row.active));

    result.offers = readRows_(ss, "Offers")
      .filter(row => isActive_(row.active));

    const heroes = readRows_(ss, "Hero")
      .filter(row => isActive_(row.active));

    result.hero = heroes[0] || {};

    return json_(result);

  } catch (error) {

    // Detailed error stays in Apps Script logs
    console.error("CMS GET error:", error);

    // Only a generic message is sent to the public
    return json_({
      ok: false,
      error: "Unable to load website data."
    });
  }
}

function doPost(e) {
  try {
    const params = e && e.parameter ? e.parameter : {};

    if (params.type !== "appointment") {
      return json_({
        ok: false,
        error: "Invalid submission."
      });
    }

    // Maximum allowed lengths
    const limits = {
      name: 100,
      phone: 30,
      service: 100,
      date: 30,
      time: 30,
      notes: 1000
    };

    // Validate input lengths
    for (const [field, maxLength] of Object.entries(limits)) {
      const value = String(params[field] || "").trim();

      if (value.length > maxLength) {
        return json_({
          ok: false,
          error: "Please check your appointment details."
        });
      }
    }

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName("Orders");

    if (!sheet) {
      throw new Error("Orders sheet not found.");
    }

    sheet.appendRow([
      new Date(),
      "appointment",
      String(params.name || "").trim(),
      String(params.phone || "").trim(),
      String(params.service || "").trim(),
      String(params.date || "").trim(),
      String(params.time || "").trim(),
      String(params.notes || "").trim()
    ]);

    return json_({
      ok: true
    });

  } catch (error) {

    // Detailed error remains private
    console.error("Appointment POST error:", error);

    // Generic public response
    return json_({
      ok: false,
      error: "Unable to process your appointment request."
    });
  }
}


function readRows_(ss, sheetName) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];

  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) return [];

  const headers = values[0].map(h => String(h).trim());

  return values
    .slice(1)
    .filter(row => row.some(cell => String(cell).trim() !== ""))
    .map(row => {
      const obj = {};
      headers.forEach((header, index) => {
        obj[header] = row[index] ?? "";
      });
      return obj;
    });
}

function readKeyValueSheet_(ss, sheetName) {
  const rows = readRows_(ss, sheetName);
  const result = {};

  rows.forEach(row => {
    if (row.key) {
      result[row.key] = row.value || "";
    }
  });

  return result;
}

function isActive_(value) {
  if (typeof value === "boolean") return value;
  return String(value).trim().toLowerCase() === "true";
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
