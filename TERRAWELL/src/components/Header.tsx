"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent background scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/92 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${site.legalName} — home`}
        >
          <Image
            src="/logo-mark.png"
            alt=""
            width={46}
            height={46}
            priority
            className="h-[46px] w-[46px]"
          />
          <span className="flex flex-col leading-none">
            <span className="text-[19px] font-bold tracking-tight text-navy-950">
              TerraWell{" "}
              <span className="font-semibold text-green-600">LLC</span>
            </span>
            <span className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate">
              Support · Solutions · Growth
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-[14.5px] font-medium transition-colors ${
                  active
                    ? "text-navy-950"
                    : "text-slate hover:text-navy-950"
                }`}
              >
                <span
                  className={`border-b-2 pb-1 ${
                    active ? "border-green-500" : "border-transparent"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ml-3 rounded-lg bg-navy-950 px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Request a Consultation
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-navy-950 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-line bg-white lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            {site.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-3 py-3 text-[16px] font-medium ${
                      active
                        ? "bg-mist text-navy-950"
                        : "text-slate hover:bg-mist hover:text-navy-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-3">
              <Link
                href="/contact"
                className="block rounded-lg bg-navy-950 px-4 py-3.5 text-center text-[15px] font-semibold text-white"
              >
                Request a Consultation
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
