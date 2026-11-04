"use client";
import { Star, Quote } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";

const testimonials = [
  {
    quote: "Oakline transformed our backyard completely. They were on time every day, cleaned up thoroughly, and the final lawn and flower beds exceeded our expectations.",
    name: "Sarah & Mark T.",
    location: "Raleigh, NC",
    service: "Backyard Renovation",
    rating: 5,
  },
  {
    quote: "We've used Oakline for weekly lawn maintenance for over two years now. Never missed a day, edges are always crisp, and pricing is extremely reasonable.",
    name: "David K.",
    location: "Cary, NC",
    service: "Weekly Lawn Care",
    rating: 5,
  },
  {
    quote: "From initial estimate to final mulch installation, communication was flawless. Honest contractors who take real pride in their work.",
    name: "Rachel M.",
    location: "Durham, NC",
    service: "Mulch & Bed Design",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-neutral-50 dark:bg-neutral-800/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
            Testimonials
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
            What Triangle Homeowners Say
          </h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            Real feedback from satisfied clients in Raleigh, Durham, Cary, and Chapel Hill.
          </p>
        </AnimateOnScroll>

        <StaggerChildren className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white dark:bg-neutral-800 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-card dark:shadow-none flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-neutral-700 dark:text-neutral-200 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-700 flex items-center justify-between">
                <div>
                  <p className="text-sm font-heading font-bold text-neutral-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {t.location}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-primary-lightest dark:bg-primary-dark/40 text-primary dark:text-primary-light rounded-full">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}