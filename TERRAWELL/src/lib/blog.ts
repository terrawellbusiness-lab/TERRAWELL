import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  cover: string;
  coverAlt: string;
  category: string;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string };

function readingMinutes(markdown: string) {
  const words = markdown.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 225));
}

function parseFile(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  for (const key of ["title", "description", "date", "cover", "category"]) {
    if (typeof data[key] !== "string" || !data[key]) {
      throw new Error(`content/blog/${fileName}: missing frontmatter "${key}"`);
    }
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    cover: data.cover,
    coverAlt: data.coverAlt ?? data.title,
    category: data.category,
    readingMinutes: readingMinutes(content),
    content,
  };
}

/** All posts, newest first. */
export function getAllPosts(): Post[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(parseFile)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
