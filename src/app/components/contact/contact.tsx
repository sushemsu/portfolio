"use client";

import { useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { RiCheckLine, RiFileCopyLine, RiMailLine } from "react-icons/ri";
import { PROFILE } from "@/app/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.mailto;
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
      <a
        href={PROFILE.mailto}
        className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-full bg-blue-600 text-white font-semibold text-sm shadow-[0_0_24px_rgba(37,99,235,0.32)] hover:bg-blue-500 active:scale-[0.98] transition-[background-color,transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
      >
        <RiMailLine className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Email Me</span>
      </a>

      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-full bg-slate-900/80 text-sky-200 border border-blue-400/25 font-medium text-sm hover:bg-blue-950/70 hover:border-blue-400/50 hover:text-white active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
      >
        <FaLinkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>LinkedIn</span>
      </a>

      <button
        type="button"
        onClick={handleCopyEmail}
        aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
        className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 rounded-full bg-slate-900/60 text-slate-300 border border-slate-700/70 font-mono text-xs hover:bg-slate-800/80 hover:text-sky-200 hover:border-blue-400/35 active:scale-[0.98] transition-[background-color,border-color,color,transform] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
      >
        {copied ? (
          <>
            <RiCheckLine className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
            <span className="text-sky-300">Copied!</span>
          </>
        ) : (
          <>
            <RiFileCopyLine className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span>{PROFILE.email}</span>
          </>
        )}
      </button>
    </div>
  );
}
