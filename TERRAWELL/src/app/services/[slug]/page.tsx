import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { detailServices, getServiceBySlug } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { serviceLd, webPageLd } from "@/lib/jsonld";
import { IconCheck } from "@/components/Icons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return detailServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service?.detail) return {};
  return {
    title: service.detail.metaTitle,
    description: service.detail.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.detail.metaTitle} | ${site.legalName}`,
      description: service.detail.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service?.detail) notFound();
  const d = service.detail;
  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={webPageLd({
          path,
          title: d.metaTitle,
          description: d.metaDescription,
        })}
      />
      <JsonLd
        data={serviceLd({
          path,
          name: service.title,
          description: d.metaDescription,
        })}
      />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: service.title, href: path },
          ]}
        />

        <div className="max-w-2xl">
          <Eyebrow>Service</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-slate">
            {d.intro}
          </p>
        </div>

        <section aria-labelledby="detail-areas" className="mt-16">
          <h2
            id="detail-areas"
            className="font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
          >
            {d.areasTitle}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.areas.map((a) => (
              <li
                key={a.title}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <h3 className="flex items-start gap-2.5 text-[15px] font-bold text-navy-950">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                  {a.title}
                </h3>
                <p className="mt-2 pl-[26px] text-[13.5px] leading-relaxed text-slate">
                  {a.text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="detail-delivery"
          className="mt-16 rounded-2xl border border-line bg-mist p-8 sm:p-10"
        >
          <h2
            id="detail-delivery"
            className="font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
          >
            How it is delivered
          </h2>
          <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate">
            {d.delivery.map((line) => (
              <li key={line} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-green-500"
                />
                {line}
              </li>
            ))}
          </ul>
        </section>

        {d.boundaries && (
          <section aria-labelledby="detail-boundaries" className="mt-12">
            <h2
              id="detail-boundaries"
              className="font-display text-xl font-semibold tracking-tight text-navy-950 sm:text-2xl"
            >
              {d.boundariesTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-slate">
              {d.boundaries.map((line) => (
                <li key={line} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                  />
                  {line}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-14">
          <Link
            href={`/contact?service=${service.slug}`}
            className="inline-flex rounded-lg bg-navy-950 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
          >
            {d.cta}
          </Link>
        </div>

        <p className="mt-12 text-[14px] text-slate">
          Related:{" "}
          <Link
            href="/seo"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            B2B SEO Consulting
          </Link>{" "}
          ·{" "}
          <Link
            href="/geo"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            GEO &amp; AI Visibility
          </Link>{" "}
          ·{" "}
          <Link
            href="/services"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            All services
          </Link>
        </p>
      </div>

      <CtaBand />
    </>
  );
}
