import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/jsonld";

const title = "Terms of Service";
const description =
  "The terms that apply to services provided by TerraWell LLC, including how scope, deliverables, and engagements are agreed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={webPageLd({ path: "/terms-of-service", title, description })}
      />
      <LegalLayout
        title="Terms of Service"
        updated="January 2026"
        intro={`These terms describe how ${site.legalName} provides its services and how engagements are structured. They apply to services agreed with ${site.brandName}. Specific projects are governed by the written scope or proposal agreed for that project, which takes precedence where it is more detailed.`}
      >
        <LegalSection heading="How services are provided">
          <p>
            {site.brandName} provides services on a project basis or as a
            recurring monthly arrangement. The nature of the work, whether a
            defined project or ongoing support, is agreed before it begins.
          </p>
        </LegalSection>

        <LegalSection heading="Scope is agreed before work begins">
          <p>
            A written scope or proposal is prepared and agreed before work
            starts. It describes what will be done, what will be delivered, and
            the basis on which the engagement proceeds. Work outside that scope
            is treated as a new or amended engagement.
          </p>
        </LegalSection>

        <LegalSection heading="Deliverables and timelines">
          <p>
            Deliverables and timelines depend on the agreed scope and on
            receiving the information, access, and responses needed to carry out
            the work. Where a timeline is affected by delays outside{" "}
            {site.brandName}&apos;s control, it is adjusted reasonably.
          </p>
        </LegalSection>

        <LegalSection heading="Intellectual property">
          <p>
            Ownership and use of the materials produced in an engagement are
            established in the project agreement. Unless agreed otherwise, each
            party retains the rights it held before the engagement, and rights
            in new deliverables are addressed in that agreement.
          </p>
        </LegalSection>

        <LegalSection heading="Client-provided information">
          <p>
            You are responsible for ensuring that the information, content, and
            access you provide is lawful, accurate, and yours to share.{" "}
            {site.brandName} relies on that information to perform the work and
            is not responsible for issues arising from information that is
            inaccurate or provided without the necessary rights.
          </p>
        </LegalSection>

        <LegalSection heading="Cancellation and payment terms">
          <p>
            Cancellation terms, payment terms, and any applicable fees are
            established before an engagement begins, as part of the agreed scope
            or proposal. Payment is arranged only after scope, deliverables,
            timeline, and pricing are confirmed.
          </p>
        </LegalSection>

        <LegalSection heading="The website does not create a client relationship">
          <p>
            Using this website, reading its content, or submitting an inquiry
            does not by itself create a client relationship or any obligation to
            provide services. A relationship is formed only when a scope or
            proposal is agreed by both parties.
          </p>
        </LegalSection>

        <LegalSection heading="Related policies">
          <p>
            These terms should be read together with the{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              Privacy Policy
            </Link>{" "}
            and the{" "}
            <Link
              href="/disclaimer"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              Professional Services Disclaimer
            </Link>
            . Questions can be sent to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              {site.email}
            </a>
            .
          </p>
        </LegalSection>
      </LegalLayout>
    </>
  );
}
