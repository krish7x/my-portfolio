import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";

export const PostCard = ({
  title,
  pubslishedData,
  readDuration,
  link = "/",
}: {
  title?: string;
  pubslishedData?: string;
  readDuration?: string;
  link?: string;
}) => (
  <Link
    href={link}
    prefetch={true}
    className="group block"
  >
    <article className="flex flex-col gap-3 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-cyan-400/30">
      <div className="min-w-0">
        <h2 className="line-clamp-2 text-base font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-blue-600 sm:text-lg dark:text-zinc-50 dark:group-hover:text-cyan-400">
          {title}
        </h2>
        <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {pubslishedData} · {readDuration}
        </p>
      </div>
      <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-all group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white sm:flex dark:border-white/10 dark:text-zinc-400 dark:group-hover:border-cyan-400 dark:group-hover:bg-cyan-400 dark:group-hover:text-zinc-900">
        <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </article>
  </Link>
);
