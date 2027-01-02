import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Bank-transfer transaction proof.
 *
 * Customer pays £49.99 by bank transfer, then sends the transaction
 * proof (screenshot/PDF) from the order modal. It is emailed as an
 * attachment to NOTIFY_EMAIL_TO — the same inbox order entries go to —
 * via Gmail SMTP env vars: GMAIL_USER, GMAIL_APP_PASSWORD,
 * NOTIFY_EMAIL_TO (set in Vercel, never commit secret values).
 */

export const runtime = "nodejs";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "application/pdf"];

function clean(value: FormDataEntryValue | null, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const reg = clean(form.get("reg"), 12).toUpperCase().replace(/[^A-Z0-9 ]/g, "");
  const model = clean(form.get("model"), 120);
  const year = clean(form.get("year"), 4);
  const email = clean(form.get("email"), 200);
  const agreed = form.get("agreed") === "true";
  const proof = form.get("proof");

  const yearNumber = Number(year);
  const currentYear = new Date().getFullYear();
  if (
    !reg || !model || !/^\d{4}$/.test(year) ||
    yearNumber < 1900 || yearNumber > currentYear + 1 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !agreed
  ) {
    return NextResponse.json(
      { error: "Please complete all fields and accept the non-refundable policy." },
      { status: 400 },
    );
  }
  if (!(proof instanceof File) || proof.size === 0) {
    return NextResponse.json(
      { error: "Please attach your transaction proof (screenshot or PDF)." },
      { status: 400 },
    );
  }
  if (proof.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: "Proof file is too large — please keep it under 5 MB." },
      { status: 400 },
    );
  }
  if (!ALLOWED_TYPES.includes(proof.type)) {
    return NextResponse.json(
      { error: "Proof must be a PNG, JPG, WebP image or a PDF." },
      { status: 400 },
    );
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const notifyEmailTo = process.env.NOTIFY_EMAIL_TO;
  if (!gmailUser || !gmailAppPassword || !notifyEmailTo) {
    console.error("Proof email not configured: missing GMAIL_USER / GMAIL_APP_PASSWORD / NOTIFY_EMAIL_TO");
    return NextResponse.json(
      { error: "Email notification is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const submittedAt = new Date().toLocaleString("en-GB", { timeZone: "Europe/London" });
  const lines = [
    "RegVerify bank-transfer payment proof (£49.99)",
    "",
    `Registration Number: ${reg}`,
    `Vehicle Model: ${model}`,
    `Model Year: ${year}`,
    `Customer Email: ${email}`,
    `Non-refundable policy accepted: Yes`,
    `Submitted: ${submittedAt} (UK time)`,
    "",
    "Transaction proof is attached. Please verify the bank transfer,",
    "then send the report to the customer email above.",
  ];

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailAppPassword },
    });
    await transporter.sendMail({
      from: `"RegVerify Orders" <${gmailUser}>`,
      to: notifyEmailTo,
      replyTo: email,
      subject: `RegVerify bank payment proof — ${reg} (${model}, ${year}) £49.99`,
      text: lines.join("\n"),
      attachments: [
        {
          filename: proof.name || "transaction-proof",
          content: Buffer.from(await proof.arrayBuffer()),
          contentType: proof.type,
        },
      ],
    });
  } catch (error) {
    console.error("Proof email failed:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We could not send your proof. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
