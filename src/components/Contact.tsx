"use client";

import { motion } from "framer-motion";
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { portfolioConfig } from "@/data/portfolio";
import {
  buildGmailComposeHref,
  buildMailtoHref,
  contactFormSchema,
  isPlaceholderValue,
  type ContactFormValues,
} from "@/lib/validation";
import { SectionHeading } from "./SectionHeading";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "fallback"; message: string }
  | { status: "error"; message: string };

const initialValues: ContactFormValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function Contact() {
  const { contact, socials, location } = portfolioConfig;
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailPlaceholder = isPlaceholderValue(socials.email);
  const githubPlaceholder = isPlaceholderValue(socials.github);
  const linkedinPlaceholder = isPlaceholderValue(socials.linkedin);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof ContactFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setSubmitState({
        status: "error",
        message: "Please review the highlighted fields and try again.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setSubmitState({
          status: "success",
          message:
            data.message ||
            "Thank you for reaching out. Your message has been sent successfully.",
        });
        setValues(initialValues);
        return;
      }

      if (response.status === 503 && data.configured === false) {
        setSubmitState({
          status: "fallback",
          message:
            data.error ||
            "The email service is not configured on this deployment yet. You can send your message directly using your email client below.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message: data.error || "Unable to send message right now. Please try again later.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error occurred. Please check your connection or use email directly.",
      });
    }
  };

  const targetEmail = emailPlaceholder ? "recipient@example.com" : socials.email;
  const gmailComposeHref = buildGmailComposeHref(targetEmail, values);
  const mailtoHref = buildMailtoHref(targetEmail, values);

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="09 / Contact"
              title={contact.headline}
              description={contact.description}
            />

            <dl className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)] text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                  Email
                </dt>
                <dd className="flex min-w-0 items-center gap-2">
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate font-medium text-[var(--text)] hover:text-[var(--accent-2)]"
                  >
                    {socials.email}
                  </a>
                  {!emailPlaceholder ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title={copiedEmail ? "Copied!" : "Copy email address"}
                      className="text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                    >
                      {copiedEmail ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  ) : null}
                </dd>
              </div>

              {socials.phone ? (
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                    Phone
                  </dt>
                  <dd>
                    <a
                      href={`tel:${socials.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-[var(--text)] hover:text-[var(--accent-2)]"
                    >
                      {socials.phone}
                    </a>
                  </dd>
                </div>
              ) : null}

              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                  Location
                </dt>
                <dd className="text-[var(--text)]">{location}</dd>
              </div>

              {!githubPlaceholder ? (
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                    GitHub
                  </dt>
                  <dd>
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text)] hover:text-[var(--accent-2)]"
                    >
                      github.com/Skandamrao
                    </a>
                  </dd>
                </div>
              ) : null}

              {!linkedinPlaceholder ? (
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="font-mono text-[11px] text-[var(--muted)] uppercase">
                    LinkedIn
                  </dt>
                  <dd>
                    <a
                      href={socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text)] hover:text-[var(--accent-2)]"
                    >
                      in/skandamrao
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          {/* Right Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35 }}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 lg:col-span-7"
          >
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  required
                  maxLength={100}
                  value={values.fullName}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={fieldErrors.fullName ? "err-fullName" : undefined}
                  className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--border-strong)] focus:outline-none"
                />
                {fieldErrors.fullName ? (
                  <p id="err-fullName" className="mt-1 text-xs text-rose-500">
                    {fieldErrors.fullName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={150}
                  value={values.email}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "err-email" : undefined}
                  className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--border-strong)] focus:outline-none"
                />
                {fieldErrors.email ? (
                  <p id="err-email" className="mt-1 text-xs text-rose-500">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={150}
                value={values.subject}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, subject: e.target.value }))
                }
                placeholder="Collaboration, internship, or inquiry"
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? "err-subject" : undefined}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--border-strong)] focus:outline-none"
              />
              {fieldErrors.subject ? (
                <p id="err-subject" className="mt-1 text-xs text-rose-500">
                  {fieldErrors.subject}
                </p>
              ) : null}
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                maxLength={2500}
                value={values.message}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Write a brief message..."
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "err-message" : undefined}
                className="w-full resize-y rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--border-strong)] focus:outline-none"
              />
              {fieldErrors.message ? (
                <p id="err-message" className="mt-1 text-xs text-rose-500">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>

            {submitState.status === "success" ? (
              <div
                role="status"
                className="mt-4 flex items-start gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-500"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{submitState.message}</p>
              </div>
            ) : null}

            {submitState.status === "error" ? (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-md border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-500"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{submitState.message}</p>
              </div>
            ) : null}

            {submitState.status === "fallback" ? (
              <div
                role="status"
                className="mt-4 space-y-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] p-3.5 text-xs text-[var(--text)]"
              >
                <p>{submitState.message}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cta-bg)] px-3 py-1.5 text-xs font-medium text-[var(--cta-text)]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Compose in Gmail
                  </a>
                  <a
                    href={mailtoHref}
                    className="text-xs text-[var(--muted)] underline-offset-4 hover:text-[var(--text)] hover:underline"
                  >
                    or default mail app
                  </a>
                </div>
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={submitState.status === "submitting"}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85 disabled:opacity-60"
              >
                {submitState.status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>

              {!emailPlaceholder ? (
                <a
                  href={gmailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[var(--muted)] underline-offset-4 hover:text-[var(--text)] hover:underline"
                >
                  Or compose in Gmail
                </a>
              ) : null}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
