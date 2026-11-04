import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";
import { CTABanner } from "@/components/sections/CTABanner";
import { blogPosts } from "@/config/blog";

export const metadata = {
  title: "Landscaping Tips & Guides | Raleigh-Durham, NC",
  description: "Expert advice on lawn care, mulching, aeration, and outdoor maintenance tailored to Central North Carolina soil and climate.",
};

export default function BlogIndexPage() {
  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors">
      {/* Hero Header */}
      <section className="bg-primary-dark text-white py-16 lg:py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold">
              Triangle Landscaping Tips &amp; Guides
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Seasonal guides, lawn care advice, and plant tips written specifically for Raleigh, Durham, and Chapel Hill home landscapes.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Blog Cards */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-neutral-50 dark:bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-card dark:shadow-none hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold bg-white/90 dark:bg-neutral-900/90 text-neutral-900 dark:text-white rounded-full shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-primary dark:text-primary-light" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-primary dark:text-primary-light" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="text-xl font-heading font-bold text-neutral-900 dark:text-white hover:text-primary transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary dark:text-primary-light hover:text-primary-dark transition-colors"
                  >
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}