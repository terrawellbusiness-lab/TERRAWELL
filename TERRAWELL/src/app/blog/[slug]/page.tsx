import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { formatPostDate, getAllPosts, getPostBySlug } from "@/lib/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { MdxContent } from "@/components/MdxContent";
import { PostCard } from "@/components/PostCard";
import { articleLd, webPageLd } from "@/lib/jsonld";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: `${post.title} | ${site.legalName}`,
      description: post.description,
      publishedTime: post.date,
      images: [{ url: post.cover, width: 1200, height: 675, alt: post.coverAlt }],
    },
    twitter: { card: "summary_large_image", images: [post.cover] },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={webPageLd({ path, title: post.title, description: post.description })}
      />
      <JsonLd data={articleLd(post)} />

      <article className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: path },
          ]}
        />

        <header className="max-w-3xl">
          <Eyebrow>{post.category}</Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-slate">
            {post.description}
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-[13.5px] text-slate">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true" className="text-line-dark/30">
              ·
            </span>
            <span>{post.readingMinutes} min read</span>
            <span aria-hidden="true" className="text-line-dark/30">
              ·
            </span>
            <span>{site.legalName}</span>
          </p>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-mist sm:aspect-[2/1]">
          <Image
            src={post.cover}
            alt={post.coverAlt}
            fill
            priority
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-12 max-w-3xl">
          <MdxContent source={post.content} />
        </div>

        <p className="mt-14 max-w-3xl text-[14px] leading-relaxed text-slate">
          This article is general information published by {site.legalName} and
          is not legal, financial, or guaranteed performance advice. For work
          scoped to your own website, see{" "}
          <Link
            href="/services"
            className="font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:text-navy-950"
          >
            our services
          </Link>
          .
        </p>

        {related.length > 0 && (
          <section aria-labelledby="related-posts" className="mt-20">
            <h2
              id="related-posts"
              className="font-display text-2xl font-semibold tracking-tight text-navy-950 sm:text-3xl"
            >
              More from the blog
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </article>

      <CtaBand />
    </>
  );
}
