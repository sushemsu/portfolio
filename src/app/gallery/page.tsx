import type { Metadata } from "next";
import Link from "next/link";
import { ElementCard } from "@/app/components/card/card";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Project gallery and architecture diagrams — coming soon.",
};

export default function GalleryPage() {
  return (
    <div className="animate-fade-in">
      <ElementCard className="p-8 sm:p-10 text-center items-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-blue-500/12 text-sky-300 border border-blue-400/25">
          In Progress
        </span>
        <ElementCard.CardTitle className="justify-center text-2xl">
          Gallery Coming Soon
        </ElementCard.CardTitle>
        <ElementCard.CardText className="max-w-md">
          <p>
            Architecture diagrams, infrastructure snapshots, and project showcases
            will be published here soon.
          </p>
        </ElementCard.CardText>
        <Link
          href="/"
          className="mt-2 inline-flex items-center justify-center min-h-[42px] px-5 rounded-full bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 transition-colors"
        >
          Back to About
        </Link>
      </ElementCard>
    </div>
  );
}
