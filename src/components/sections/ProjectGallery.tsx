"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, TreePine } from "lucide-react";
import { projectsConfig, projectCategories } from "@/config/projects";
import { Project } from "@/types/projects";

export function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? projectsConfig
      : projectsConfig.filter((p: Project) => p.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {projectCategories.map((cat: string) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeCategory === cat
                ? "bg-primary text-white shadow-sm"
                : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project: Project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] bg-neutral-900">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              {project.divisionBadge && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-primary text-white text-xs font-bold flex items-center gap-1 shadow">
                  <TreePine className="w-3 h-3 text-emerald-400" />
                  <span>{project.divisionBadge}</span>
                </span>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-neutral-500 font-semibold mb-2">
                <span className="text-primary font-bold uppercase">{project.category}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  {project.location}
                </span>
              </div>
              <h3 className="text-lg font-bold font-heading text-neutral-900 mb-2">{project.title}</h3>
              <p className="text-xs sm:text-sm text-neutral-700 mb-3">{project.description}</p>
              <p className="text-xs text-neutral-600 bg-neutral-50 p-2.5 rounded-lg border border-neutral-200">
                <strong className="text-neutral-900">Job Scope:</strong> {project.scope}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
