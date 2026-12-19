import { HTMLMotionProps, Variants, motion } from "framer-motion";
import { FC } from "react";

interface Props extends HTMLMotionProps<"div"> {
  text: string;
  delay?: number;
  replay: boolean;
  duration?: number;
  waveAnimation?: boolean;
}

const WavyText: FC<Props> = ({
  text,
  delay = 0,
  duration = 0.05,
  replay,
  waveAnimation,
  className,
  ...props
}: Props) => {
  const words = text.split(" ");

  const container: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: (i: number = 1) => ({
      opacity: 1,
      transition: { staggerChildren: duration, delayChildren: i * delay },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
        duration: 0.5,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  };

  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate={replay ? "visible" : "hidden"}
      className={`flex flex-wrap items-baseline gap-x-[0.25em] ${className ?? ""}`}
      {...props}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-flex whitespace-nowrap"
        >
          {Array.from(word).map((letter, letterIndex) => (
            <motion.span
              key={letterIndex}
              variants={child}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
          {wordIndex === words.length - 1 && waveAnimation ? (
            <motion.span
              variants={child}
              className="ml-1.5 inline-block"
            >
              <span className="inline-block animate-wave motion-reduce:animate-none">
                👋
              </span>
            </motion.span>
          ) : null}
        </span>
      ))}
    </motion.h1>
  );
};

export default WavyText;
