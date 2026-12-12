"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CgProfile } from "react-icons/cg";
import { FaRegFolder } from "react-icons/fa6";
import clsx from "clsx";

const links = [
  { name: "About", href: "/", icon: CgProfile },
  { name: "Experience", href: "/experience", icon: FaRegFolder },
];

export function TopNavBar() {
  const pathname = usePathname();

  return (
    <div className="sticky top-3 z-40 flex justify-center py-2">
      <nav
        aria-label="Primary"
        className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#0a1322]/85 backdrop-blur-md border border-blue-400/20 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)]"
      >
        {links.map((link) => {
          const Icon = link.icon;
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={clsx(
                "inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[124px] sm:min-w-[144px] px-5 rounded-full text-sm font-medium transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300",
                isActive
                  ? "bg-blue-600 text-white font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/75"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
