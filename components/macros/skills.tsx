import { SKILLS } from "@/contants";
import { motion } from "framer-motion";
import Image from "next/image";

import { SubHeading } from "../micros";

export default function Skills() {
  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {SKILLS.map(({ heading, skills }, inx) => (
        <div
          key={"skill-" + inx}
          className="flex flex-col gap-2.5 sm:gap-3"
        >
          <SubHeading text={heading} />
          <div className="flex flex-wrap gap-2">
            {skills.map((val, idx) => (
              <motion.div
                key={val.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.3, delay: idx * 0.03 },
                }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white px-2.5 py-1.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:px-3 sm:py-2 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-cyan-400/30">
                  {val?.icon ? (
                    <val.icon
                      size={18}
                      className="text-zinc-800 dark:text-zinc-200"
                    />
                  ) : (
                    <Image
                      src={val.src}
                      height={18}
                      width={18}
                      alt={val.name}
                      style={{ width: "auto", height: "18px" }}
                    />
                  )}
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {val.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
