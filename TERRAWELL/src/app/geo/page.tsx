import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { serviceLd, webPageLd } from "@/lib/jsonld";
import { IconCheck } from "@/components/Icons";

const title = "Generative Engine Optimization & AI Search Visibility";
const description =
  "GEO services from TerraWell LLC: entity consistency, structured content, FAQ optimization, schema markup recommendations, source clarity, and AI search visibility audits — explained without inflated promises.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/geo" },
  openGraph: { title: `${title} | ${site.legalName}`, description },
};

const areas = [
  {
    title: "Entity and brand consistency",
    text: "Making sure the company name, description, services, and location read the same everywhere they appear.",
  },
  {
    title: "Clear company and service descriptions",
    text: "Plain, specific statements of what the business does, for whom, and how — the raw material every answer system relies on.",
  },
  {
    title: "Structured website content",
    text: "Organizing pages into self-contained, well-headed sections that can be read and referenced accurately.",
  },
  {
    title: "Question-and-answer content",
    text: "Writing content in the question-first format that both people and answer systems actually use.",
  },
  {
    title: "FAQ optimization",
    text: "Building and refining FAQ sections that address the real questions prospective clients ask.",
  },
  {
    title: "Semantic content organization",
    text: "Grouping related topics and terms so the site's subject matter is coherent rather than scattered.",
  },
  {
    title: "Source and citation clarity",
    text: "Making it obvious where claims come from and why the website's information can be trusted.",
  },
  {
    title: "Author and company credibility signals",
    text: "Strengthening the signals that establish who is behind the content and what qualifies them.",
  },
  {
    title: "Schema markup recommendations",
    text: "Structured data that describes the organization, services, and pages in a machine-readable form.",
  },
  {
    title: "Content gap analysis",
    text: "Identifying the questions and topics the website should cover but currently does not.",
  },
  {
    title: "Website machine readability",
    text: "Reviewing the technical presentation of content — headings, metadata, markup — as retrieval systems see it.",
  },
  {
    title: "AI search visibility audits",
    text: "A full structured review of the above, delivered as a prioritized written report.",
  },
];

export default function GeoPage() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/geo", title, description })} />
      <JsonLd
        data={serviceLd({
          path: "/geo",
          name: "Generative Engine Optimization (GEO)",
          description,
        })}
      />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: "GEO & AI Visibility", href: "/geo" },
          ]}
        />

        <div className="max-w-2xl">
          <Eyebrow tone="gold">Service</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-[44px] sm:leading-[1.1]">
            Generative Engine Optimization &amp; AI Search Visibility
          </h1>
          <p className="mt-6 text-[16px] leading-relaxed text-slate">
            Generative Engine Optimization, or GEO, is the process of improving
            how clearly a business and its content can be understood,
            evaluated, and referenced within AI-assisted search and answer
            systems.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-slate">
            When people research services today, part of that research happens
            through AI-assisted experiences that summarize, compare, and answer
            directly. Those systems work from the same material search engines
            always have: your website, your descriptions, your consistency, and
            your credibility. GEO is the discipline of putting that material in
            order.
          </p>
        </div>

        <section aria-labelledby="geo-areas" className="mt-16">
          <h2
            id="geo-areas"
            className="font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
          >
            Service areas
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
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
          aria-labelledby="geo-limits"
          className="mt-16 rounded-2xl border border-line bg-navy-950 p-8 text-white sm:p-10"
        >
          <h2
            id="geo-limits"
            className="font-display text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            What GEO cannot guarantee
          </h2>
          <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-white/80">
            No company can guarantee inclusion, citation, placement, or
            visibility inside a specific AI-generated answer. AI systems,
            search engines, and retrieval models independently determine which
            sources they use. {site.brandName} focuses on improving clarity,
            structure, credibility, and discoverability rather than promising
            specific placements.
          </p>
        </section>

        <div className="mt-14">
          <Link
            href="/contact?service=generative-engine-optimization"
            className="inline-flex rounded-lg bg-navy-950 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Request an AI Visibility Review
          </Link>
        </div>

        <p className="mt-12 text-[14px] text-slate">
          Related:{" "}
          <Link
            href="/services/ai-search-visibility-audits"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            AI Search Visibility Audits
          </Link>{" "}
          ·{" "}
          <Link
            href="/seo"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            B2B SEO Consulting
          </Link>
        </p>
      </div>

      <CtaBand
        title="Find out how clearly your business reads today"
        buttonLabel="Request an AI Visibility Review"
      />
    </>
  );
}
