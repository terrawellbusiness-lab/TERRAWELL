import type { Metadata } from "next";
import { site } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/jsonld";
import { IconMail, IconPin } from "@/components/Icons";

const title = "Contact TerraWell";
const description =
  "Tell TerraWell LLC about your business, website, goals, and the type of support you are considering. Scope, deliverables, timeline, and pricing are discussed before any work begins.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <JsonLd data={webPageLd({ path: "/contact", title, description })} />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact" },
          ]}
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div className="max-w-2xl">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
              Contact {site.brandName}
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-slate">
              Tell us about your business, website, goals, and the type of
              support you are considering. Every inquiry is reviewed before next
              steps are discussed — there is no obligation and no automatic
              pricing.
            </p>

            <div className="mt-10">
              <ContactForm preselectedService={service} />
            </div>
          </div>

          {/* Contact details */}
          <aside className="lg:pt-2">
            <div className="rounded-2xl border border-line bg-mist p-7">
              <h2 className="text-[13px] font-bold uppercase tracking-[0.16em] text-green-700">
                Business details
              </h2>
              <address className="mt-5 space-y-5 text-[14.5px] not-italic text-slate">
                <p className="flex gap-3">
                  <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" />
                  <span>
                    <span className="font-semibold text-navy-950">
                      {site.legalName}
                    </span>
                    <br />
                    {site.address.street}
                    <br />
                    {site.address.suite}
                    <br />
                    {site.address.city}, {site.address.region}{" "}
                    {site.address.postalCode}
                    <br />
                    {site.address.country}
                  </span>
                </p>
                <p className="flex gap-3">
                  <IconMail className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" />
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
                  >
                    {site.email}
                  </a>
                </p>
              </address>

              <hr className="my-6 border-line" />

              <p className="text-[13.5px] leading-relaxed text-slate">
                {site.brandName} operates remotely. Work is coordinated by email
                and organized digital communication once a scope is agreed.
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-gold-500/40 bg-gold-100/50 p-6">
              <p className="text-[13.5px] leading-relaxed text-navy-950">
                Service scope and pricing are confirmed before any payment is
                arranged. Submitting this form does not create a client
                relationship.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
