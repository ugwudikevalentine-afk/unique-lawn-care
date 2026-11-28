"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, ExternalLink, MapPin, TreePine, Phone, X, ZoomIn } from "lucide-react";
import { businessConfig } from "@/config/business";
import { projectsConfig, ProjectItem } from "@/config/projects";

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <section className="bg-neutral-900 text-white py-14 sm:py-18 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5 text-accent-light" />
              <span>Real Client Job Photos</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
              Our Project Gallery
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300">
              Browse actual jobs completed across Shelby Township, Washington Township, Rochester, and Rochester Hills.
              Tap any photo to view full size.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsConfig.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-card-hover transition-all flex flex-col justify-between group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div>
                  {/* Image Container with Zoom Trigger */}
                  <div className="relative aspect-[4/3] bg-neutral-900 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="px-3 py-1.5 rounded-full bg-neutral-900/80 text-white text-xs font-bold flex items-center gap-1.5 backdrop-blur-sm">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>Tap to View</span>
                      </span>
                    </div>

                    {project.divisionBadge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-primary text-white text-xs font-bold flex items-center gap-1 shadow">
                        <TreePine className="w-3 h-3 text-emerald-400" />
                        <span>{project.divisionBadge}</span>
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-neutral-500 font-semibold mb-1.5">
                      <span className="text-primary font-bold uppercase">{project.category}</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-accent" />
                        {project.location}
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold font-heading text-neutral-900 mb-1.5 leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mb-3">
                      {project.description}
                    </p>
                    <p className="text-xs text-neutral-600 bg-neutral-50 p-2.5 rounded-lg border border-neutral-100">
                      <strong className="text-neutral-900">Job Scope:</strong> {project.scope}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Social Proof CTA */}
          <div className="mt-14 bg-white rounded-xl border border-neutral-200 p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-bold font-heading text-neutral-900">
              See More Job Photos on Google & Facebook
            </h3>
            <p className="text-sm text-neutral-600 mt-2 mb-6">
              Browse our latest tree removals, crane work, and landscaping projects posted directly from the field.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={businessConfig.social.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow"
              >
                <span>View Google Photos</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={businessConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>View Facebook Page</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal on Tap */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center animate-fade-in"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full bg-neutral-950 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-900/80 text-white hover:bg-neutral-800 transition-colors"
              aria-label="Close photo modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-neutral-900">
              <Image
                src={selectedProject.image}
                alt={selectedProject.alt}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-contain"
                priority
              />
            </div>

            {/* Modal Caption */}
            <div className="p-6 bg-neutral-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  {selectedProject.category} • {selectedProject.location}
                </span>
                <h3 className="text-xl font-bold font-heading">{selectedProject.title}</h3>
                <p className="text-sm text-neutral-300 mt-1">{selectedProject.description}</p>
              </div>
              <Link
                href="/contact"
                className="shrink-0 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm text-center"
              >
                Request Similar Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
