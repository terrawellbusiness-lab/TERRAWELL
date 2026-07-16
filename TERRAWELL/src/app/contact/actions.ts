"use server";

import { site } from "@/config/site";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** Field-level validation errors. */
  errors?: Partial<Record<FieldName, string>>;
};

type FieldName =
  | "fullName"
  | "email"
  | "company"
  | "website"
  | "service"
  | "timeline"
  | "details"
  | "consent";

const SERVICES = [
  "B2B SEO Consulting",
  "Generative Engine Optimization",
  "AI Search Visibility Audit",
  "Website & Content Optimization",
  "Business Research & Documentation",
  "Digital Operations Support",
  "General Business Inquiry",
];

const TIMELINES = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "Flexible / exploring options",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: FormDataEntryValue | null, max = 300): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

/**
 * Handles contact form submissions.
 * - Rejects submissions that fill the hidden honeypot field.
 * - Validates all fields server-side.
 * - Sends the inquiry via Resend when environment variables are configured.
 * - Never throws: if email delivery is not configured, the app still works
 *   and the visitor sees a clear message.
 *
 * The structure keeps a single entry point so rate limiting (e.g. by IP,
 * via middleware or an upstream provider) can be added without changes here.
 */
export async function submitInquiry(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: real visitors never see or fill this field.
  if (clean(formData.get("company_website_url"))) {
    // Pretend success so automated senders learn nothing.
    return {
      status: "success",
      message:
        "Thank you. Your inquiry has been received and will be reviewed before next steps are discussed.",
    };
  }

  const fullName = clean(formData.get("fullName"), 120);
  const email = clean(formData.get("email"), 200);
  const company = clean(formData.get("company"), 160);
  const website = clean(formData.get("website"), 300);
  const service = clean(formData.get("service"), 80);
  const timeline = clean(formData.get("timeline"), 80);
  const details = clean(formData.get("details"), 4000);
  const consent = formData.get("consent") === "on";

  const errors: ContactFormState["errors"] = {};
  if (!fullName) errors.fullName = "Enter your full name.";
  if (!email || !EMAIL_RE.test(email)) {
    errors.email = "Enter a valid business email address.";
  }
  if (!company) errors.company = "Enter your company name.";
  if (!service || !SERVICES.includes(service)) {
    errors.service = "Select the service you are interested in.";
  }
  if (timeline && !TIMELINES.includes(timeline)) {
    errors.timeline = "Select a timeline from the list.";
  }
  if (!details || details.length < 20) {
    errors.details =
      "Describe your project in a few sentences (at least 20 characters).";
  }
  if (!consent) {
    errors.consent = "Consent is required so your inquiry can be processed.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Some fields need attention before the inquiry can be sent.",
      errors,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    // Environment not configured — never crash; explain the state clearly.
    console.warn(
      "[contact] Email delivery is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL in the environment (see README.md).",
    );
    return {
      status: "error",
      message: `The inquiry form is not yet connected to email delivery. Please send your inquiry directly to ${site.email}.`,
    };
  }

  const lines = [
    `New inquiry from ${site.domain}`,
    "",
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Company: ${company}`,
    `Website: ${website || "—"}`,
    `Service of interest: ${service}`,
    `Timeline: ${timeline || "—"}`,
    "",
    "Project details:",
    details,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Inquiry — ${service} — ${company}`,
        text: lines,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error("[contact] Resend responded with an error:", body);
      return {
        status: "error",
        message: `The inquiry could not be sent right now. Please try again shortly or email ${site.email} directly.`,
      };
    }
  } catch (err) {
    console.error("[contact] Email delivery failed:", err);
    return {
      status: "error",
      message: `The inquiry could not be sent right now. Please try again shortly or email ${site.email} directly.`,
    };
  }

  return {
    status: "success",
    message:
      "Thank you. Your inquiry has been received and will be reviewed before next steps are discussed.",
  };
}
