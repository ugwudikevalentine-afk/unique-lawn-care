"use client";

import { Shield, Clock, MessageSquare, Star } from "lucide-react";
import { SectionContainer } from "@/components/layout/SectionContainer";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";
import { businessConfig } from "@/config/business";

const values = [
  {
    icon: Shield,
    title: "Locally Owned Since 2003",
    description:
      "Over 22 years of dedicated service in Shelby Township, Washington Township, Rochester, and Rochester Hills. We take pride in every property we touch.",
  },
  {
    icon: Star,
    title: "Free & Clear Estimates",
    description:
      "Prompt, straightforward estimates with no pressure. Call or text us directly for fast scheduling.",
  },
  {
    icon: Clock,
    title: "Reliable & Punctual",
    description:
      "We show up when scheduled and maintain consistent communication from initial estimate through final cleanup.",
  },
  {
    icon: MessageSquare,
    title: "Direct Owner Communication",
    description:
      "Clear, direct contact for all questions, scheduling, and project details. No call centers or guesswork.",
  },
];

export function ValuePropositions() {
  return (
    <SectionContainer variant="light">
      <AnimateOnScroll className="text-center mb-12 md:mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-primary dark:text-primary-light mb-3">
          Why Choose Unique Lawn Care
        </p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
          What Sets Our Crew Apart
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto">
          Serving homeowners and commercial properties across Shelby Twp, Washington Twp, Rochester, and Rochester Hills since {businessConfig.foundedYear}.
        </p>
      </AnimateOnScroll>

      <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <div key={value.title} className="text-center">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-neutral-800 shadow-card dark:shadow-none border border-neutral-200/50 dark:border-neutral-700 flex items-center justify-center mx-auto mb-5">
                <Icon className="h-6 w-6 text-primary dark:text-primary-light" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                {value.title}
              </h3>
              <p className="text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          );
        })}
      </StaggerChildren>
    </SectionContainer>
  );
}
