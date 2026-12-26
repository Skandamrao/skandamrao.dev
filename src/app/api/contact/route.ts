import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema, escapeHtml } from "@/lib/validation";

// Simple per-instance rate limit (suitable as basic spam protection on top of honeypot)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = requestLog.get(ip);

  if (!entry || now > entry.resetAt) {
    requestLog.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { ok: false, error: "Too many messages sent recently. Please try again shortly." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid form data.";
      return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
    }

    const { fullName, email, subject, message, website } = parsed.data;

    // Silent drop if honeypot is triggered
    if (website && website.length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you for reaching out.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

    if (!apiKey || !toEmail) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "The contact email service is not yet configured on this server. Please use the email option below to send your message directly.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `New message from ${fullName} (${email})\n\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #151A2B;">
          <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend email delivery error:", error);
      return NextResponse.json(
        { ok: false, error: "Could not send email right now. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out! Your message has been sent.",
    });
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "An unexpected server error occurred." },
      { status: 500 }
    );
  }
}
