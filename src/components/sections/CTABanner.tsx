"use client";

import { Phone } from "lucide-react";
import { businessConfig } from "@/config/business";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { AnimateOnScroll } from "@/components/animation/AnimateOnScroll";
import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <SectionContainer variant="green">
      <AnimateOnScroll className="text-center max-w-2xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Transform Your Outdoor Space?
        </h2>
        <p className="text-white/80 text-lg leading-relaxed mb-8">
          Get a free, no-obligation estimate for your landscaping project. We
          typically respond within one business day.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="bg-white text-primary hover:bg-neutral-50 hover:text-primary-dark"
          >
            Get Your Free Estimate
          </Button>
          <a
            href={`tel:+1${businessConfig.phone}`}
            className="inline-flex items-center gap-2 text-white/90 hover:text-white font-semibold text-lg transition-colors min-h-[48px]"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {businessConfig.phoneDisplay}
          </a>
        </div>
      </AnimateOnScroll>
    </SectionContainer>
  );
}