import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Calendar, TreePine } from "lucide-react";
import { CTABanner } from "@/components/sections/CTABanner";
import { blogPosts } from "@/config/blog";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = {
  title: `Tree Care & Property Guides | ${businessConfig.name}`,
  description: `Maintenance guides, tree safety tips, and winter prep from ${businessConfig.name} and Unique Tree Experts in Shelby Township, MI.`,
};

export default function BlogPage() {
  return (
    <div className="bg-neutral-50 min-h-screen">
      <section className="bg-neutral-900 text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider mb-4">
              <TreePine className="w-3.5 h-3.5 text-accent-light" />
              <span>Contractor Guides & Tips</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
              Tree Removal, Landscaping & Property Guides
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300">
              Expert tree care advice, property maintenance tips, and winter storm prep from our crew in Shelby Township.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-neutral-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold font-heading text-neutral-900 mb-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-neutral-700 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                </div>
                <div className="px-6 pb-6 pt-2 border-t border-neutral-100">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-bold text-primary hover:text-primary-dark inline-flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}