import { SOCIAL } from "@/contants";
import Link from "next/link";
import { HiOutlineMail } from "react-icons/hi";

export default function Social() {
  return (
    <>
      {/* left rail */}
      <div className="fixed right-auto bottom-6 left-6 z-30 hidden xl:flex xl:flex-col xl:items-center xl:gap-4">
        {SOCIAL.map(({ Icon, link }, index) => (
          <Link
            key={"social-links-" + index}
            href={link}
            target="__blank"
            aria-label={"social-links-" + index}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-500 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-cyan-400/40 dark:hover:text-cyan-400"
          >
            <Icon size={16} />
          </Link>
        ))}
        <span className="mt-1 h-14 w-px bg-gradient-to-b from-zinc-300 to-transparent dark:from-white/20" />
      </div>

      {/* right rail */}
      <div className="fixed right-6 bottom-6 left-auto z-30 hidden xl:flex xl:flex-col xl:items-center xl:gap-4">
        <Link
          href="mailto:krishnakumar99g@gmail.com"
          aria-label="Email krishnakumar99g@gmail.com"
          className="group flex flex-col items-center gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-500 shadow-sm backdrop-blur transition-all group-hover:-translate-y-0.5 group-hover:border-blue-300 group-hover:text-blue-600 group-hover:shadow-md dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-400 dark:group-hover:border-cyan-400/40 dark:group-hover:text-cyan-400">
            <HiOutlineMail size={16} />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-zinc-500 transition-colors vertical-rl group-hover:text-blue-600 dark:text-zinc-400 dark:group-hover:text-cyan-400">
            krishnakumar99g@gmail.com
          </span>
        </Link>
        <span className="h-14 w-px bg-gradient-to-b from-zinc-300 to-transparent dark:from-white/20" />
      </div>
    </>
  );
}
