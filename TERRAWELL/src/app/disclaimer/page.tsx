import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/jsonld";

const title = "Professional Services Disclaimer";
const description =
  "Important information about the nature and limits of the services provided by TerraWell LLC, including that search and AI visibility outcomes are not guaranteed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/disclaimer", title, description })} />
      <LegalLayout
        title="Professional Services Disclaimer"
        updated="January 2026"
        intro={`${site.legalName} provides digital visibility and business support services intended to improve clarity, structure, and organization. This disclaimer explains what those services can and cannot promise, so expectations are set honestly from the start.`}
      >
        <LegalSection heading="Search rankings are not guaranteed">
          <p>
            Search engine rankings are determined by the search engines
            themselves. {site.brandName} does not control search algorithms and
            cannot guarantee any particular ranking, position, or placement for
            any keyword or page.
          </p>
        </LegalSection>

        <LegalSection heading="Traffic, leads, and business results are not guaranteed">
          <p>
            Increases in website traffic are not guaranteed. Leads, revenue,
            sales, conversions, and other business results depend on many
            factors beyond the scope of these services, including your market,
            offering, pricing, competition, and how recommendations are
            implemented.
          </p>
        </LegalSection>

        <LegalSection heading="AI platform citations and appearances are not guaranteed">
          <p>
            Appearance in, or citation by, AI-assisted search and answer systems
            cannot be guaranteed. These systems and search engines operate
            independently and decide for themselves which sources to use.{" "}
            {site.brandName} works to improve clarity, structure, and
            credibility, which supports discoverability, but no specific
            inclusion or placement can be promised.
          </p>
        </LegalSection>

        <LegalSection heading="Search engines and AI systems operate independently">
          <p>
            Search engines, retrieval models, and AI answer systems are
            controlled by third parties and change over time. Changes to their
            behavior are outside {site.brandName}&apos;s control and may affect
            outcomes regardless of the quality of the work performed.
          </p>
        </LegalSection>

        <LegalSection heading="Recommendations are based on available information">
          <p>
            Recommendations and deliverables are based on the information
            available at the time, including the materials and access you
            provide and publicly available data. They represent professional
            judgment, not a guarantee of any specific result.
          </p>
        </LegalSection>

        <LegalSection heading="Clients are responsible for implementation and decisions">
          <p>
            You remain responsible for deciding whether and how to implement any
            recommendation, and for the business decisions you make. Results
            depend significantly on implementation, which is often carried out
            by you or your team.
          </p>
        </LegalSection>

        <LegalSection heading="No legal, tax, accounting, or financial advice">
          <p>
            {site.brandName} does not provide legal, tax, accounting,
            investment, or financial advice. Research and documentation
            deliverables organize and summarize information but should not be
            relied on as professional advice in those fields. Consult a
            qualified professional for such matters.
          </p>
        </LegalSection>

        <LegalSection heading="Questions">
          <p>
            For questions about this disclaimer, contact{" "}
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
              href="/privacy-policy"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </LegalSection>
      </LegalLayout>
    </>
  );
}
