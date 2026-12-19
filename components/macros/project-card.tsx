import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { HiOutlineExternalLink } from "react-icons/hi";

export const ProjectCard = ({
  src,
  title,
  description,
  link,
  skills,
  showFullDescription = false,
  onReadMore,
  onReadLess,
}: {
  src: StaticImageData;
  title: string;
  description: string;
  skills: string[];
  link: string;
  showFullDescription: boolean;
  onReadMore: () => void;
  onReadLess: () => void;
}) => {
  const isLong = description.length > 160;
  const visibleText = showFullDescription
    ? description
    : description.slice(0, 160);

  return (
    <div className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-lg sm:flex-row sm:gap-5 sm:p-6 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-cyan-400/30">
      <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl border border-zinc-200/70 bg-zinc-100 sm:h-24 sm:w-36 dark:border-white/10 dark:bg-zinc-800">
        <Image
          width={144}
          height={96}
          alt={`${title} preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={src}
          priority
        />
      </div>

      <div className="min-w-0 flex-1">
        <Link
          href={link}
          target="__blank"
          className="group/link inline-flex items-start gap-1.5"
        >
          <h3 className="text-[15px] font-semibold tracking-tight text-zinc-900 sm:text-lg dark:text-zinc-50">
            {title}
          </h3>
          <HiOutlineExternalLink className="mt-1.5 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 dark:text-zinc-500" />
        </Link>

        <p className="mt-2 text-[13px] leading-6 text-zinc-600 sm:text-sm dark:text-zinc-400">
          {visibleText}
          {isLong ? (
            <button
              type="button"
              className="ml-1.5 font-semibold text-blue-600 hover:underline dark:text-cyan-400"
              onClick={() =>
                showFullDescription ? onReadLess() : onReadMore()
              }
            >
              {showFullDescription ? "read less" : "...read more"}
            </button>
          ) : null}
        </p>

        {skills?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
            {skills.map((val, inx) => (
              <span
                key={"project-" + title + "-skill-" + inx}
                className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              >
                {val}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};
