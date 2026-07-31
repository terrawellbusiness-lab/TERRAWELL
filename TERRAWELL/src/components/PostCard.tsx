import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { formatPostDate } from "@/lib/blog";
import { IconArrow } from "@/components/Icons";

/** Article card used on the blog listing and in related-post lists. */
export function PostCard({ post, priority = false }: { post: PostMeta; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-green-500/50 hover:shadow-card-hover">
      <div className="relative aspect-[16/9] overflow-hidden bg-mist">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-green-700">
          {post.category}
          <span aria-hidden="true" className="text-line-dark/30">
            ·
          </span>
          <span className="font-semibold tracking-normal text-slate normal-case">
            {post.readingMinutes} min read
          </span>
        </p>
        <h3 className="mt-3 text-[19px] font-bold leading-snug tracking-tight text-navy-950">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-slate">
          {post.description}
        </p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <time dateTime={post.date} className="text-[13px] text-slate">
            {formatPostDate(post.date)}
          </time>
          <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-blue-600 transition-colors group-hover:text-navy-950">
            Read
            <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
