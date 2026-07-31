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
 * Escapes visitor-supplied text before it is placed in the HTML email.
 * Everything in the notification comes from a public form, so nothing may
 * reach the markup unescaped.
 */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const FONT_SANS =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const FONT_SERIF = "Georgia,'Times New Roman',serif";

/**
 * One label/value pair in the inquiry summary. Styles are inline because
 * several email clients discard <style> blocks.
 */
function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:0 0 14px;">
      <div style="font:600 11px/1 ${FONT_SANS};letter-spacing:.1em;text-transform:uppercase;color:#6B7B8C;">${esc(label)}</div>
      <div style="margin-top:5px;font:400 15px/1.5 ${FONT_SANS};color:#0B2540;">${value}</div>
    </td>
  </tr>`;
}

/** Builds the branded notification email. */
function buildHtml(f: {
  fullName: string;
  email: string;
  company: string;
  website: string;
  service: string;
  timeline: string;
  details: string;
}): string {
  const websiteCell = f.website
    ? `<a href="${esc(f.website)}" style="color:#1089C7;text-decoration:none;">${esc(f.website)}</a>`
    : `<span style="color:#93A1B0;">—</span>`;

  return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:#F1F4F7;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F1F4F7;padding:32px 16px;">
<tr><td align="center">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;background:#FFFFFF;border:1px solid #E1E7EE;border-radius:14px;overflow:hidden;">

    <tr><td style="background:#0B2540;padding:26px 32px;">
      <div style="font:600 11px/1 ${FONT_SANS};letter-spacing:.14em;text-transform:uppercase;color:#1089C7;">New inquiry</div>
      <div style="margin-top:9px;font:600 23px/1.25 ${FONT_SERIF};color:#FFFFFF;">${esc(site.legalName)}</div>
      <div style="margin-top:4px;font:400 13px/1.4 ${FONT_SANS};color:#8FA3B6;">${esc(site.domain)}</div>
    </td></tr>

    <tr><td style="height:4px;background:#5FA32E;font-size:0;line-height:0;">&nbsp;</td></tr>

    <tr><td style="padding:28px 32px 6px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${row("Name", esc(f.fullName))}
        ${row("Email", `<a href="mailto:${esc(f.email)}" style="color:#1089C7;text-decoration:none;">${esc(f.email)}</a>`)}
        ${row("Company", esc(f.company))}
        ${row("Website", websiteCell)}
        ${row("Service of interest", esc(f.service))}
        ${row("Timeline", f.timeline ? esc(f.timeline) : `<span style="color:#93A1B0;">—</span>`)}
      </table>
    </td></tr>

    <tr><td style="padding:0 32px;">
      <div style="height:1px;background:#E1E7EE;font-size:0;line-height:0;">&nbsp;</div>
    </td></tr>

    <tr><td style="padding:22px 32px 28px;">
      <div style="font:600 11px/1 ${FONT_SANS};letter-spacing:.1em;text-transform:uppercase;color:#6B7B8C;">Project details</div>
      <div style="margin-top:10px;padding:18px 20px;background:#F6F8FA;border-left:3px solid #DE9A26;border-radius:0 8px 8px 0;font:400 15px/1.65 ${FONT_SANS};color:#243B53;">${esc(f.details).replace(/\r?\n/g, "<br />")}</div>
    </td></tr>

    <tr><td style="padding:18px 32px 24px;background:#FAFBFC;border-top:1px solid #E1E7EE;">
      <div style="font:400 13px/1.55 ${FONT_SANS};color:#6B7B8C;">Replying to this email answers ${esc(f.fullName)} directly.</div>
    </td></tr>

  </table>
</td></tr>
</table>
</body>
</html>`;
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
        // Both bodies are sent: clients that block HTML still show the text.
        text: lines,
        html: buildHtml({
          fullName,
          email,
          company,
          website,
          service,
          timeline,
          details,
        }),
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
