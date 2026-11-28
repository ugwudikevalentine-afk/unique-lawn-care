import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Camera, ExternalLink, MapPin, TreePine, Phone } from "lucide-react";
import { businessConfig } from "@/config/business";
import { projectsConfig } from "@/config/projects";

export const metadata: Metadata = {
  title: `Recent Projects & Work Gallery | ${businessConfig.name}`,
  description: `Real tree removal, landscaping, and snow management work by ${businessConfig.name} and Unique Tree Experts across Shelby Township, MI.`,
};

export default function ProjectsPage() {
  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <section className="bg-neutral-900 text-white py-14 sm:py-18 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5 text-accent-light" />
              <span>Local Macomb County Work</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
              Our Project Portfolio
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300">
              We showcase only real jobs completed by our crew in Shelby Township, Washington Township, Rochester, and Rochester Hills.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsConfig.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Explicit Real-Photo Placeholder Box (No Stock Photos) */}
                  <div className="aspect-video bg-neutral-100 border-b border-neutral-200 flex flex-col items-center justify-center p-6 text-center relative">
                    <Camera className="w-10 h-10 text-neutral-400 mb-2" />
                    <span className="px-3 py-1 rounded bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wide">
                      Replace with real photo
                    </span>
                    <p className="text-xs text-neutral-500 mt-2 max-w-xs">
                      Place client&apos;s real Google/Facebook job photo at:{" "}
                      <code className="text-neutral-700 font-mono bg-white px-1 py-0.5 rounded border">
                        /public{project.images[0]}
                      </code>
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

                    <h2 className="text-xl font-bold font-heading text-neutral-900 mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-neutral-700 mb-4">{project.description}</p>
                    <p className="text-xs text-neutral-600 bg-neutral-50 p-3 rounded-lg border border-neutral-200">
                      <strong className="text-neutral-900">Job Scope:</strong> {project.scope}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Links to Live Google & Facebook Photo Feeds */}
          <div className="mt-12 bg-white rounded-xl border border-neutral-200 p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-bold font-heading text-neutral-900">
              See More Real Job Photos on Google & Facebook
            </h3>
            <p className="text-sm text-neutral-600 mt-2 mb-6">
              Browse our latest tree removals, crane work, and landscaping projects posted directly from the field.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={businessConfig.social.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>View Photos on Google</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={businessConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>View Photos on Facebook</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
