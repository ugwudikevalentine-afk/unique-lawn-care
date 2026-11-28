import React from "react";
import { Star, MessageSquare, ExternalLink, ShieldCheck } from "lucide-react";
import { businessConfig } from "@/config/business";

export function SampleReviews() {
  return (
    <section className="py-14 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-8 sm:p-12 text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-1 text-amber-500 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-500" />
            ))}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 tracking-tight">
            Trusted in Shelby Township & Macomb County Since {businessConfig.foundedYear}
          </h2>

          <p className="mt-3 text-neutral-700 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            We let our quality work and {businessConfig.yearsInBusiness} years of local reputation speak for itself.
            Check out our verified reviews and real project photos on Google and Facebook.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={businessConfig.social.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow transition-colors flex items-center justify-center gap-2"
            >
              <span>View Our Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={businessConfig.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>Visit Us on Facebook</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-neutral-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-accent" />
            <span>Serving Shelby Twp, Washington Twp, Rochester & Rochester Hills</span>
          </div>
        </div>
      </div>
    </section>
  );
}
