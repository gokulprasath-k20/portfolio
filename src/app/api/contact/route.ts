import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 });
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();
    const botcheck = Boolean(body.botcheck);

    // Honeypot triggered — pretend success silently
    if (botcheck) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim() || gmailUser || "gokulprasath.k20@gmail.com";

    if (!gmailUser || !gmailAppPassword) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Mail server is not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD in .env.local (and Vercel Environment Variables).",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    await transporter.sendMail({
      from: `"Gokulprasath Portfolio" <${gmailUser}>`,
      to: receiverEmail,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: [
        `New portfolio message`,
        `---------------------`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        ``,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #121212; color: #f5f5f5; padding: 28px; border-radius: 12px; max-width: 600px;">
          <h2 style="margin: 0 0 16px; color: #fd6f00; font-size: 20px;">New Portfolio Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #a3a3a3; width: 90px;">Name</td><td style="padding: 6px 0; color: #f5f5f5;"><strong>${safeName}</strong></td></tr>
            <tr><td style="padding: 6px 0; color: #a3a3a3;">Email</td><td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #fd6f00;">${safeEmail}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #a3a3a3;">Subject</td><td style="padding: 6px 0; color: #f5f5f5;">${safeSubject}</td></tr>
          </table>
          <div style="background: #1b1b1b; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.65; color: #e5e5e5;">
            ${safeMessage}
          </div>
          <p style="margin: 18px 0 0; font-size: 12px; color: #7a7a7a;">Hit Reply in Gmail to respond directly to ${safeName}.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: "Message sent successfully." });
  } catch (err) {
    console.error("Contact API Error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email via Gmail SMTP. Please verify your Gmail App Password.",
      },
      { status: 500 }
    );
  }
}
