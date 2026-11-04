"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";
import { projects } from "@/config/projects";

const defaultProjectImages: Record<string, string> = {
  "1": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
  "2": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
  "3": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=1200&q=80",
};

export function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
            Our Work
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
            Recent Landscaping Projects
          </h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            A selection of completed projects across Raleigh, Durham, Cary, and Chapel Hill.
          </p>
        </AnimateOnScroll>

        <StaggerChildren className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((p) => {
            const imageSrc = defaultProjectImages[p.id] || "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80";

            return (
              <div
                key={p.id}
                className="bg-neutral-50 dark:bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-card dark:shadow-none hover:shadow-card-hover transition-all flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={imageSrc}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold bg-white/90 dark:bg-neutral-900/90 text-neutral-900 dark:text-white rounded-full shadow-sm">
                    {p.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                      <MapPin className="w-3.5 h-3.5 text-primary dark:text-primary-light" />
                      <span>{p.location}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-heading font-bold text-neutral-900 dark:text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 line-clamp-2">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary dark:text-primary-light hover:text-primary-dark transition-colors"
                    >
                      <span>View Project Gallery</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </StaggerChildren>

        <AnimateOnScroll delay={0.3} className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg shadow-sm transition-all"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  );
}