import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { IconMail, IconPin } from "@/components/Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-dark bg-navy-950 text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1.5">
                <Image
                  src="/logo-mark.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10"
                />
              </span>
              <span className="text-lg font-bold tracking-tight">
                {site.legalName}
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-white/70">
              B2B SEO, Generative Engine Optimization, digital visibility,
              research, documentation, and remote business support.
            </p>
          </div>

          {/* Company links */}
          <nav aria-label="Company">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {site.footerLinks.company.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[14.5px] text-white/80 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal links */}
          <nav aria-label="Legal">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5">
              {site.footerLinks.legal.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[14.5px] text-white/80 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              Contact
            </h2>
            <address className="mt-4 space-y-3 text-[14.5px] not-italic text-white/80">
              <p className="flex gap-2.5">
                <IconPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-green-500" />
                <span>
                  {site.legalName}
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
              <p className="flex items-center gap-2.5">
                <IconMail className="h-4.5 w-4.5 shrink-0 text-green-500" />
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-line-dark pt-6">
          <p className="text-[13px] text-white/55">
            © {year} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
