"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types/projects";
import { projectCategories } from "@/config/projects";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const projectImages: Record<string, string> = {
  "1": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=450&fit=crop&q=80",
  "2": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=450&fit=crop&q=80",
  "3": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=450&fit=crop&crop=bottom&q=80",
  "4": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop&q=80",
  "5": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop&crop=top&q=80",
  "6": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=450&fit=crop&crop=center&q=80",
  "7": "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&h=450&fit=crop&q=80",
  "8": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=450&fit=crop&crop=left&q=80",
  "9": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop&crop=right&q=80",
};

const fallbackImg =
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop&q=80";

interface ProjectGalleryProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function ProjectGallery({
  projects,
  onSelectProject,
}: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Filter Tabs */}
      <div
        className="flex gap-2 overflow-x-auto pb-4 mb-8 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-fast whitespace-nowrap",
              activeCategory === cat
                ? "bg-primary text-white shadow-sm"
                : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.button
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={() => onSelectProject(project)}
              className="group text-left bg-white rounded-card shadow-card overflow-hidden hover:shadow-card-hover transition-shadow duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={projectImages[project.id] || fallbackImg}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-normal group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-fast" />
                <div className="absolute top-3 left-3">
                  <Badge>{project.category}</Badge>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold text-neutral-900 mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-400 text-xs mb-2">
                  {project.location}
                </p>
                <p className="text-neutral-700 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="text-center text-neutral-400 py-12">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}