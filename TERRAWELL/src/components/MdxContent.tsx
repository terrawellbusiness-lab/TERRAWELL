import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

/**
 * Article body styling. Elements are mapped by hand rather than through a
 * typography plugin so headings, links, and callouts use the same tokens as
 * the rest of the site.
 */
const components = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-14 font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-10 text-[19px] font-bold tracking-tight text-navy-950"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mt-5 text-[16px] leading-relaxed text-slate" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mt-5 space-y-3" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="mt-5 list-decimal space-y-3 pl-5 text-[16px] leading-relaxed text-slate" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li
      className="text-[16px] leading-relaxed text-slate marker:text-green-600"
      {...props}
    />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-navy-950" {...props} />
  ),
  em: (props: ComponentPropsWithoutRef<"em">) => (
    <em className="font-display italic" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="mt-8 rounded-2xl border border-line bg-mist p-7 font-display text-[18px] italic leading-relaxed text-navy-900 [&>p]:mt-0 [&>p]:text-inherit"
      {...props}
    />
  ),
  hr: () => <hr className="mt-12 border-line" />,
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className="mt-8 overflow-x-auto rounded-2xl border border-line-dark bg-navy-950 p-6 text-[13.5px] leading-relaxed text-white/85"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded-md bg-mist-deep px-1.5 py-0.5 text-[0.9em] text-navy-900 [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-inherit"
      {...props}
    />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="mt-8 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[14.5px]" {...props} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      className="border-b border-line px-4 py-3 font-semibold text-navy-950"
      {...props}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td
      className="border-b border-line px-4 py-3 align-top leading-relaxed text-slate"
      {...props}
    />
  ),
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) => {
    const className =
      "font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 transition-colors hover:text-navy-950";
    return href.startsWith("/") ? (
      <Link href={href} className={className} {...props} />
    ) : (
      <a
        href={href}
        className={className}
        rel="noopener noreferrer"
        target="_blank"
        {...props}
      />
    );
  },
};

export function MdxContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
    />
  );
}
