import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/jsonld";

const title = "About TerraWell LLC";
const description =
  "TerraWell LLC is a New Mexico domestic limited liability company providing B2B digital visibility and remote professional support services through project-based engagements and monthly arrangements.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `${title}`, description },
};

const principles = [
  {
    title: "Clarity",
    text: "Business information and deliverables should be understandable, organized, and practical.",
  },
  {
    title: "Consistency",
    text: "Digital visibility depends on consistent company information, messaging, structure, and execution.",
  },
  {
    title: "Responsible Communication",
    text: "Recommendations should be realistic, transparent, and free from unsupported guarantees.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/about", title, description })} />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]}
        />

        <div className="max-w-2xl">
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            About {site.legalName}
          </h1>
          <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-slate">
            <p>
              {site.legalName} is a New Mexico domestic limited liability
              company providing B2B digital visibility and remote professional
              support services.
            </p>
            <p>
              The company helps small businesses, startups, consultants,
              agencies, independent professionals, and professional service
              firms improve website clarity, organize digital information,
              strengthen search visibility, and manage structured business
              support needs.
            </p>
            <p>
              {site.brandName} operates through project-based engagements and
              monthly support arrangements. Scope, deliverables, timelines,
              communication methods, and pricing are discussed before work
              begins.
            </p>
          </div>
        </div>

        <section aria-labelledby="principles-heading" className="mt-16">
          <h2
            id="principles-heading"
            className="font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
          >
            How the work is approached
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className={`rounded-2xl border border-line bg-white p-7 shadow-card border-t-4 ${
                  i === 0
                    ? "border-t-blue-500"
                    : i === 1
                      ? "border-t-green-500"
                      : "border-t-gold-500"
                }`}
              >
                <h3 className="text-[17px] font-bold text-navy-950">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-slate">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="company-details"
          className="mt-16 rounded-2xl border border-line bg-mist p-8 sm:p-10"
        >
          <h2
            id="company-details"
            className="font-display text-2xl font-semibold tracking-tight text-navy-950"
          >
            Company details
          </h2>
          <dl className="mt-6 grid gap-x-12 gap-y-5 text-[15px] sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-navy-950">Legal name</dt>
              <dd className="mt-1 text-slate">{site.legalName}</dd>
            </div>
            <div>
              <dt className="font-semibold text-navy-950">Company type</dt>
              <dd className="mt-1 text-slate">{site.companyType}</dd>
            </div>
            <div>
              <dt className="font-semibold text-navy-950">Business address</dt>
              <dd className="mt-1 text-slate">
                {site.address.street}, {site.address.suite}
                <br />
                {site.address.city}, {site.address.region}{" "}
                {site.address.postalCode}, {site.address.country}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy-950">Email</dt>
              <dd className="mt-1 text-slate">
                <a
                  href={`mailto:${site.email}`}
                  className="text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
                >
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
          <p className="mt-8 text-[14px] leading-relaxed text-slate">
            To discuss a project, start with the{" "}
            <Link
              href="/contact"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              contact page
            </Link>{" "}
            or review the{" "}
            <Link
              href="/services"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              full list of services
            </Link>
            .
          </p>
        </section>
      </div>

      <CtaBand />
    </>
  );
}
