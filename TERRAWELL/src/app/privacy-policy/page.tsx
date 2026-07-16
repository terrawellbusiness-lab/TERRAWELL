import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/jsonld";

const title = "Privacy Policy";
const description =
  "How TerraWell LLC collects, uses, retains, and protects information submitted through its website and contact form.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={webPageLd({ path: "/privacy-policy", title, description })}
      />
      <LegalLayout
        title="Privacy Policy"
        updated="January 2026"
        intro={`This policy explains what information ${site.legalName} collects through this website, why it is collected, and how it is handled. It applies to the website at ${site.domain} and to inquiries submitted through it.`}
      >
        <LegalSection heading="Information submitted through the contact form">
          <p>
            When you complete the contact form, you may provide your name,
            business email address, company name, website address, the service
            you are interested in, an indicative timeline, and a description of
            your project. You choose what to include in the free-text fields, so
            please avoid submitting sensitive personal information that is not
            necessary for your inquiry.
          </p>
        </LegalSection>

        <LegalSection heading="Why this information is collected">
          <p>
            The information you submit is used to review your inquiry,
            understand what you are asking for, and respond to you. It may also
            be used to prepare a scope description or proposal if the
            conversation continues. It is not used for unrelated purposes.
          </p>
        </LegalSection>

        <LegalSection heading="How the information is used to communicate">
          <p>
            {site.brandName} uses the email address you provide to reply to your
            inquiry and to continue any discussion you begin. If a project moves
            forward, ongoing communication is handled through the email address
            or channels agreed with you.
          </p>
        </LegalSection>

        <LegalSection heading="Analytics and cookies">
          <p>
            This website is built to run with minimal client-side scripting. If
            privacy-respecting analytics or strictly necessary cookies are used,
            they are limited to understanding aggregate site usage and keeping
            the site functioning. The website does not sell personal information
            or use it for third-party advertising.
          </p>
        </LegalSection>

        <LegalSection heading="Data retention">
          <p>
            Inquiry information is kept only as long as needed to respond to
            your request and, where relevant, to maintain a record of an
            engagement or discussion. When it is no longer needed, it is
            deleted or anonymized. You may request deletion of your inquiry at
            any time.
          </p>
        </LegalSection>

        <LegalSection heading="Third-party service providers">
          <p>
            To operate the website and deliver messages, {site.brandName} relies
            on a small number of service providers, such as a hosting platform
            and an email delivery provider. These providers process information
            only to provide their service and are expected to maintain
            appropriate safeguards. No client list or partnership is implied by
            their use.
          </p>
        </LegalSection>

        <LegalSection heading="Your choices and privacy requests">
          <p>
            You may ask what information is held about you, request a
            correction, or request deletion. To make a request, email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              {site.email}
            </a>
            . Reasonable requests are honored in line with applicable
            requirements.
          </p>
        </LegalSection>

        <LegalSection heading="Changes to this policy">
          <p>
            This policy may be updated as the website or its providers change.
            The date at the top of the page indicates when it was last revised.
          </p>
          <p>
            Questions about this policy can be sent to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              {site.email}
            </a>
            . See also the{" "}
            <Link
              href="/terms-of-service"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/disclaimer"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              Professional Services Disclaimer
            </Link>
            .
          </p>
        </LegalSection>
      </LegalLayout>
    </>
  );
}
