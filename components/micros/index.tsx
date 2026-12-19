import { motion } from "framer-motion";
import { ReactNode } from "react";

export const SectionHeading = ({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description?: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.45 },
      }}
      viewport={{ once: true, margin: "-80px" }}
      className="flex flex-col gap-1.5 sm:gap-2"
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-blue-600 sm:text-xs dark:text-cyan-400">
          {index}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-zinc-300 to-transparent dark:from-white/15" />
      </div>
      <div className="flex flex-col gap-1 sm:gap-1.5">
        <h2 className="text-[22px] font-semibold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50">
          {title}
        </h2>
        {description ? (
          <p className="max-w-xl text-[13px] leading-5 text-zinc-500 sm:text-sm sm:leading-6 dark:text-zinc-400">
            {description}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
};

export const Heading = ({ text }: { text: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{
        opacity: 1,
        x: 0,
        transition: { duration: 0.45 },
      }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {text}
      </h2>
    </motion.div>
  );
};

export const SubHeading = ({ text }: { text: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{
        opacity: 1,
        x: 0,
        transition: { duration: 0.45 },
      }}
      viewport={{ once: true }}
    >
      <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-zinc-500 uppercase dark:text-zinc-400">
        {text}
      </h3>
    </motion.div>
  );
};

export const WorkCardDivider = () => (
  <div className="ml-5 h-14 w-px bg-zinc-200 dark:bg-white/10" />
);

export const EducationCardDivider = () => (
  <div className="absolute top-full right-1/2 h-12 w-2 bg-blue-600 dark:bg-cyan-400" />
);

export const MotionDiv = ({
  children,
  index = 0,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) => (
  <motion.div
    initial={{
      opacity: 0,
      y: 20,
    }}
    className={`relative ${className}`}
    whileInView={{
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
      },
    }}
    viewport={{ once: true, margin: "-60px" }}
  >
    {children}
  </motion.div>
);

export const Highlight = ({
  children,
  isHeading,
}: {
  children: ReactNode;
  isHeading?: boolean;
}) => (
  <span
    className={`rounded-md bg-blue-50 px-[calc(6px)] py-1 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300 ${
      isHeading ? "text-lg font-bold" : "text-sm font-semibold"
    }`}
  >
    {children}
  </span>
);
