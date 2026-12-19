import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Post = {
  slug: string;
  slugAsParams: string;
  title: string;
  description?: string;
  date: string;
  minutesRead: string;
  content: string;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString();
  }
  return String(value ?? "");
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs.readdirSync(POSTS_DIR).filter(file => file.endsWith(".mdx"));

  return files
    .map(file => getPostBySlug(file.replace(/\.mdx$/, "")))
    .filter((post): post is Post => Boolean(post));
}

export function getPostBySlug(slug: string): Post | undefined {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return undefined;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug: `/posts/${slug}`,
    slugAsParams: slug,
    title: String(data.title ?? ""),
    description: data.description ? String(data.description) : undefined,
    date: normalizeDate(data.date),
    minutesRead: String(data.minutesRead ?? ""),
    content,
  };
}
