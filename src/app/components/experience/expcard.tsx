import { FaCalendarAlt, FaGlobeAmericas, FaMapMarkerAlt } from "react-icons/fa";
import type { ExperienceItem } from "@/app/data/portfolio";

interface ExperienceCardProps {
  job: ExperienceItem;
  isLatest?: boolean;
}

export function ExperienceCard({ job, isLatest = false }: ExperienceCardProps) {
  return (
    <article className="group relative rounded-2xl border border-slate-700/60 bg-[#0c1524]/90 p-5 sm:p-6 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.75)] transition-[border-color,box-shadow] duration-200 hover:border-blue-400/40 hover:shadow-[0_16px_44px_-16px_rgba(37,99,235,0.2)]">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 sm:gap-4 pb-4 border-b border-slate-800/85">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-sky-300">
              {job.company}
            </h3>
            {isLatest && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-blue-500/15 text-sky-200 border border-blue-400/30">
                Most Recent
              </span>
            )}
          </div>
          <p className="text-base sm:text-lg font-medium text-slate-100">
            {job.title}
          </p>
        </div>

        {/* Date & location metadata */}
        <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 shrink-0 text-xs font-mono text-slate-300">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700/70 text-slate-200">
            <FaCalendarAlt className="w-3 h-3 text-blue-400 shrink-0" aria-hidden="true" />
            {job.dates}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/70 border border-slate-800 text-slate-400">
            {job.isRemote ? (
              <FaGlobeAmericas className="w-3 h-3 text-sky-400 shrink-0" aria-hidden="true" />
            ) : (
              <FaMapMarkerAlt className="w-3 h-3 text-blue-400/80 shrink-0" aria-hidden="true" />
            )}
            {job.location}
          </span>
        </div>
      </div>

      {/* Highlights */}
      <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-300/90">
        {job.highlights.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span
              className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400/80 shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Role focus tags */}
      {job.tags && job.tags.length > 0 && (
        <div className="mt-5 pt-4 border-t border-slate-800/75 flex flex-wrap gap-1.5">
          {job.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-950/55 border border-blue-400/20 text-sky-200/90 font-mono text-[11px] leading-none"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
