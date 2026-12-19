import { FC } from "react";

interface Props {
  text: string;
  waveAnimation?: boolean;
  className?: string;
}

const WavyText: FC<Props> = ({ text, waveAnimation, className }) => {
  const words = text.split(" ");

  return (
    <h1
      className={`flex flex-wrap items-baseline gap-x-[0.25em] ${className ?? ""}`}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-flex animate-fade-up items-baseline whitespace-nowrap motion-reduce:animate-none"
          style={{ animationDelay: `${wordIndex * 55}ms` }}
        >
          {word}
          {wordIndex === words.length - 1 && waveAnimation ? (
            <span className="ml-1.5 inline-block animate-wave motion-reduce:animate-none">
              👋
            </span>
          ) : null}
        </span>
      ))}
    </h1>
  );
};

export default WavyText;
