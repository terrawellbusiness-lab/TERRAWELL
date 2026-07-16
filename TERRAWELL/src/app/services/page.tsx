import type { Metadata } from "next";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { webPageLd } from "@/lib/jsonld";

const title = "Services";
const description =
  "TerraWell LLC services: B2B SEO consulting, Generative Engine Optimization (GEO), AI search visibility audits, website and content optimization, business research and documentation, and digital operations support.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: `${title} | ${site.legalName}`, description },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/services", title, description })} />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
          ]}
        />
        <div className="max-w-2xl">
          <Eyebrow>Services</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            Digital visibility and business support, clearly scoped
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-slate">
            {site.brandName} provides project-based services and monthly
            support arrangements across six areas. Every engagement starts with
            a written scope, so you know exactly what will be delivered, when,
            and how communication will work.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <p className="mt-12 text-[14.5px] leading-relaxed text-slate">
          Service scope and pricing are confirmed before any payment is
          arranged. If you are not sure which service fits your situation,
          describe your goals on the contact page and {site.brandName} will
          suggest the most practical starting point.
        </p>
      </div>
      <CtaBand />
    </>
  );
}
