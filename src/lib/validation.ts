import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email must be 150 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject of at least 3 characters.")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(2500, "Message must be 2500 characters or fewer."),
  // Honeypot field — must stay empty for real submissions
  website: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function buildMailtoHref(
  recipientEmail: string,
  values?: Partial<Pick<ContactFormValues, "fullName" | "email" | "subject" | "message">>
): string {
  const safeEmail = recipientEmail.trim();
  const subject = encodeURIComponent(values?.subject || "Portfolio Inquiry");
  const bodyLines = [
    values?.message || "",
    "",
    values?.fullName ? `— ${values.fullName}` : "",
    values?.email ? `Reply to: ${values.email}` : "",
  ].filter(Boolean);
  const body = encodeURIComponent(bodyLines.join("\n"));
  return `mailto:${safeEmail}?subject=${subject}&body=${body}`;
}

/**
 * Opens Gmail's web compose screen directly with recipient, optional subject, and body pre-filled.
 * Avoids broken/unconfigured desktop mail-app popups on Windows/Linux browsers.
 */
export function buildGmailComposeHref(
  recipientEmail: string,
  values?: Partial<Pick<ContactFormValues, "fullName" | "email" | "subject" | "message">>
): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: recipientEmail.trim(),
    su: values?.subject || "Portfolio Inquiry — Skanda M Rao",
  });

  const bodyLines = [
    values?.message || "",
    values?.message ? "" : "",
    values?.fullName ? `— ${values.fullName}` : "",
    values?.email ? `Reply to: ${values.email}` : "",
  ].filter((line, i, arr) => line !== "" || (i > 0 && arr[i - 1] !== ""));

  if (bodyLines.length > 0) {
    params.set("body", bodyLines.join("\n"));
  }

  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const RESUME_REQUEST_EMAIL = {
  subject: "Resume Request — Skanda M Rao",
  message: [
    "Hi Skanda,",
    "",
    "Hope you're doing well!",
    "",
    "I came across your portfolio and enjoyed exploring your projects and work in AI/ML, data analytics, and software development. Could you please share a copy of your latest resume when you get a moment?",
    "",
    "A quick note about why I'm reaching out:",
    "- Name: ",
    "- Organization / Team: ",
    "- Purpose (Internship / Full-time role / Collaboration / Speaking): ",
    "",
    "Looking forward to hearing from you and connecting!",
    "",
    "Warm regards,",
    "[Your Name]",
  ].join("\n"),
};

export function isPlaceholderValue(value: string): boolean {
  const v = value.trim();
  return (
    !v ||
    v.includes("YOUR_") ||
    v.includes("example.com") ||
    v.includes("placeholder")
  );
}
