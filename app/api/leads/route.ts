import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { google } from "googleapis";

type Lead = {
  id: string;
  studentName: string;
  parentName: string;
  mobile: string;
  grade: string;
  city: string;
  course: string;
  createdAt: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lead: Lead = {
      id: randomUUID(),
      studentName: String(body.studentName ?? "").trim(),
      parentName: String(body.parentName ?? "").trim(),
      mobile: String(body.mobile ?? "").trim(),
      grade: String(body.grade ?? "").trim(),
      city: String(body.city ?? "").trim(),
      course: String(body.course ?? "").trim(),
      createdAt: new Date().toISOString(),
    };

    if (!lead.studentName || !lead.parentName || !lead.mobile || !lead.grade || !lead.city || !lead.course) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const spreadsheetId =
      process.env.GOOGLE_SHEET_ID ?? process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = (
      process.env.GOOGLE_PRIVATE_KEY ??
      process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
    )?.replace(/\\n/g, "\n");

    if (!spreadsheetId || !clientEmail || !privateKey) {
      return NextResponse.json(
        { error: "Google Sheets integration is not configured" },
        { status: 503 },
      );
    }

    try {
      const auth = new google.auth.JWT({
        email: clientEmail,
        key: privateKey,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"],
      });
      const sheets = google.sheets({ version: "v4", auth });
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: "Sheet1!A:G",
        valueInputOption: "RAW",
        insertDataOption: "INSERT_ROWS",
        requestBody: {
          values: [[
            lead.createdAt,
            lead.studentName,
            lead.parentName,
            lead.mobile,
            lead.grade,
            lead.city,
            lead.course,
          ]],
        },
      });
    } catch (error) {
      console.error(
        "Google Sheets lead append failed:",
        error instanceof Error ? error.message : "Unknown error",
      );
      return NextResponse.json(
        { error: "Google Sheets delivery failed" },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true, id: lead.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save lead" }, { status: 500 });
  }
}
