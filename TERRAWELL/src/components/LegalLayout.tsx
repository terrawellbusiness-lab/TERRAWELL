import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";

/** Shared shell for the three legal pages. */
export function LegalLayout({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: title, href: "#" },
        ]}
      />
      <Eyebrow>Legal</Eyebrow>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-[42px]">
        {title}
      </h1>
      <p className="mt-3 text-[13.5px] text-slate">Last updated: {updated}</p>
      <p className="mt-6 text-[15.5px] leading-relaxed text-slate">{intro}</p>
      <div className="legal-body mt-10 space-y-8">{children}</div>
    </div>
  );
}

/** A titled section within a legal page. */
export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-[22px] font-semibold tracking-tight text-navy-950">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate">
        {children}
      </div>
    </section>
  );
}
