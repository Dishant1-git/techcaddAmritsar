import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";

/** No real enquiry comes close to this; anything bigger is junk or abuse. */
const MAX_BODY_BYTES = 16 * 1024;

/** A trimmed string cut to the column's size in sql/schema.sql, or null. */
function field(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

export async function POST(request: NextRequest) {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  const raw = await request.text().catch(() => "");
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  let body: unknown = null;
  try {
    body = JSON.parse(raw);
  } catch {
    // Falls through to the 400 below.
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { source, name, phone, mobile, email, course, subject, message, pageUrl } =
    body as Record<string, unknown>;

  const formSource = field(source, 50);
  if (!formSource) {
    return NextResponse.json({ error: "Missing form source." }, { status: 400 });
  }

  try {
    const pool = getPool();
    await pool.execute(
      `INSERT INTO form_submissions (source, name, phone, email, course, subject, message, page_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        formSource,
        field(name, 150),
        field(phone, 20) ?? field(mobile, 20),
        field(email, 190),
        field(course, 190),
        field(subject, 190),
        field(message, 5000),
        field(pageUrl, 255),
      ],
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Enquiry insert failed:", error);
    return NextResponse.json(
      { error: "Could not save your enquiry. Please try again." },
      { status: 500 },
    );
  }
}
