import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Contact } from "@/app/components/contact/contact";
import { PROFILE } from "@/app/data/portfolio";

export function ProfilePicture() {
  return (
    <header className="relative pt-8 pb-5 sm:pt-12 sm:pb-6">
      <div className="rounded-3xl border border-blue-400/15 bg-[#0c1524]/90 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.75)] p-5 sm:p-7 md:p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-7">
          {/* Portrait with subtle cobalt-sky ring */}
          <div className="relative shrink-0">
            <div
              className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-500/45 via-sky-400/20 to-indigo-400/35 blur-sm opacity-75"
              aria-hidden="true"
            />
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-blue-400/75 via-slate-700 to-sky-400/60 shadow-xl">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900">
                <Image
                  src="/ppic.jpg"
                  alt={PROFILE.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Identity & Actions */}
          <div className="flex-1 min-w-0 text-center sm:text-left space-y-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-blue-500/12 text-sky-300 border border-blue-400/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                  {PROFILE.role}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <FaMapMarkerAlt className="w-3 h-3 text-sky-400/80" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
                {PROFILE.name}
              </h1>

              <p className="text-sm sm:text-base text-slate-300/90 font-normal">
                {PROFILE.tagline}
              </p>
            </div>

            <div className="pt-1">
              <Contact />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
