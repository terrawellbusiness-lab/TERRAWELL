import Link from "next/link";
import { ArcFieldDark } from "@/components/HeroGraphic";
import { site } from "@/config/site";

/** Closing call-to-action band used at the bottom of most pages. */
export function CtaBand({
  title = "Ready to discuss your project?",
  text = "Tell TerraWell about your business, website, and priorities. Scope, deliverables, timeline, and pricing are confirmed before any work begins.",
  buttonLabel = "Request a Consultation",
}: {
  title?: string;
  text?: string;
  buttonLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <ArcFieldDark className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">
            {text}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-green-500 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-green-600"
            >
              {buttonLabel}
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="text-[14.5px] font-medium text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
