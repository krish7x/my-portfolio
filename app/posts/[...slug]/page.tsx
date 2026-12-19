import { Mdx } from "@/components/layouts/mdx-components";
import { PostProgress } from "@/components/micros/post-progress";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { format } from "date-fns";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowLeft } from "react-icons/hi";

interface PostProps {
  params: Promise<{
    slug: string[];
  }>;
}

export async function generateMetadata({
  params,
}: PostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug.join("/"));

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  return getAllPosts().map(post => ({
    slug: post.slugAsParams.split("/"),
  }));
}

export default async function PostPage({ params }: PostProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug.join("/"));

  if (!post) {
    notFound();
  }

  return (
    <>
      <PostProgress />
      <div className="pb-4">
        <Link
          href="/posts"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-zinc-900"
        >
          <HiArrowLeft className="h-4 w-4" />
          Back to posts
        </Link>

        <article className="prose mt-8 max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:text-blue-600 dark:prose-a:text-cyan-400">
          <div className="not-prose mb-8 flex flex-col gap-3">
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {format(new Date(post.date), "dd MMM yyyy")} · {post.minutesRead}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              {post.title}
            </h1>
            {post.description && (
              <p className="text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">
                {post.description}
              </p>
            )}
            <hr className="mt-2 border-zinc-200 dark:border-white/10" />
          </div>

          <Mdx code={post.content} />
        </article>
      </div>
    </>
  );
}
