"use client";

import { ROUTES } from "@/contants";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ModeToggle } from "../micros/mode-toggle";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 -mx-4 mb-8 border-b border-zinc-200/70 bg-white/75 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 dark:border-white/10 dark:bg-zinc-950/70">
      <div className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Krishnakumar Ganesh - Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 font-mono text-[11px] font-bold text-white transition-transform group-hover:-rotate-6 dark:bg-zinc-100 dark:text-zinc-900">
            KG
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Krishnakumar Ganesh
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-zinc-500 uppercase dark:text-zinc-400">
              Senior Software Engineer
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav className="flex items-center gap-1">
            {ROUTES.map(route => {
              const isActive =
                route.path === "/"
                  ? pathname === "/"
                  : pathname.startsWith(route.path);
              return (
                <Link
                  key={route.path}
                  href={route.path}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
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
