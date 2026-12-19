"use client";

import { pacifico } from "@/app/fonts";
import { SOCIAL } from "@/contants";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-zinc-200/70 pt-6 pb-6 sm:mt-14 sm:pb-8 dark:border-white/10">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-3 sm:hidden">
          {SOCIAL.map(({ Icon, link }, index) => (
            <Link
              key={"social-links-" + index}
              href={link}
              target="__blank"
              aria-label={"social-links-" + index}
              className="text-zinc-500 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-cyan-400"
            >
              <Icon size={18} />
            </Link>
          ))}
        </div>

        <p className="text-center text-xs text-zinc-500 sm:text-sm dark:text-zinc-400">
          Made with ❤️ by{" "}
          <span
            className={`inline-block text-base leading-none font-normal text-zinc-800 sm:text-lg dark:text-zinc-200 ${pacifico.className}`}
          >
            Krish
          </span>
        </p>
      </div>
    </footer>
  );
}
