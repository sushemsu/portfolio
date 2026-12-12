import type { ComponentType } from "react";
import { SiTerraform } from "react-icons/si";
import { FaGears } from "react-icons/fa6";
import { FaList, FaLock, FaPeopleArrows } from "react-icons/fa";
import { IoIosPerson, IoIosStats } from "react-icons/io";
import { GrCycle } from "react-icons/gr";
import { AiOutlineCluster } from "react-icons/ai";
import clsx from "clsx";
import { ElementCard, TechBadge } from "@/app/components/card/card";
import {
  CAPABILITIES,
  PROFILE,
  WORKFLOW_STEPS,
  type CapabilityIconKey,
} from "@/app/data/portfolio";

const CAPABILITY_ICONS: Record<
  CapabilityIconKey,
  ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  terraform: SiTerraform,
  orchestration: FaGears,
  team: FaPeopleArrows,
  observability: IoIosStats,
  cicd: GrCycle,
  security: FaLock,
  architecture: AiOutlineCluster,
};

export default function AboutPage() {
  return (
    <div className="space-y-10 sm:space-y-14 animate-fade-in">
      {/* About Me Overview */}
      <section aria-labelledby="about-heading">
        <ElementCard className="p-6 sm:p-8 bg-gradient-to-br from-[#0e192b]/95 to-[#0a1322]/95">
          <ElementCard.CardTitle>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/25 text-sky-300 shrink-0">
              <IoIosPerson className="w-5 h-5" aria-hidden="true" />
            </span>
            <span id="about-heading">About Me</span>
          </ElementCard.CardTitle>

          <ElementCard.CardText className="text-base sm:text-[16px] text-slate-200/95">
            <p>{PROFILE.about}</p>
          </ElementCard.CardText>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-800/90 bg-slate-950/45 px-4 py-3"
              >
                <div className="text-lg sm:text-xl font-bold font-mono text-sky-300 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </ElementCard>
      </section>

      {/* Core Capabilities Grid */}
      <section aria-labelledby="capabilities-heading" className="space-y-5">
        <div className="flex items-end justify-between gap-4 px-1">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400">
              Core Disciplines
            </p>
            <h2
              id="capabilities-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 mt-1"
            >
              How I Build &amp; Operate
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {CAPABILITIES.map((cap) => {
            const Icon = CAPABILITY_ICONS[cap.icon];
            return (
              <ElementCard
                key={cap.id}
                className={clsx(cap.spanFull && "md:col-span-2")}
              >
                <ElementCard.CardTitle>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/12 border border-blue-400/20 text-sky-300 shrink-0 group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="w-4 h-4" aria-hidden={true} />
                  </span>
                  <span>{cap.title}</span>
                </ElementCard.CardTitle>

                <ElementCard.CardText>
                  <p>{cap.summary}</p>
                  {cap.bullets && cap.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {cap.bullets.map((bullet, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400/80 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </ElementCard.CardText>

                {cap.tools && cap.tools.length > 0 && (
                  <ElementCard.CardFooter>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">
                      Tools
                    </span>
                    {cap.tools.map((tool) => (
                      <TechBadge key={tool.name} tone={tool.tone}>
                        {tool.name}
                      </TechBadge>
                    ))}
                  </ElementCard.CardFooter>
                )}
              </ElementCard>
            );
          })}
        </div>
      </section>

      {/* Example New Project Workflow Timeline */}
      <section aria-labelledby="workflow-heading">
        <ElementCard className="p-5 sm:p-8">
          <div className="space-y-1.5">
            <ElementCard.CardTitle>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/25 text-sky-300 shrink-0">
                <FaList className="w-4 h-4" aria-hidden="true" />
              </span>
              <span id="workflow-heading">Example New Project Workflow</span>
            </ElementCard.CardTitle>
            <p className="text-sm text-slate-400 pl-12">
              From initial discovery through architecture, validation, and safe production rollout.
            </p>
          </div>

          <div className="relative mt-4 pt-2">
            {/* Vertical rail: left-aligned on mobile, centered on md+ */}
            <div
              className="absolute top-3 bottom-3 left-[17px] md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-blue-400/60 via-sky-500/30 to-slate-800"
              aria-hidden="true"
            />

            <ol className="space-y-4 sm:space-y-5">
              {WORKFLOW_STEPS.map((item, idx) => {
                const isRight = idx % 2 === 0;
                return (
                  <li
                    key={item.step}
                    className="relative grid grid-cols-[36px_1fr] md:grid-cols-[1fr_44px_1fr] items-start md:items-center gap-3.5 md:gap-5"
                  >
                    {/* Step node */}
                    <div className="relative z-10 col-start-1 md:col-start-2 md:row-start-1 flex items-center justify-center">
                      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#0a1526] border border-blue-400/50 text-sky-300 font-mono text-xs font-semibold shadow-[0_0_16px_rgba(59,130,246,0.22)]">
                        {String(item.step).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Step card — right of rail on mobile, alternating left/right on md+ */}
                    <div
                      className={clsx(
                        "col-start-2 md:row-start-1",
                        isRight ? "md:col-start-3" : "md:col-start-1"
                      )}
                    >
                      <div className="rounded-xl border border-slate-800/90 bg-slate-950/55 px-4 py-3 transition-colors hover:border-blue-400/35">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
                          {item.phase}
                        </span>
                        <p className="text-sm text-slate-200 mt-0.5 leading-snug">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </ElementCard>
      </section>
    </div>
  );
}
