import type { Metadata } from "next";
import { site } from "@/config/site";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "@/components/PostCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { blogLd, webPageLd } from "@/lib/jsonld";

const title = "Blog";
const description =
  "Practical articles on B2B SEO, Generative Engine Optimization, AI search visibility, and how small businesses can present their information more clearly online.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: `${title} | ${site.legalName}`, description },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd data={webPageLd({ path: "/blog", title, description })} />
      <JsonLd data={blogLd(posts)} />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
          ]}
        />
        <div className="max-w-2xl">
          <Eyebrow>Insights</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            Notes on being <em className="italic">found</em> and understood
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-slate">
            Search engines and AI assistants both work from the same raw
            material: the information a business publishes about itself. These
            articles cover how to organize that information so it holds up in
            both places.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} priority={i < 3} />
            ))}
          </div>
        ) : (
          <p className="mt-14 rounded-2xl border border-line bg-mist p-8 text-[15px] leading-relaxed text-slate">
            The first articles are being prepared. In the meantime, the{" "}
            <a
              href="/services"
              className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
            >
              services pages
            </a>{" "}
            describe how {site.brandName} approaches this work.
          </p>
        )}
      </div>
      <CtaBand />
    </>
  );
}
