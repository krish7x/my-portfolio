import { format } from "date-fns";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { HiOutlineExternalLink } from "react-icons/hi";

type Role = {
  role: string;
  employmentType: string;
  start: string;
  end?: string;
  current?: boolean;
};

const parseMonth = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
};

const formatMonth = (value: string) => format(parseMonth(value), "MMM yyyy");

const monthsBetween = (start: string, end?: string) => {
  const startDate = parseMonth(start);
  const endDate = end ? parseMonth(end) : new Date();
  const months =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth()) +
    1;
  return Math.max(1, months);
};

const formatDuration = (months: number) => {
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (remaining) parts.push(`${remaining} ${remaining === 1 ? "mo" : "mos"}`);
  return parts.join(" ") || "1 mo";
};

export const WorkCard = ({
  company,
  logo,
  link,
  location,
  workMode,
  current = false,
  highlight,
  roles,
  isLast = false,
}: {
  company: string;
  logo: StaticImageData;
  link: string;
  location: string;
  workMode: string;
  current?: boolean;
  highlight?: string;
  roles: Role[];
  isLast?: boolean;
}) => {
  const isMultiRole = roles.length > 1;
  const earliestStart = roles.reduce(
    (earliest, role) => (role.start < earliest ? role.start : earliest),
    roles[0].start,
  );
  const latestEnd = roles.some(role => !role.end)
    ? undefined
    : roles.reduce(
        (latest, role) => (role.end && role.end > latest ? role.end : latest),
        roles[0].end!,
      );
  const duration = formatDuration(monthsBetween(earliestStart, latestEnd));
  const periodOf = (role: Role) =>
    `${formatMonth(role.start)} – ${role.end ? formatMonth(role.end) : "Present"}`;

  return (
    <div className={`relative pl-7 sm:pl-10 ${isLast ? "" : "pb-5 sm:pb-6"}`}>
      {/* Timeline dot */}
      <span className="absolute top-6 left-0 flex h-4 w-4 items-center justify-center">
        {current && (
          <span className="absolute h-4 w-4 animate-ping rounded-full bg-blue-500/30" />
        )}
        <span
          className={`relative h-3 w-3 rounded-full border-2 ${
            current
              ? "border-blue-600 bg-blue-600 dark:border-cyan-400 dark:bg-cyan-400"
              : "border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-900"
          }`}
        />
      </span>
      {/* Timeline line */}
      {!isLast && (
        <span className="absolute top-10 bottom-0 left-[7px] w-px bg-gradient-to-b from-zinc-200 via-zinc-200/70 to-zinc-200/30 dark:from-white/15 dark:via-white/10 dark:to-white/5" />
      )}

      <article className="group rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-md sm:p-6 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-cyan-400/30 dark:hover:bg-zinc-900">
        {/* Company header */}
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-white sm:h-10 sm:w-10 dark:border-white/10">
            <Image
              src={logo}
              alt={`${company} logo`}
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-x-3 gap-y-1">
              <Link
                href={link}
                target="__blank"
                className="group/link inline-flex items-start gap-1.5 text-[15px] leading-6 font-semibold tracking-tight text-zinc-900 hover:text-blue-600 sm:text-base dark:text-zinc-50 dark:hover:text-cyan-400"
              >
                <span>{company}</span>
                <HiOutlineExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 dark:text-zinc-500" />
              </Link>

              <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                <span className="rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-zinc-600 dark:bg-white/5 dark:text-zinc-400">
                  {duration}
                </span>
                {current ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Present
                  </span>
                ) : null}
              </div>
            </div>

            <p className="mt-0.5 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
              {location} · {workMode}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:hidden">
              <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap text-zinc-600 dark:bg-white/5 dark:text-zinc-400">
                {duration}
              </span>
              {current ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Present
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {highlight ? (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 sm:mt-4 sm:text-xs dark:bg-cyan-400/10 dark:text-cyan-300">
            <span aria-hidden>🚀</span>
            {highlight}
          </p>
        ) : null}

        {/* Roles */}
        <div className="mt-4 flex flex-col border-t border-zinc-200/70 pt-4 sm:mt-5 sm:pt-5 dark:border-white/10">
          {roles.map((item, inx) => (
            <div
              key={item.role}
              className={`relative ${isMultiRole ? "pl-5 sm:pl-6" : ""} ${
                inx === roles.length - 1 ? "" : "pb-4 sm:pb-5"
              }`}
            >
              {isMultiRole && (
                <>
                  <span className="absolute top-[7px] left-0 h-2 w-2 rounded-full bg-blue-600 ring-4 ring-blue-500/10 dark:bg-cyan-400 dark:ring-cyan-400/10" />
                  {inx !== roles.length - 1 && (
                    <span className="absolute top-[23px] bottom-0 left-[3.5px] w-px bg-gradient-to-b from-zinc-300 via-zinc-200/70 to-zinc-200/30 dark:from-white/20 dark:via-white/10 dark:to-white/5" />
                  )}
                </>
              )}

              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3
                  className={`font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 ${
                    isMultiRole
                      ? "text-sm sm:text-[15px]"
                      : "text-[15px] sm:text-lg"
                  }`}
                >
                  {item.role}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="font-mono text-[11px] font-medium text-zinc-500 sm:text-xs dark:text-zinc-400">
                    {periodOf(item)}
                  </span>
                  {item.current && !current ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Present
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 sm:mt-3">
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                    item.employmentType === "Internship"
                      ? "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300"
                      : "bg-zinc-100 text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
                  }`}
                >
                  {item.employmentType}
                </span>
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
};
