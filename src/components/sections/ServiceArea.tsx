"use client";
import { MapPin } from "lucide-react";
import { businessConfig } from "@/config/business";
import { SectionContainer } from "@/components/layout/SectionContainer";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export function ServiceArea() {
  return (
    <SectionContainer variant="white">
      <div className="max-w-3xl mx-auto text-center">
        <AnimateOnScroll>
          <div className="w-14 h-14 rounded-full bg-primary-lightest dark:bg-primary-dark/40 flex items-center justify-center mx-auto mb-6">
            <MapPin className="h-7 w-7 text-primary dark:text-primary-light" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold tracking-widest uppercase text-primary dark:text-primary-light mb-3">
            Service Area
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Proudly Serving the Triangle
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed mb-8">
            We provide residential landscaping services throughout the
            Raleigh-Durham-Chapel Hill area. If you are nearby and not sure
            whether we cover your neighborhood, just reach out.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.15}>
          <div className="flex flex-wrap justify-center gap-2.5">
            {businessConfig.serviceArea.map((area) => (
              <span
                key={area}
                className="inline-block px-4 py-2 bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full text-sm font-medium text-neutral-700 dark:text-neutral-200"
              >
                {area}
              </span>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </SectionContainer>
  );
}