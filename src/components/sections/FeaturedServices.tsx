"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";
import { services } from "@/config/services";

export function FeaturedServices() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-50 dark:bg-neutral-800/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
            What We Do
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
            Our Core Landscaping Services
          </h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            Comprehensive residential landscaping tailored to Raleigh, Durham, and Chapel Hill properties.
          </p>
        </AnimateOnScroll>

        <StaggerChildren className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 3).map((s) => (
            <div
              key={s.slug}
              className="bg-white dark:bg-neutral-800 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 shadow-card dark:shadow-none hover:shadow-card-hover transition-all flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-heading font-bold text-neutral-900 dark:text-white">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {s.shortDescription}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {s.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-200">
                        <Check className="w-3.5 h-3.5 text-primary dark:text-primary-light shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-700">
                  <Link
                    href={`/services#${s.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary dark:text-primary-light hover:text-primary-dark transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </StaggerChildren>

        <AnimateOnScroll delay={0.3} className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg shadow-sm transition-all"
          >
            <span>View All 5 Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  );
}