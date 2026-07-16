/**
 * A small, consistent line-icon set drawn for TerraWell.
 * 1.7px strokes, rounded caps, 24×24 grid — every icon shares the
 * same visual weight so cards and lists read as one family.
 */

type IconProps = {
  className?: string;
  /** Decorative by default. */
  title?: string;
};

function Svg({
  children,
  className,
  title,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/** Magnifier over rising bars — SEO consulting. */
export function IconSeo(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.4 15.4 L20 20" />
      <path d="M8 13v-2.5" />
      <path d="M10.7 13V8.8" />
      <path d="M13.3 13v-3" />
    </Svg>
  );
}

/** Concentric answer arcs with a source node — GEO. */
export function IconGeo(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="7" cy="17" r="2" />
      <path d="M11.5 12.5a6.4 6.4 0 0 1 4.5 6" />
      <path d="M11 8a11 11 0 0 1 9 10.5" />
      <path d="M4 8.5 7 6l3 2.5" opacity="0" />
    </Svg>
  );
}

/** Document with check marks — audits. */
export function IconAudit(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 3.5h9l3 3V20.5H6z" />
      <path d="M15 3.5v3h3" />
      <path d="m9 12 1.6 1.6L13.8 10.5" />
      <path d="M9 17h6" />
    </Svg>
  );
}

/** Page with aligned text blocks — content optimization. */
export function IconContent(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 9h8" />
      <path d="M8 12.5h5.5" />
      <path d="M8 16h7" />
    </Svg>
  );
}

/** Open book with insight line — research & documentation. */
export function IconResearch(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 6.5C10.4 5 8 4.5 4 4.5v14c4 0 6.4.5 8 2 1.6-1.5 4-2 8-2v-14c-4 0-6.4.5-8 2z" />
      <path d="M12 6.5v14" />
      <path d="M7.5 9.5c1.5 0 2.4.2 3 .5" />
      <path d="M16.5 9.5c-1.5 0-2.4.2-3 .5" />
    </Svg>
  );
}

/** Interlocking process arrows — digital operations. */
export function IconOperations(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M17 4.5 20 7.5l-3 3" />
      <path d="M20 7.5H8.5A4.5 4.5 0 0 0 4 12" />
      <path d="M7 19.5 4 16.5l3-3" />
      <path d="M4 16.5h11.5A4.5 4.5 0 0 0 20 12" />
    </Svg>
  );
}

/** Simple right arrow for links. */
export function IconArrow(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15" />
      <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
    </Svg>
  );
}

/** Plus (rotates to × in open accordions). */
export function IconPlus(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Svg>
  );
}

/** Envelope. */
export function IconMail(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </Svg>
  );
}

/** Map pin. */
export function IconPin(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s-6.5-5.4-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </Svg>
  );
}

/** Check inside a soft square — benefit lists. */
export function IconCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m5.5 12.5 4 4L18.5 7" />
    </Svg>
  );
}

export const serviceIcons = {
  seo: IconSeo,
  geo: IconGeo,
  audit: IconAudit,
  content: IconContent,
  research: IconResearch,
  operations: IconOperations,
} as const;
