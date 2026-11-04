import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, CheckCircle } from "lucide-react";
import { blogPosts } from "@/config/blog";
import { CTABanner } from "@/components/sections/CTABanner";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors">
      <article className="py-12 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary dark:text-primary-light hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Articles
        </Link>

        <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary-lightest dark:bg-primary-dark/40 text-primary dark:text-primary-light rounded-full mb-4">
          {post.category}
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-neutral-900 dark:text-white leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-6 mt-4 pb-8 border-b border-neutral-200 dark:border-neutral-800 text-sm text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary dark:text-primary-light" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary dark:text-primary-light" />
            {post.readTime}
          </span>
        </div>

        <div className="relative h-80 sm:h-[450px] w-full rounded-2xl overflow-hidden my-8 shadow-elevated">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
          />
        </div>

        <div className="space-y-6 text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed font-body">
          {post.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
          <h3 className="text-xl font-heading font-bold text-neutral-900 dark:text-white flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary dark:text-primary-light" />
            Need help with your yard in Raleigh-Durham?
          </h3>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
            Oakline Outdoor Co. provides professional lawn care, core aeration, mulching, and landscape design across the Triangle.
          </p>
          <div className="mt-5">
            <Link
              href="/contact"
              className="inline-block px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg shadow-sm transition-all"
            >
              Get a Free On-Site Estimate
            </Link>
          </div>
        </div>
      </article>

      <CTABanner />
    </div>
  );
}