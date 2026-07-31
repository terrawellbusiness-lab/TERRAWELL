/**
 * Central site configuration.
 * Every piece of company data shown on the website is defined here.
 * Edit this file to update the name, domain, email, address,
 * navigation, social links, and default metadata in one place.
 */

export const site = {
  /** Legal business name — always displayed exactly as registered. */
  legalName: "TerraWell LLC",
  /** Short brand name used in running text. */
  brandName: "TerraWell",
  /** Company type shown on the About page and legal pages. */
  companyType: "New Mexico Domestic Limited Liability Company",

  /** Production domain (no trailing slash). */
  url: "https://terrawellbusiness.com",
  domain: "terrawellbusiness.com",

  /** Public contact email. */
  email: "terrawell.business@gmail.com",

  /** Business mailing address. */
  address: {
    street: "500 4th St NW",
    suite: "Suite 102 #2534",
    city: "Albuquerque",
    region: "NM",
    postalCode: "87102",
    country: "United States",
    countryCode: "US",
  },

  /** Main navigation. */
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "SEO", href: "/seo" },
    { label: "GEO & AI Visibility", href: "/geo" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** Footer link groups. */
  footerLinks: {
    company: [
      { label: "Services", href: "/services" },
      { label: "SEO", href: "/seo" },
      { label: "GEO & AI Visibility", href: "/geo" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Professional Services Disclaimer", href: "/disclaimer" },
    ],
  },

  /**
   * Social profiles. Leave empty until real profiles exist —
   * nothing is rendered and no structured data is emitted for empty values.
   */
  socialLinks: [] as { label: string; href: string }[],

  /** Default metadata. */
  meta: {
    title: "TerraWell LLC | B2B SEO, GEO & Digital Business Support",
    description:
      "TerraWell LLC provides B2B SEO consulting, Generative Engine Optimization, AI search visibility reviews, content optimization, business research, and remote digital operations support.",
    ogImage: "/og.png",
  },

  /** One-sentence description reused across the site and structured data. */
  description:
    "TerraWell LLC is a B2B digital visibility and remote business support company helping small businesses, startups, consultants, agencies, and professional service firms improve their online presence, organize business information, and operate with greater clarity.",
} as const;

export type Site = typeof site;
