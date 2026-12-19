import { HiOutlineAcademicCap } from "react-icons/hi";

type Degree = {
  yrsOfStudies: string;
  designation: string;
  level: string;
};

export const EducationCard = ({
  institutionName,
  location,
  period,
  degrees,
}: {
  institutionName: string;
  location: string;
  period: string;
  degrees: Degree[];
}) => (
  <div className="flex w-full flex-col gap-5 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm transition-all hover:border-blue-200 hover:shadow-md sm:p-6 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-cyan-400/30">
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-cyan-400/10 dark:text-cyan-300">
          <HiOutlineAcademicCap className="h-5 w-5" />
        </span>
        <div className="flex flex-col gap-0.5">
          <h3 className="text-sm leading-5 font-semibold tracking-tight text-zinc-900 sm:text-base dark:text-zinc-50">
            {institutionName}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{location}</p>
        </div>
      </div>
      {degrees.length > 1 ? (
        <span className="shrink-0 rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-zinc-600 dark:bg-white/5 dark:text-zinc-400">
          {period}
        </span>
      ) : null}
    </div>

    <div className={`grid gap-3 ${degrees.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {degrees.map(degree => (
        <div
          key={degree.designation}
          className="flex flex-col gap-1.5 rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-white/5 dark:bg-white/[0.03]"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold tracking-wide text-blue-600 uppercase dark:text-cyan-400">
              {degree.level}
            </span>
            <span className="font-mono text-xs font-medium whitespace-nowrap text-zinc-500 dark:text-zinc-400">
              {degree.yrsOfStudies}
            </span>
          </div>
          <p className="text-sm leading-5 font-medium text-zinc-800 dark:text-zinc-200">
            {degree.designation}
          </p>
        </div>
      ))}
    </div>
  </div>
);
