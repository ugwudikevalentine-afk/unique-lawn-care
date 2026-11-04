"use client";
import { useState } from "react";
import Image from "next/image";
import { MapPin, Eye } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";
import { CTABanner } from "@/components/sections/CTABanner";
import { projects, projectCategories } from "@/config/projects";
import { Project } from "@/types/projects";
import { ProjectDetailModal } from "@/components/sections/ProjectDetailModal";

const fallbackUnsplashImages = [
  "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=1200&q=80",
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors">
      {/* Header */}
      <section className="bg-primary-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold">
              Our Work Portfolio
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Explore completed landscaping, lawn care, and garden bed transformations across the Raleigh-Durham area.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-14">
            {projectCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((p, idx) => {
              const imgSrc = fallbackUnsplashImages[idx % fallbackUnsplashImages.length];

              return (
                <div
                  key={p.id}
                  onClick={() => setActiveProject(p)}
                  className="group cursor-pointer bg-neutral-50 dark:bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-card dark:shadow-none hover:shadow-card-hover transition-all flex flex-col"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={imgSrc}
                      alt={p.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold bg-white/90 dark:bg-neutral-900/90 text-neutral-900 dark:text-white rounded-full shadow-sm">
                      {p.category}
                    </span>
                    <div className="absolute inset-0 bg-primary-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-4 py-2 bg-white text-neutral-900 text-xs font-bold rounded-lg shadow-md flex items-center gap-2">
                        <Eye className="w-4 h-4 text-primary" />
                        View Details
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                        <MapPin className="w-3.5 h-3.5 text-primary dark:text-primary-light" />
                        <span>{p.location}</span>
                      </div>
                      <h2 className="mt-2 text-xl font-heading font-bold text-neutral-900 dark:text-white">
                        {p.title}
                      </h2>
                      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 line-clamp-2">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Modal */}
      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      {/* CTA Banner */}
      <CTABanner />
    </div>
  );
}