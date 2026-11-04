import React from 'react';
import { Star, MessageSquare } from 'lucide-react';

const sampleReviews = [
  {
    quote: "Oakline transformed our washed-out backyard into a stunning stone patio and outdoor fire pit. The craftsmanship and drainage design exceeded our expectations.",
    author: "Marcus & Sarah T.",
    location: "North Raleigh, NC",
    service: "Hardscaping & Drainage",
  },
  {
    quote: "Our lawn was overrun with weeds and clay compaction. After one season of aeration and overseeding, our turf looks thick, lush, and golf-course green.",
    author: "David R.",
    location: "Cary, NC",
    service: "Turf Renovation",
  },
  {
    quote: "Professional, punctual, and transparent pricing. The low-voltage lighting installation made our front entryway look incredible at night.",
    author: "Elena M.",
    location: "Durham, NC",
    service: "Architectural Lighting",
  },
];

export function SampleReviews() {
  return (
    <section className="py-16 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Sample Reviews Placeholder</span>
          </div>
          <h2 className="text-3xl font-extrabold font-heading text-neutral-900 dark:text-white">
            What Client Reviews Look Like
          </h2>
          <p className="mt-3 text-base text-neutral-600 dark:text-neutral-300">
            Below is an example testimonial layout configured for client review integration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sampleReviews.map((review, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex gap-1 text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 italic mb-6">
                  "{review.quote}"
                </p>
              </div>
              <div className="border-t border-neutral-200 dark:border-neutral-700/60 pt-4 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-neutral-900 dark:text-white">{review.author}</div>
                  <div className="text-neutral-500 dark:text-neutral-400">{review.location}</div>
                </div>
                <span className="bg-primary/10 text-primary dark:text-primary-light font-medium px-2.5 py-1 rounded-full">
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}