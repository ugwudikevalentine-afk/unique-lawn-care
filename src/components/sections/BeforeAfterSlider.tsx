import React from "react";
import { Camera } from "lucide-react";
import Link from "next/link";

export function BeforeAfterSlider() {
  return (
    <section className="py-12 bg-neutral-50 border-y border-neutral-200 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-2">
          <Camera className="w-4 h-4" />
          <span>Real Project Photos</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900">
          Our Work Across Macomb & Oakland County
        </h2>
        <p className="mt-2 text-neutral-600 text-sm max-w-xl mx-auto">
          Explore our tree removal, landscaping, and property maintenance projects.
        </p>
        <div className="mt-6">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow transition-colors"
          >
            View Projects Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
