import React from "react";
import { MessageSquare, ExternalLink, MapPin } from "lucide-react";
import { businessConfig } from "@/config/business";

export function SampleReviews() {
  return (
    <section className="py-14 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-8 sm:p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 tracking-tight">
            Client Feedback & Verified Reviews
          </h2>
          <p className="mt-3 text-neutral-700 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Proudly serving Shelby Township, Washington Township, Rochester, and Rochester Hills since {businessConfig.foundedYear}.
            Visit our Google and Facebook pages to see feedback and project photos from local property owners.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={businessConfig.social.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow transition-colors flex items-center justify-center gap-2"
            >
              <span>View Google Reviews</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={businessConfig.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>View Facebook Page</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-neutral-500 font-medium">
            <MapPin className="w-4 h-4 text-accent" />
            <span>Shelby Twp • Washington Twp • Rochester • Rochester Hills</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return <SampleReviews />;
}
