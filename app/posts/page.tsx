import { PostCard } from "@/components/macros/post-card";
import { getAllPosts } from "@/lib/posts";
import { format } from "date-fns";

export default function PostsPage() {
  const posts = getAllPosts().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <div className="flex flex-col gap-8 pb-4">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-cyan-400">
          WRITING
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Posts
        </h1>
        <p className="max-w-xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          Notes on engineering, tooling and the things I learn while building
          software.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {posts.map(post => (
          <PostCard
            key={post.slugAsParams}
            title={post.title}
            pubslishedData={format(new Date(post.date), "dd MMM yyyy")}
            readDuration={post.minutesRead}
            link={post.slug}
          />
        ))}
      </div>
    </div>
  );
}
