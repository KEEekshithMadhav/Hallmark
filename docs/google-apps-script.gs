/**
 * Google Apps Script Web App for Hallmark Altus Leads (Nexhouz)
 *
 * Setup:
 * 1. Open the "Halmark Atlas" Google Sheet -> Extensions -> Apps Script.
 * 2. Replace Code.gs contents with this file and Save.
 * 3. Deploy -> New deployment (or Manage deployments -> Edit -> New version):
 *    - Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into .env.local and Vercel Environment Variables as GOOGLE_SHEETS_WEBHOOK_URL.
 */

const SHEET_NAME = "Sheet1"; // Change only if your bottom tab has a different name

const HEADERS = [
  "Lead ID",
  "Enquiry Date",
  "Project Name",
  "Full Name",
  "Mobile Number",
  "Email Address",
  "Preferred Configuration",
  "Lead Source",
  "Enquiry Purpose",
  "Lead Status",
  "Assigned To",
  "Follow-up Date",
  "Last Updated",
  "Remarks",
];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getTargetSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
}

function doGet() {
  const sheet = getTargetSheet();
  return jsonResponse({
    success: true,
    message: "Hallmark Altus Enquiry API is running.",
    spreadsheet: SpreadsheetApp.getActiveSpreadsheet().getName(),
    sheet: sheet.getName(),
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ success: false, message: "Empty request body." });
    }

    const data = JSON.parse(e.postData.contents);
    const sheet = getTargetSheet();

    // Ensure headers exist in row 1 if sheet is empty
    const lastCol = Math.max(sheet.getLastColumn(), HEADERS.length);
    const firstRow = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    const hasAnyHeader = firstRow.some((cell) => String(cell).trim() !== "");
    if (!hasAnyHeader) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    }

    const formattedNow = Utilities.formatDate(
      new Date(),
      "Asia/Kolkata",
      "dd MMM yyyy, hh:mm a"
    );

    // Map payload cleanly to columns A..N matching your Halmark Atlas sheet
    const rowMap = {
      "lead id": data.leadId || "",
      "enquiry date": data.enquiryDate || formattedNow,
      "project name": data.project || "Hallmark Altus",
      "full name": data.fullName || "",
      "mobile number": data.mobile ? `'${String(data.mobile)}` : "",
      "email address": data.email || "",
      "preferred configuration": data.preferredConfiguration || "",
      "lead source": data.sourceSection || "website",
      "enquiry purpose": data.enquiryType || "",
      "lead status": data.leadStatus || "New",
      "assigned to": "",
      "follow-up date": "",
      "last updated": formattedNow,
      "remarks": data.marketingPartner ? `Partner: ${data.marketingPartner}` : "",
    };

    const currentHeaders = sheet
      .getRange(1, 1, 1, Math.max(sheet.getLastColumn(), HEADERS.length))
      .getValues()[0]
      .map((h) => String(h).trim().toLowerCase());

    const row = currentHeaders.map((header) =>
      Object.prototype.hasOwnProperty.call(rowMap, header) ? rowMap[header] : ""
    );

    sheet.appendRow(row);

    return jsonResponse({
      success: true,
      message: "Lead recorded in Google Sheet.",
      leadId: data.leadId || null,
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      message: err && err.message ? err.message : "Failed to process lead.",
    });
  }
}
