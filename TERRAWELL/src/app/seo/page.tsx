import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { serviceLd, webPageLd } from "@/lib/jsonld";
import { IconCheck } from "@/components/Icons";

const title = "B2B SEO Consulting";
const description =
  "Structured SEO support for B2B companies: website reviews, keyword and search intent research, on-page SEO, content structure, internal linking, technical observations, and prioritized recommendations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/seo" },
  openGraph: { title: `${title} | ${site.legalName}`, description },
};

const areas = [
  {
    title: "SEO website review",
    text: "A structured pass through the website to document how pages are organized, what each one targets, and where the clearest opportunities sit.",
  },
  {
    title: "Keyword and search intent research",
    text: "Identifying the terms your buyers actually use and the intent behind them, so pages answer real questions rather than guessed ones.",
  },
  {
    title: "On-page SEO",
    text: "Aligning headings, body content, and page focus with the topics each page should own.",
  },
  {
    title: "Title and meta description improvement",
    text: "Writing accurate, distinct titles and descriptions that reflect the page and earn the click it deserves.",
  },
  {
    title: "Content structure",
    text: "Ordering sections so each page states its purpose early, develops it logically, and remains easy to scan.",
  },
  {
    title: "Internal linking",
    text: "Connecting related services and pages so both visitors and crawlers can move through the site naturally.",
  },
  {
    title: "Service page optimization",
    text: "Sharpening the pages that matter most in B2B: the ones that describe what you do and who it is for.",
  },
  {
    title: "Local visibility recommendations",
    text: "Where relevant, guidance on location pages, business information consistency, and local search presentation.",
  },
  {
    title: "Technical SEO observations",
    text: "Notes on indexation, canonical structure, page speed considerations, and other technical items that affect visibility.",
  },
  {
    title: "Reporting and prioritized recommendations",
    text: "Findings delivered in plain language, ordered by expected impact and effort, so the next steps are obvious.",
  },
];

export default function SeoPage() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/seo", title, description })} />
      <JsonLd
        data={serviceLd({
          path: "/seo",
          name: "B2B SEO Consulting",
          description,
        })}
      />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: "B2B SEO Consulting", href: "/seo" },
          ]}
        />

        <div className="max-w-2xl">
          <Eyebrow>Service</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            B2B SEO Consulting
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-slate">
            {site.brandName} provides structured SEO support for businesses
            that need clearer website architecture, stronger content alignment,
            and a more consistent search presence.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-slate">
            The work is practical rather than theatrical: understand how the
            website is currently read, fix what weakens it, and strengthen the
            pages that matter most to the business. Recommendations are always
            explained, prioritized, and written so they can be implemented by
            your team or handled within the engagement.
          </p>
        </div>

        <section aria-labelledby="seo-areas" className="mt-16">
          <h2
            id="seo-areas"
            className="font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
          >
            What SEO support can include
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {areas.map((a) => (
              <li
                key={a.title}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <h3 className="flex items-start gap-2.5 text-[15.5px] font-bold text-navy-950">
                  <IconCheck className="mt-1 h-4 w-4 shrink-0 text-green-600" />
                  {a.title}
                </h3>
                <p className="mt-2 pl-[26px] text-[14px] leading-relaxed text-slate">
                  {a.text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="seo-boundaries"
          className="mt-16 rounded-2xl border border-line bg-mist p-8 sm:p-10"
        >
          <h2
            id="seo-boundaries"
            className="font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
          >
            What SEO support does not include
          </h2>
          <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate">
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
              />
              Rankings cannot be guaranteed.
            </li>
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
              />
              Search performance depends on competition, website condition,
              content quality, implementation, market demand, and search engine
              changes.
            </li>
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
              />
              {site.brandName} does not control search engine algorithms.
            </li>
            <li className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
              />
              Any estimated outcomes are informational, not guaranteed.
            </li>
          </ul>
        </section>

        <div className="mt-14">
          <Link
            href="/contact?service=b2b-seo-consulting"
            className="inline-flex rounded-lg bg-navy-950 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Request an SEO Consultation
          </Link>
        </div>

        <p className="mt-12 text-[14px] text-slate">
          Related:{" "}
          <Link
            href="/geo"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            Generative Engine Optimization &amp; AI Search Visibility
          </Link>{" "}
          ·{" "}
          <Link
            href="/services/website-content-optimization"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            Website &amp; Content Optimization
          </Link>
        </p>
      </div>

      <CtaBand
        title="Discuss your website's search presence"
        buttonLabel="Request an SEO Consultation"
      />
    </>
  );
}
