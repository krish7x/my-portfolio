"use client";

import { ROUTES } from "@/contants";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ModeToggle } from "../micros/mode-toggle";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 -mx-4 mb-6 border-b border-zinc-200/70 bg-white/90 px-4 backdrop-blur-xl sm:-mx-6 sm:mb-8 sm:px-6 dark:border-white/10 dark:bg-zinc-950/85">
      <div className="flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-4">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 sm:gap-2.5"
          aria-label="Krishnakumar Ganesh - Home"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 font-mono text-[11px] font-bold text-white transition-transform group-hover:-rotate-6 dark:bg-zinc-100 dark:text-zinc-900">
            KG
          </span>
          <span className="hidden min-w-0 flex-col leading-none sm:flex">
            <span className="truncate text-[13px] font-semibold tracking-tight text-zinc-900 sm:text-sm dark:text-zinc-50">
              Krishnakumar Ganesh
            </span>
            <span className="mt-1 font-mono text-[8px] tracking-[0.08em] whitespace-nowrap text-zinc-500 uppercase sm:text-[10px] sm:tracking-[0.12em] dark:text-zinc-400">
              Senior Software Engineer
            </span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-3 sm:gap-2">
          <nav className="flex items-center gap-0.5 sm:gap-1">
            {ROUTES.map(route => {
              const isActive =
                route.path === "/"
                  ? pathname === "/"
                  : pathname.startsWith(route.path);
              return (
                <Link
                  key={route.path}
                  href={route.path}
                  prefetch={true}
                  className={`rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors sm:px-3 sm:text-sm ${
                    isActive
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100"
                  }`}
                >
                  {route.text}
                </Link>
              );
            })}
          </nav>
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
