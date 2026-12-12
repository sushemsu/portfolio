import type { Metadata } from "next";
import { ExperienceCard } from "@/app/components/experience/expcard";
import { EXPERIENCE } from "@/app/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career history of Nicholas Strange — Senior DevOps Engineer, Site Reliability Engineer, and Systems Administrator.",
};

export default function ExperiencePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400">
            Career Timeline
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 mt-1">
            Professional Experience
          </h2>
        </div>
        <p className="text-xs sm:text-sm font-mono text-slate-400">
          {EXPERIENCE.length} Roles · 2010 – 2025
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative">
        {/* Continuous timeline rail */}
        <div
          className="hidden sm:block absolute top-6 bottom-6 left-[11px] w-px bg-gradient-to-b from-blue-400/70 via-blue-500/30 to-slate-800"
          aria-hidden="true"
        />

        <ol className="space-y-5 sm:space-y-6">
          {EXPERIENCE.map((job, index) => {
            const isLatest = index === 0;
            return (
              <li
                key={`${job.company}-${job.dates}`}
                className="relative sm:pl-9"
              >
                {/* Milestone node on sm+ */}
                <span
                  aria-hidden="true"
                  className={
                    isLatest
                      ? "hidden sm:flex absolute left-0 top-7 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400 items-center justify-center shadow-[0_0_18px_rgba(59,130,246,0.45)]"
                      : "hidden sm:flex absolute left-[3px] top-7 w-[18px] h-[18px] rounded-full bg-[#0a1526] border-2 border-blue-400/60 items-center justify-center"
                  }
                >
                  {isLatest && (
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                  )}
                </span>

                <ExperienceCard job={job} isLatest={isLatest} />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
