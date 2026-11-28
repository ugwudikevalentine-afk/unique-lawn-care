import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Phone, TreePine } from "lucide-react";
import { blogPosts } from "@/config/blog";
import { businessConfig } from "@/config/business";
import { CTABanner } from "@/components/sections/CTABanner";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} | ${businessConfig.name}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-white min-h-screen">
      <div className="bg-neutral-900 text-white py-12 border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex items-center gap-4 text-xs text-emerald-400 mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="prose max-w-none text-neutral-800 space-y-6 text-base leading-relaxed">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <div className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 my-8">
            <h3 className="text-lg font-bold font-heading text-neutral-900 mb-2 flex items-center gap-2">
              <TreePine className="w-5 h-5 text-accent" />
              <span>Need Free Tree or Landscaping Evaluation?</span>
            </h3>
            <p className="text-sm text-neutral-700 mb-4">
              Unique Lawn Care LLC and Unique Tree Experts offer free estimates across Shelby Township, Washington Township, Rochester, and Rochester Hills.
            </p>
            <a
              href={businessConfig.contact.telLink}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white font-bold text-sm"
            >
              <Phone className="w-4 h-4 text-accent-light" />
              <span>Call or Text {businessConfig.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>

      <CTABanner />
    </article>
  );
}