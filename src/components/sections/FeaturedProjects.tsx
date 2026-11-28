import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, TreePine } from "lucide-react";
import { projectsConfig } from "@/config/projects";
import { Project } from "@/types/projects";

export function FeaturedProjects() {
  const featured = projectsConfig.filter((p: Project) => p.featured).slice(0, 3);

  return (
    <section className="py-14 sm:py-18 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Local Work</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 mt-1">
              Recent Work in Macomb County
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-bold text-primary hover:text-primary-dark inline-flex items-center gap-1"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project: Project) => (
            <div
              key={project.id}
              className="bg-neutral-50 rounded-xl border border-neutral-200 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div className="relative aspect-video bg-neutral-900">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                {project.divisionBadge && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-primary text-white text-[10px] font-bold flex items-center gap-1">
                    <TreePine className="w-3 h-3 text-emerald-400" />
                    <span>{project.divisionBadge}</span>
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                  <span className="font-bold text-primary uppercase">{project.category}</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-accent" />
                    {project.location}
                  </span>
                </div>
                <h3 className="text-base font-bold font-heading text-neutral-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-neutral-700 line-clamp-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
