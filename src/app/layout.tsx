import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TopNavBar } from "@/app/components/topnav/navbar";
import { ProfilePicture } from "@/app/components/ppic/ppic";
import { PROFILE } from "@/app/data/portfolio";

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Portfolio of Nicholas Strange, Senior DevOps Engineer specializing in Platform Engineering, Cloud Infrastructure, IaC, CI/CD, Observability, and DevSecOps.",
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Senior DevOps Engineer specializing in scalable, reliable, and secure cloud-native infrastructure.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070d18",
  width: "device-width",
  initialScale: 1,
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-ambient-glow text-slate-100 selection:bg-blue-500/35`}
      >
        {/* Subtle decorative dot grid fixed behind content */}
        <div
          className="fixed inset-0 bg-grid-pattern opacity-35 pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 min-h-dvh flex flex-col">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col">
            <ProfilePicture />
            <TopNavBar />
            <main className="flex-1 pt-5 pb-16 sm:pt-7 sm:pb-24">
              {children}
            </main>
          </div>

          <footer className="border-t border-slate-800/80 bg-[#060b14]/75">
            <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
              <p>
                &copy; {new Date().getFullYear()} {PROFILE.name}. Built with Next.js &amp; Tailwind CSS.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.mailto}
                  className="hover:text-sky-300 transition-colors"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-300 transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
