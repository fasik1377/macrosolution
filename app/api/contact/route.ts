import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// nodemailer needs Node.js APIs (net/tls), so this route must not run on the Edge runtime.
export const runtime = "nodejs";

const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "info@macrosolution.mu";

type ContactPayload = {
  name: string;
  company: string;
  email: string;
  solution: string;
  message: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

async function sendWithSmtp(data: ContactPayload, subject: string) {
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company || "-"],
    ["Email", data.email],
    ["Solution", data.solution || "General Inquiry"],
    ["Message", data.message],
  ];

  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;
  const rowsText = rows.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const rowsHtml = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="border:1px solid #ddd;font-weight:bold;vertical-align:top">${label}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
  )
  .join("\n")}
</table>`;

  await transporter.sendMail({
    // Most SMTP providers reject mail whose From does not match the authenticated account,
    // so the visitor's address goes in Reply-To instead.
    from: `"Macro Solution Website" <${fromAddress}>`,
    to: CONTACT_TO_EMAIL,
    replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
    subject,
    text: rowsText,
    html: rowsHtml,
  });

  // Confirmation to the visitor. The inquiry has already reached the company at this point,
  // so a failure here is logged but does not fail the submission.
  try {
    await transporter.sendMail({
      from: `"Macro Solution" <${fromAddress}>`,
      to: data.email,
      replyTo: CONTACT_TO_EMAIL,
      subject: "Your message has been sent - Macro Solution",
      text: `Hello ${data.name},\n\nYour mail is sent and the company will contact you back soon!\n\nHere is a copy of your message:\n\n${rowsText}\n\nBest regards,\nMacro Solution\n${CONTACT_TO_EMAIL}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">
<p>Hello ${escapeHtml(data.name)},</p>
<p><strong>Your mail is sent and the company will contact you back soon!</strong></p>
<p>Here is a copy of your message:</p>
${rowsHtml}
<p>Best regards,<br>Macro Solution<br><a href="mailto:${CONTACT_TO_EMAIL}">${CONTACT_TO_EMAIL}</a></p>
</div>`,
    });
  } catch (error) {
    console.error("Contact form confirmation email failed:", error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data: ContactPayload = {
      name: String(body.name || "").trim(),
      company: String(body.company || "").trim(),
      email: String(body.email || "").trim(),
      solution: String(body.solution || "").trim(),
      message: String(body.message || "").trim(),
    };

    if (!data.name || !data.email || !data.message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    if (!isValidEmail(data.email)) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
    }

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      throw new Error("SMTP is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS (see .env.example)");
    }

    const subject = `New Contact Form Submission: ${data.solution || "General Inquiry"}`;
    await sendWithSmtp(data, subject);

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Contact form error:", error, error instanceof Error ? error.cause : "");
    return NextResponse.json(
      { error: "Sorry, our form could not send your message automatically. Your details are kept below." },
      { status: 500 }
    );
  }
}
