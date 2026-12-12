import { ReactNode } from "react";
import clsx from "clsx";
import type { BadgeTone } from "@/app/data/portfolio";

interface CardSlotProps {
  children: ReactNode;
  className?: string;
}

const BADGE_TONE_STYLES: Record<BadgeTone, string> = {
  teal: "bg-sky-500/10 text-sky-200 border-sky-400/20",
  purple: "bg-indigo-500/12 text-indigo-200 border-indigo-400/25",
  orange: "bg-blue-500/12 text-blue-200 border-blue-400/25",
  blue: "bg-blue-500/12 text-sky-200 border-blue-400/25",
  yellow: "bg-slate-800/85 text-slate-200 border-slate-600/50",
  red: "bg-indigo-500/10 text-slate-200 border-indigo-400/20",
  cyan: "bg-sky-500/12 text-sky-200 border-sky-400/25",
  green: "bg-slate-800/80 text-sky-200 border-slate-700/80",
};

export function TechBadge({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: BadgeTone;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-mono font-medium leading-none tracking-tight",
        BADGE_TONE_STYLES[tone]
      )}
    >
      {children}
    </span>
  );
}

const CardTitle = ({ children, className }: CardSlotProps) => {
  return (
    <h3
      className={clsx(
        "flex items-center gap-3 text-lg sm:text-xl font-semibold tracking-tight text-slate-50",
        className
      )}
    >
      {children}
    </h3>
  );
};

const CardHeader = ({ children, className }: CardSlotProps) => {
  return <div className={clsx("space-y-1.5", className)}>{children}</div>;
};

const CardText = ({ children, className }: CardSlotProps) => {
  return (
    <div
      className={clsx(
        "text-sm sm:text-[15px] leading-relaxed text-slate-300/90 space-y-3",
        className
      )}
    >
      {children}
    </div>
  );
};

const CardFooter = ({ children, className }: CardSlotProps) => {
  return (
    <div
      className={clsx(
        "mt-auto pt-4 border-t border-slate-800/85 flex flex-wrap items-center gap-2",
        className
      )}
    >
      {children}
    </div>
  );
};

const ElementCardRoot = ({ children, className }: CardSlotProps) => {
  return (
    <article
      className={clsx(
        "group relative flex flex-col gap-4 rounded-2xl border border-slate-700/60 bg-[#0c1524]/90 p-5 sm:p-6 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.75)] transition-[border-color,transform,box-shadow] duration-200 hover:border-blue-400/40 hover:shadow-[0_16px_44px_-16px_rgba(37,99,235,0.22)]",
        className
      )}
    >
      {children}
    </article>
  );
};

export const ElementCard = Object.assign(ElementCardRoot, {
  CardTitle,
  CardText,
  CardHeader,
  CardFooter,
});
