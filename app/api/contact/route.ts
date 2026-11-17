import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// nodemailer needs Node.js APIs (net/tls), so this route must not run on the Edge runtime.
export const runtime = "nodejs";

// Contact form emails are sent with the Mailtrap Email API (Transactional Stream) when
// MAILTRAP_API_TOKEN is set; the From address must be on a domain verified in Mailtrap.
// Otherwise they are sent over SMTP (e.g. Gmail with an App Password) using nodemailer.
const MAILTRAP_SEND_URL = "https://send.api.mailtrap.io/api/send";
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "info@macrosolution.mu";
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "info@macrosolution.mu";

type ContactPayload = {
  name: string;
  company: string;
  email: string;
  solution: string;
  message: string;
};

type MailtrapEmail = {
  from: { email: string; name: string };
  to: { email: string; name?: string }[];
  reply_to?: { email: string; name?: string };
  subject: string;
  text: string;
  html: string;
  category: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

async function sendWithMailtrap(email: MailtrapEmail) {
  const response = await fetch(MAILTRAP_SEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MAILTRAP_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(email),
  });

  if (!response.ok) {
    throw new Error(`Mailtrap error (HTTP ${response.status}): ${await response.text()}`);
  }
}

async function sendWithSmtp(email: MailtrapEmail) {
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

  const formatAddress = ({ email: address, name }: { email: string; name?: string }) =>
    name ? `"${name.replace(/"/g, "")}" <${address}>` : address;

  await transporter.sendMail({
    // SMTP providers like Gmail only send as the authenticated account, so From uses SMTP_USER.
    from: formatAddress({ email: process.env.SMTP_FROM || process.env.SMTP_USER || "", name: email.from.name }),
    to: email.to.map(formatAddress),
    replyTo: email.reply_to ? formatAddress(email.reply_to) : undefined,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });
}

const sendEmail = (email: MailtrapEmail) =>
  process.env.MAILTRAP_API_TOKEN ? sendWithMailtrap(email) : sendWithSmtp(email);

async function sendContactEmails(data: ContactPayload) {
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company || "-"],
    ["Email", data.email],
    ["Solution", data.solution || "General Inquiry"],
    ["Message", data.message],
  ];

  const rowsText = rows.map(([label, value]) => `${label}: ${value}`).join("\n\n");
  const rowsHtml = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="border:1px solid #ddd;font-weight:bold;vertical-align:top">${label}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
  )
  .join("\n")}
</table>`;

  // Inquiry to the company. Reply-To is the visitor so replying answers them directly.
  await sendEmail({
    from: { email: CONTACT_FROM_EMAIL, name: "Macro Solution Website" },
    to: [{ email: CONTACT_TO_EMAIL }],
    reply_to: { email: data.email, name: data.name },
    subject: `New Contact Form Submission: ${data.solution || "General Inquiry"}`,
    text: rowsText,
    html: rowsHtml,
    category: "Contact Form",
  });

  // Confirmation to the visitor. The inquiry has already reached the company at this point,
  // so a failure here is logged but does not fail the submission.
  try {
    await sendEmail({
      from: { email: CONTACT_FROM_EMAIL, name: "Macro Solution" },
      to: [{ email: data.email, name: data.name }],
      reply_to: { email: CONTACT_TO_EMAIL, name: "Macro Solution" },
      subject: "Your message has been sent - Macro Solution",
      text: `Hello ${data.name},\n\nYour mail is sent and the company will contact you back soon!\n\nHere is a copy of your message:\n\n${rowsText}\n\nBest regards,\nMacro Solution\n${CONTACT_TO_EMAIL}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">
<p>Hello ${escapeHtml(data.name)},</p>
<p><strong>Your mail is sent and the company will contact you back soon!</strong></p>
<p>Here is a copy of your message:</p>
${rowsHtml}
<p>Best regards,<br>Macro Solution<br><a href="mailto:${CONTACT_TO_EMAIL}">${CONTACT_TO_EMAIL}</a></p>
</div>`,
      category: "Contact Form Confirmation",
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

    const smtpConfigured = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;
    if (!process.env.MAILTRAP_API_TOKEN && !smtpConfigured) {
      throw new Error("Email is not configured: set MAILTRAP_API_TOKEN or SMTP_HOST/SMTP_USER/SMTP_PASS (see .env.example)");
    }

    await sendContactEmails(data);

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Sorry, our form could not send your message automatically. Your details are kept below." },
      { status: 500 }
    );
  }
}
