"use client";

import { useActionState } from "react";
import {
  submitInquiry,
  type ContactFormState,
} from "@/app/contact/actions";

const initialState: ContactFormState = { status: "idle" };

const SERVICE_OPTIONS = [
  "B2B SEO Consulting",
  "Generative Engine Optimization",
  "AI Search Visibility Audit",
  "Website & Content Optimization",
  "Business Research & Documentation",
  "Digital Operations Support",
  "General Business Inquiry",
];

const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "Flexible / exploring options",
];

/** Maps ?service=slug from service pages to a dropdown option. */
const SLUG_TO_SERVICE: Record<string, string> = {
  "b2b-seo-consulting": "B2B SEO Consulting",
  "generative-engine-optimization": "Generative Engine Optimization",
  "ai-search-visibility-audits": "AI Search Visibility Audit",
  "website-content-optimization": "Website & Content Optimization",
  "business-research-documentation": "Business Research & Documentation",
  "digital-operations-support": "Digital Operations Support",
};

const inputClass =
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-slate/60 transition-colors focus:border-blue-600";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-[13px] font-medium text-[#B4231F]">
      {message}
    </p>
  );
}

export function ContactForm({
  preselectedService,
}: {
  preselectedService?: string;
}) {
  const [state, formAction, pending] = useActionState(
    submitInquiry,
    initialState,
  );

  const defaultService = preselectedService
    ? SLUG_TO_SERVICE[preselectedService] ?? ""
    : "";

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-green-500/40 bg-green-100/50 p-8"
      >
        <h2 className="text-[18px] font-bold text-navy-950">
          Inquiry received
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate">
          {state.message}
        </p>
      </div>
    );
  }

  const e = state.errors ?? {};

  return (
    <form action={formAction} noValidate className="space-y-6">
      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="rounded-xl border border-[#E5B4B2] bg-[#FBEFEE] px-5 py-4 text-[14px] leading-relaxed text-[#7C2320]"
        >
          {state.message}
        </div>
      )}

      {/* Honeypot — hidden from people, attractive to bots. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website_url">
          Leave this field empty
          <input
            type="text"
            id="company_website_url"
            name="company_website_url"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-[14px] font-semibold text-navy-950"
          >
            Full Name <span className="text-gold-700">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            autoComplete="name"
            aria-invalid={!!e.fullName}
            aria-describedby={e.fullName ? "err-fullName" : undefined}
            className={inputClass}
          />
          <FieldError id="err-fullName" message={e.fullName} />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[14px] font-semibold text-navy-950"
          >
            Business Email <span className="text-gold-700">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
            aria-invalid={!!e.email}
            aria-describedby={e.email ? "err-email" : undefined}
            className={inputClass}
          />
          <FieldError id="err-email" message={e.email} />
        </div>
        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-[14px] font-semibold text-navy-950"
          >
            Company Name <span className="text-gold-700">*</span>
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            autoComplete="organization"
            aria-invalid={!!e.company}
            aria-describedby={e.company ? "err-company" : undefined}
            className={inputClass}
          />
          <FieldError id="err-company" message={e.company} />
        </div>
        <div>
          <label
            htmlFor="website"
            className="mb-1.5 block text-[14px] font-semibold text-navy-950"
          >
            Website URL
          </label>
          <input
            type="url"
            id="website"
            name="website"
            placeholder="https://"
            autoComplete="url"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-[14px] font-semibold text-navy-950"
          >
            Service of Interest <span className="text-gold-700">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue={defaultService}
            aria-invalid={!!e.service}
            aria-describedby={e.service ? "err-service" : undefined}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <FieldError id="err-service" message={e.service} />
        </div>
        <div>
          <label
            htmlFor="timeline"
            className="mb-1.5 block text-[14px] font-semibold text-navy-950"
          >
            Project Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            defaultValue=""
            aria-invalid={!!e.timeline}
            aria-describedby={e.timeline ? "err-timeline" : undefined}
            className={inputClass}
          >
            <option value="">Select a timeline (optional)</option>
            {TIMELINE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <FieldError id="err-timeline" message={e.timeline} />
        </div>
      </div>

      <div>
        <label
          htmlFor="details"
          className="mb-1.5 block text-[14px] font-semibold text-navy-950"
        >
          Project Details <span className="text-gold-700">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={6}
          required
          placeholder="Describe your business, website, goals, and the type of support you are considering."
          aria-invalid={!!e.details}
          aria-describedby={e.details ? "err-details" : undefined}
          className={inputClass}
        />
        <FieldError id="err-details" message={e.details} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-[14px] leading-relaxed text-slate">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!e.consent}
            aria-describedby={e.consent ? "err-consent" : undefined}
            className="mt-1 h-4.5 w-4.5 shrink-0 accent-[#3D7A1D]"
          />
          <span>
            I consent to {`TerraWell LLC`} storing and using the information I
            submit to review and respond to this inquiry, as described in the{" "}
            <a
              href="/privacy-policy"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              Privacy Policy
            </a>
            . <span className="text-gold-700">*</span>
          </span>
        </label>
        <FieldError id="err-consent" message={e.consent} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-navy-950 px-8 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending…" : "Submit Inquiry"}
      </button>
    </form>
  );
}
