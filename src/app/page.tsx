import React, { Suspense } from "react";
import { businessConfig } from "@/config/business";
import { Hero } from "@/components/sections/Hero";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { SampleReviews } from "@/components/sections/SampleReviews";
import { EstimateForm } from "@/components/forms/EstimateForm";

interface PageProps {
  searchParams?: Promise<{
    season?: "fall-winter" | "spring-summer";
  }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : undefined;
  const activeSeason = params?.season || businessConfig.flags.DEFAULT_SEASON;

  return (
    <div className="space-y-0">
      {/* Dynamic Seasonal Hero */}
      <Hero season={activeSeason} />

      {/* Prioritized Contractor Services */}
      <FeaturedServices />

      {/* Transparent Reviews Callout */}
      <SampleReviews />

      {/* Direct Lead Capture Estimate Section */}
      <section className="py-16 sm:py-20 bg-neutral-100 border-b border-neutral-200" id="estimate">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Fast & Free Quotes</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-neutral-900 mt-1">
              Request Your Free Project Estimate
            </h2>
            <p className="mt-2 text-sm text-neutral-700 max-w-xl mx-auto">
              Tell us about your tree removal or landscaping project. We respond promptly via call or text.
            </p>
          </div>

          <Suspense fallback={<div className="text-center py-10 text-neutral-500">Loading estimate form...</div>}>
            <EstimateForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
