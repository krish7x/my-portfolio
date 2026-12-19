"use client";

import WavyText from "@/components/animations/wavy-text";
import { EducationCard } from "@/components/macros/education-card";
import { ProjectCard } from "@/components/macros/project-card";
import Social from "@/components/macros/social";
import Skills from "@/components/macros/skills";
import { WorkCard } from "@/components/macros/work-card";
import { MotionDiv, SectionHeading } from "@/components/micros";
import {
  EDUCATION,
  EXPERIENCE_SUMMARY,
  PROJECTS,
  WORK_EXPERIENCE,
} from "@/contants";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [readMore, setReadMore] = useState<number[]>([]);

  return (
    <>
      {/* Hero section */}
      <section className="flex flex-col gap-4 sm:gap-5">
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-sm dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {EXPERIENCE_SUMMARY.location}
            </div>

            <WavyText
              text="Hi, I am Krishnakumar Ganesh"
              replay={true}
              className="text-[26px] leading-[1.2] font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50"
              waveAnimation
            />
          </div>

          <div className="relative hidden shrink-0 sm:block">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 opacity-20 blur-lg" />
            <Image
              src="/avatar.jpg"
              alt="Krishnakumar Ganesh"
              width={104}
              height={104}
              priority
              className="relative h-24 w-24 rounded-2xl border border-zinc-200 object-cover shadow-lg dark:border-white/10"
            />
          </div>
        </div>

        <p className="max-w-2xl text-[15px] leading-7 text-zinc-600 sm:text-base dark:text-zinc-400">
          A caffeine-powered{" "}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            software engineer
          </span>{" "}
          with{" "}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            {EXPERIENCE_SUMMARY.yearsOfExperience} years
          </span>{" "}
          of experience working in product companies across{" "}
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            banking, fintech, travel, and e-commerce
          </span>{" "}
          domains. I love solving real-world problems with clean, simple and
          optimized solutions. When I&apos;m not coding, you&apos;ll catch me
          sipping coffee, binge-watching{" "}
          <span className="font-medium text-zinc-800 italic dark:text-zinc-200">
            &quot;Mr. Robot or Silicon Valley&quot;
          </span>
          , and dreaming up the next big thing.
        </p>
      </section>

      {/* Body section */}
      <div className="mt-8 flex flex-col gap-10 sm:mt-10 sm:gap-14">
        {/* Work Experience */}
        <section
          id="experience"
          className="flex flex-col gap-6 sm:gap-8"
        >
          <SectionHeading
            index="01"
            title="Experience"
            description="A timeline of roles across banking, fintech, travel and e-commerce."
          />
          <div className="flex flex-col">
            {WORK_EXPERIENCE.map((val, inx) => (
              <MotionDiv
                key={"work-experience-card-" + val.company + inx}
                index={inx}
              >
                <WorkCard
                  {...val}
                  isLast={inx === WORK_EXPERIENCE.length - 1}
                />
              </MotionDiv>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="flex flex-col gap-6 sm:gap-8">
          <SectionHeading
            index="02"
            title="Education"
            description="The academic foundations behind the code."
          />
          <div className="flex flex-col gap-5 sm:gap-6">
            {EDUCATION.map((val, inx) => (
              <MotionDiv
                key={"education-card-" + inx}
                index={inx}
              >
                <EducationCard {...val} />
              </MotionDiv>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="flex flex-col gap-6 sm:gap-8">
          <SectionHeading
            index="03"
            title="Projects"
            description="Things I have built for fun, learning and hackathons."
          />
          <div className="flex flex-col gap-5 sm:gap-6">
            {PROJECTS.map((val, inx) => (
              <MotionDiv
                key={"projects-card-" + inx}
                index={inx}
              >
                <ProjectCard
                  {...val}
                  onReadMore={() => setReadMore([...readMore, inx])}
                  onReadLess={() =>
                    setReadMore(readMore.filter(item => item !== inx))
                  }
                  showFullDescription={readMore.includes(inx)}
                />
              </MotionDiv>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="flex flex-col gap-6 sm:gap-8">
          <SectionHeading
            index="04"
            title="Skills"
            description="Tools and technologies I reach for while building products."
          />
          <Skills />
        </section>
      </div>

      <Social />
    </>
  );
}
