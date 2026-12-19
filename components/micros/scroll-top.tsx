"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BiChevronUp } from "react-icons/bi";

export function ScrollTop() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (pathname === "/" || !show) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed right-5 bottom-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-lg transition-all hover:-translate-y-0.5 hover:border-zinc-300 md:right-8 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/20"
    >
      <BiChevronUp
        size={22}
        className="translate-y-[1px]"
      />
    </button>
  );
}
