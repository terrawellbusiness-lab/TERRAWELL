import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { faq } from "@/data/faq";
import { ServiceCard } from "@/components/ServiceCard";
import { HeroGraphic, ArcFieldDark } from "@/components/HeroGraphic";
import { Eyebrow } from "@/components/Eyebrow";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { faqLd, webPageLd } from "@/lib/jsonld";
import { IconCheck } from "@/components/Icons";

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
  alternates: { canonical: "/" },
};

const audiences = [
  {
    title: "Small Businesses",
    text: "Owner-led companies that need their website and business information to work as clearly as they do.",
  },
  {
    title: "Startups",
    text: "Early-stage teams establishing a credible digital presence before they scale their marketing.",
  },
  {
    title: "Consultants",
    text: "Independent advisors whose expertise deserves a clearer, more findable online explanation.",
  },
  {
    title: "Agencies",
    text: "Creative and marketing teams that need dependable research, documentation, or overflow support.",
  },
  {
    title: "Professional Service Firms",
    text: "Firms in advisory, technical, and specialist fields where clarity and credibility win engagements.",
  },
  {
    title: "Independent Professionals",
    text: "Freelancers and specialists who want their services described accurately wherever clients look.",
  },
];

const steps = [
  {
    title: "Inquiry Submitted",
    text: "You provide information about your company, website, priorities, timeline, and requested service.",
  },
  {
    title: "Initial Review",
    text: "TerraWell reviews the request to understand the current situation, business goals, scope, and appropriate service structure.",
  },
  {
    title: "Scope and Proposal",
    text: "Deliverables, timeline, communication process, project fee, or monthly support arrangement are discussed before work begins.",
  },
  {
    title: "Remote Delivery",
    text: "Once the scope is approved, work is completed remotely through organized communication and clearly defined deliverables.",
  },
];

const benefits = [
  {
    title: "Clear Scope",
    text: "Services begin with a defined scope, expected deliverables, and communication plan.",
  },
  {
    title: "B2B Focus",
    text: "Content and recommendations are designed for businesses, consultants, agencies, and professional service providers.",
  },
  {
    title: "Remote-First Delivery",
    text: "Projects are coordinated digitally for flexible and organized collaboration.",
  },
  {
    title: "Flexible Engagement",
    text: "Support may be arranged for a defined project or an ongoing monthly scope.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          path: "/",
          title: site.meta.title,
          description: site.meta.description,
        })}
      />
      <JsonLd data={faqLd(faq)} />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-line bg-mist">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-24 lg:pt-20">
          <div className="max-w-xl">
            <div className="rise rise-1">
              <Eyebrow>B2B Digital Visibility &amp; Business Support</Eyebrow>
            </div>
            <h1 className="rise rise-2 mt-5 font-display text-[40px] font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-[52px] lg:text-[58px]">
              Build stronger visibility.{" "}
              <span className="text-green-600 [font-style:italic]">
                Operate with greater clarity.
              </span>
            </h1>
            <p className="rise rise-3 mt-6 text-[16.5px] leading-relaxed text-slate">
              {site.legalName} helps small businesses, startups, consultants,
              agencies, and professional service firms improve search
              visibility, prepare clearer digital content, and organize
              essential business operations.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="rounded-lg bg-navy-950 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
              >
                Request a Consultation
              </Link>
              <Link
                href="/services"
                className="rounded-lg border border-navy-950/20 bg-white px-6 py-3.5 text-[15px] font-semibold text-navy-950 transition-colors hover:border-navy-950/45"
              >
                Explore Services
              </Link>
            </div>
            <p className="rise rise-4 mt-7 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate">
              <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              Remote, project-based support with clearly defined scope,
              deliverables, and communication.
            </p>
          </div>

          <div className="relative mx-auto hidden w-full max-w-[520px] lg:block">
            <HeroGraphic className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
        aria-labelledby="services-heading"
      >
        <div className="max-w-2xl">
          <Eyebrow>Services</Eyebrow>
          <h2
            id="services-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl"
          >
            Six ways TerraWell supports your business
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate">
            Each service is delivered remotely, scoped in writing, and designed
            to leave your business with clearer information — on your website,
            in search results, and inside your own operations.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      {/* ============ GEO BAND ============ */}
      <section
        className="relative overflow-hidden bg-navy-950"
        aria-labelledby="geo-heading"
      >
        <ArcFieldDark className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-2xl">
            <Eyebrow tone="gold">A newer discipline, explained plainly</Eyebrow>
            <h2
              id="geo-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Search is changing. Your clarity shouldn&apos;t depend on it.
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-white/75">
              Generative Engine Optimization, or GEO, is the process of
              improving how clearly a business and its content can be
              understood, evaluated, and referenced within AI-assisted search
              and answer systems. The foundation is the same as it has always
              been: consistent company information, well-structured pages, and
              credible, verifiable content.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">
              TerraWell focuses on that foundation — without promising
              placements no company can honestly guarantee.
            </p>
            <div className="mt-8">
              <Link
                href="/geo"
                className="inline-flex rounded-lg bg-white px-6 py-3.5 text-[15px] font-semibold text-navy-950 transition-colors hover:bg-gold-100"
              >
                Explore GEO &amp; AI Visibility
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHO WE SERVE ============ */}
      <section
        className="border-b border-line bg-mist"
        aria-labelledby="serve-heading"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Who we serve</Eyebrow>
            <h2
              id="serve-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl"
            >
              Built for modern B2B service businesses
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate">
              TerraWell works with organizations that need clearer digital
              positioning, stronger website content, structured research, and
              flexible remote support without the overhead of a large agency
              engagement.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <li
                key={a.title}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <h3 className="text-[16px] font-bold text-navy-950">
                  {a.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate">
                  {a.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ HOW ENGAGEMENT WORKS ============ */}
      <section
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
        aria-labelledby="process-heading"
      >
        <div className="max-w-2xl">
          <Eyebrow tone="blue">How engagement works</Eyebrow>
          <h2
            id="process-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl"
          >
            From first message to finished work
          </h2>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-green-500 bg-white text-[15px] font-bold text-green-700">
                  {i + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-line lg:block"
                />
              </div>
              <h3 className="mt-4 text-[16.5px] font-bold text-navy-950">
                {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-slate">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 inline-flex items-start gap-2.5 rounded-xl border border-gold-500/40 bg-gold-100/60 px-5 py-4 text-[14px] leading-relaxed text-navy-950">
          <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
          Payments are arranged only after the service scope, deliverables,
          timeline, and pricing are confirmed.
        </p>
      </section>

      {/* ============ WHY TERRAWELL ============ */}
      <section
        className="border-y border-line bg-mist"
        aria-labelledby="why-heading"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Why TerraWell</Eyebrow>
            <h2
              id="why-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl"
            >
              A clear and practical way to access professional support
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border-t-4 border-line border-t-green-500 bg-white p-6 shadow-card"
              >
                <h3 className="text-[16px] font-bold text-navy-950">
                  {b.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section
        className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24"
        aria-labelledby="faq-heading"
      >
        <div className="max-w-2xl">
          <Eyebrow tone="blue">Common questions</Eyebrow>
          <h2
            id="faq-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy-950 sm:text-4xl"
          >
            Frequently asked questions
          </h2>
        </div>
        <div className="mt-10">
          <Faq />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
