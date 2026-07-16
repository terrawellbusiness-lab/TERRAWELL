/**
 * The six TerraWell services.
 * `href` points to the page where the service is described in detail.
 * SEO and GEO have dedicated top-level pages; the remaining four are
 * rendered from this data at /services/[slug].
 */

export type Service = {
  slug: string;
  href: string;
  title: string;
  /** Name used on first reference where a fuller label is required. */
  fullTitle?: string;
  icon: "seo" | "geo" | "audit" | "content" | "research" | "operations";
  summary: string;
  /** Detail page content (used for the four /services/[slug] pages). */
  detail?: {
    metaTitle: string;
    metaDescription: string;
    intro: string;
    areasTitle: string;
    areas: { title: string; text: string }[];
    delivery: string[];
    boundariesTitle?: string;
    boundaries?: string[];
    cta: string;
  };
};

export const services: Service[] = [
  {
    slug: "b2b-seo-consulting",
    href: "/seo",
    title: "B2B SEO Consulting",
    icon: "seo",
    summary:
      "Practical SEO support for B2B companies, professional service firms, consultants, and online businesses. Services may include website audits, on-page optimization, keyword strategy, content structure, internal linking, metadata, and technical recommendations.",
  },
  {
    slug: "generative-engine-optimization",
    href: "/geo",
    title: "Generative Engine Optimization",
    fullTitle: "Generative Engine Optimization (GEO)",
    icon: "geo",
    summary:
      "Content and entity optimization designed to improve clarity, credibility, and discoverability across AI-assisted search experiences. Work may include structured content, FAQ development, entity consistency, source clarity, semantic organization, and machine-readable website information.",
  },
  {
    slug: "ai-search-visibility-audits",
    href: "/services/ai-search-visibility-audits",
    title: "AI Search Visibility Audits",
    icon: "audit",
    summary:
      "A structured review of how clearly a company, service, and website communicate their identity, expertise, offerings, and supporting information to traditional search engines and AI-assisted discovery systems.",
    detail: {
      metaTitle: "AI Search Visibility Audits",
      metaDescription:
        "A structured review of how clearly a company, its services, and its website communicate identity, expertise, and offerings to search engines and AI-assisted discovery systems.",
      intro:
        "An AI search visibility audit examines a website the way discovery systems do: as a collection of statements about who a company is, what it offers, and why its information can be trusted. The audit identifies where that picture is clear, where it is incomplete, and where inconsistencies may weaken how the business is understood.",
      areasTitle: "What the audit reviews",
      areas: [
        {
          title: "Entity clarity",
          text: "How consistently the company name, description, services, and location are stated across pages, metadata, and structured data.",
        },
        {
          title: "Content structure",
          text: "Whether pages are organized with clear headings, direct answers, and self-contained sections that can be read and referenced accurately.",
        },
        {
          title: "Credibility signals",
          text: "How the website supports its claims: authorship, sourcing, service descriptions, contact information, and legal pages.",
        },
        {
          title: "Machine readability",
          text: "Schema markup, metadata quality, canonical structure, and other technical elements that shape how systems interpret the site.",
        },
        {
          title: "Coverage gaps",
          text: "Questions prospective clients ask that the website does not yet answer, and topics where a clear page is missing.",
        },
        {
          title: "Traditional search alignment",
          text: "How the same information performs for conventional search: titles, descriptions, internal linking, and page intent.",
        },
      ],
      delivery: [
        "The audit is delivered as a written report with findings organized by priority.",
        "Each finding includes a plain-language explanation and a recommended next step.",
        "The report can be scoped to a full website or to a defined set of key pages.",
      ],
      boundariesTitle: "What an audit does not do",
      boundaries: [
        "An audit describes the current state and recommends improvements; it does not guarantee rankings, citations, or appearances in any search or AI system.",
        "Findings are based on publicly available information and materials provided by the client.",
      ],
      cta: "Request an Audit",
    },
  },
  {
    slug: "website-content-optimization",
    href: "/services/website-content-optimization",
    title: "Website & Content Optimization",
    icon: "content",
    summary:
      "Improvement of website messaging, page structure, service descriptions, headings, calls to action, internal navigation, metadata, and content clarity for stronger user experience and search visibility.",
    detail: {
      metaTitle: "Website & Content Optimization",
      metaDescription:
        "Improvement of website messaging, page structure, service descriptions, headings, calls to action, navigation, and metadata for stronger user experience and search visibility.",
      intro:
        "Most business websites do not need more pages — they need clearer ones. Content optimization focuses on making existing pages easier to read, easier to navigate, and more precise about what the business offers, so that both visitors and search systems can understand the site without effort.",
      areasTitle: "What optimization covers",
      areas: [
        {
          title: "Messaging and positioning",
          text: "Rewriting page introductions, service descriptions, and value statements so they are specific, accurate, and easy to compare.",
        },
        {
          title: "Page structure",
          text: "Reorganizing headings, sections, and reading order so each page answers its core question early and develops it logically.",
        },
        {
          title: "Calls to action",
          text: "Placing clear, honest next steps on each page and keeping their wording consistent across the site.",
        },
        {
          title: "Internal navigation",
          text: "Improving menus, footer links, and in-page links so related services and information connect naturally.",
        },
        {
          title: "Metadata",
          text: "Writing unique, accurate titles and descriptions that reflect what each page actually contains.",
        },
        {
          title: "Consistency review",
          text: "Aligning terminology, service names, and company information across every page.",
        },
      ],
      delivery: [
        "Work can be delivered as edited copy, annotated recommendations, or implemented changes, depending on how the website is managed.",
        "Optimization can cover a full website or a prioritized set of pages agreed in the project scope.",
      ],
      cta: "Discuss This Service",
    },
  },
  {
    slug: "business-research-documentation",
    href: "/services/business-research-documentation",
    title: "Business Research & Documentation",
    icon: "research",
    summary:
      "Structured research, comparison work, business summaries, document organization, formatting support, and preparation of clear internal or client-facing materials.",
    detail: {
      metaTitle: "Business Research & Documentation",
      metaDescription:
        "Structured research, comparison work, business summaries, document organization, formatting support, and preparation of clear internal or client-facing materials.",
      intro:
        "Decisions are easier when the information behind them is organized. TerraWell prepares structured research and well-formatted documents so that teams, consultants, and business owners can review options, brief stakeholders, and keep records without producing the material themselves.",
      areasTitle: "Typical work",
      areas: [
        {
          title: "Structured research",
          text: "Gathering and organizing publicly available information on markets, vendors, tools, or topics into a clear written summary.",
        },
        {
          title: "Comparison documents",
          text: "Side-by-side comparisons of options with criteria, findings, and sources presented in a consistent format.",
        },
        {
          title: "Business summaries",
          text: "Condensing long reports, proposals, or correspondence into short, accurate briefs.",
        },
        {
          title: "Document organization",
          text: "Restructuring existing files and folders into a consistent, findable system with clear naming.",
        },
        {
          title: "Formatting support",
          text: "Preparing clean, consistent documents, spreadsheets, and templates for internal use or client delivery.",
        },
        {
          title: "Client-facing materials",
          text: "Drafting and formatting proposals, one-pagers, and information sheets from content the client provides.",
        },
      ],
      delivery: [
        "Deliverables are provided in the formats the client works with, such as Word, Excel, PDF, or shared documents.",
        "Sources are identified in research deliverables so findings can be verified.",
        "Work is scoped per document set or arranged as recurring monthly support.",
      ],
      boundariesTitle: "A note on scope",
      boundaries: [
        "Research deliverables organize and summarize available information; they are not legal, tax, accounting, investment, or financial advice.",
      ],
      cta: "Discuss This Service",
    },
  },
  {
    slug: "digital-operations-support",
    href: "/services/digital-operations-support",
    title: "Digital Operations Support",
    icon: "operations",
    summary:
      "Remote support for online workflows, recurring business processes, content coordination, task organization, administrative follow-through, and project-based operational needs.",
    detail: {
      metaTitle: "Digital Operations Support",
      metaDescription:
        "Remote support for online workflows, recurring business processes, content coordination, task organization, and administrative follow-through.",
      intro:
        "Small teams lose time to the work between the work: updating content, tracking tasks, preparing recurring reports, and keeping digital tools in order. Digital operations support gives businesses a reliable remote resource for these processes, with a clearly defined scope and organized communication.",
      areasTitle: "What support can include",
      areas: [
        {
          title: "Online workflows",
          text: "Carrying out defined, recurring digital processes such as content updates, listings maintenance, and data entry with documented steps.",
        },
        {
          title: "Content coordination",
          text: "Scheduling, organizing, and publishing content prepared by the client or created within an agreed scope.",
        },
        {
          title: "Task organization",
          text: "Maintaining task boards, trackers, and status overviews so priorities and progress stay visible.",
        },
        {
          title: "Recurring reporting",
          text: "Preparing periodic summaries and reports from sources the client already uses.",
        },
        {
          title: "Administrative follow-through",
          text: "Tracking open items, sending agreed follow-ups, and keeping records of what was done and when.",
        },
        {
          title: "Project-based needs",
          text: "One-time operational projects such as reorganizing files, migrating content, or documenting a process.",
        },
      ],
      delivery: [
        "Support is delivered remotely through the tools the client already uses.",
        "Monthly arrangements define the recurring scope, communication rhythm, and reporting format in advance.",
        "Access, permissions, and confidentiality expectations are agreed before work begins.",
      ],
      cta: "Discuss This Service",
    },
  },
];

/** The four services rendered at /services/[slug]. */
export const detailServices = services.filter((s) => s.detail);

export function getServiceBySlug(slug: string) {
  return detailServices.find((s) => s.slug === slug);
}
