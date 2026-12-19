"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useMemo } from "react";

export const DefaultLayout = ({ children }: { children: ReactNode }) => {
  const path = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const isPostPage = useMemo(() => {
    const arr = path.split("/").filter(Boolean);
    return arr.length === 2 && arr[0] === "posts";
  }, [path]);

  return (
    <div className="flex min-h-screen flex-col">
      {isPostPage && (
        <motion.div
          className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-blue-600 to-cyan-400"
          style={{ scaleX }}
        />
      )}
      {children}
    </div>
  );
};
