"use client";

import React, { useState } from "react";
import { Camera, MapPin, TreePine } from "lucide-react";
import { projectsConfig, projectCategories } from "@/config/projects";
import { Project } from "@/types/projects";

export function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((project: Project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm"
          >
            <div className="aspect-video bg-neutral-100 border-b border-neutral-200 flex flex-col items-center justify-center p-6 text-center relative">
              <Camera className="w-10 h-10 text-neutral-400 mb-2" />
              <span className="px-3 py-1 rounded bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wide">
                Replace with real photo
              </span>
              <p className="text-xs text-neutral-500 mt-2">
                <code>/public{project.images[0]}</code>
              </p>
              {project.divisionBadge && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-primary text-white text-xs font-bold flex items-center gap-1">
                  <TreePine className="w-3 h-3 text-accent-light" />
                  <span>{project.divisionBadge}</span>
                </span>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-neutral-500 font-semibold mb-2">
                <span className="text-primary font-bold uppercase">{project.category}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  {project.location}
                </span>
              </div>
              <h3 className="text-xl font-bold font-heading text-neutral-900 mb-2">{project.title}</h3>
              <p className="text-sm text-neutral-700 mb-4">{project.description}</p>
              <p className="text-xs text-neutral-600 bg-neutral-50 p-3 rounded-lg border border-neutral-200">
                <strong className="text-neutral-900">Job Scope:</strong> {project.scope}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}