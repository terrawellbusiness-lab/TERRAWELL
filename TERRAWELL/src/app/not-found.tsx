import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-24 sm:px-8 lg:py-32">
      <Eyebrow tone="gold">404</Eyebrow>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
        This page could not be found
      </h1>
      <p className="mt-5 text-[16px] leading-relaxed text-slate">
        The page you are looking for may have moved or no longer exists. You can
        return to the homepage or explore what TerraWell offers.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="rounded-lg bg-navy-950 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
        >
          Back to home
        </Link>
        <Link
          href="/services"
          className="rounded-lg border border-navy-950/20 bg-white px-6 py-3.5 text-[15px] font-semibold text-navy-950 transition-colors hover:border-navy-950/45"
        >
          Explore Services
        </Link>
      </div>
    </div>
  );
}
