"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Scissors,
  Leaf,
  Flower2,
  TreePine,
  PenTool,
  ArrowRight,
} from "lucide-react";
import { services } from "@/config/services";
import { SectionContainer } from "@/components/layout/SectionContainer";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Scissors,
  Leaf,
  Flower2,
  TreePine,
  PenTool,
};

export function ServicesOverview() {
  return (
    <SectionContainer variant="white">
      <AnimateOnScroll className="text-center mb-12 md:mb-16">
        <p className="text-sm font-semibold tracking-widest uppercase text-primary dark:text-primary-light mb-3">
          What We Do
        </p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
          Full-Service Residential Landscaping
        </h2>
        <p className="text-neutral-700 dark:text-neutral-300 text-lg max-w-2xl mx-auto">
          Everything your yard needs, from routine mowing to complete outdoor
          transformations — all from one reliable local team.
        </p>
      </AnimateOnScroll>

      <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || Leaf;
          return (
            <div key={service.id}>
              <Link
                href={`/services#${service.slug}`}
                className="group block h-full bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 hover:border-primary-light"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-lightest dark:bg-primary-dark/40 flex items-center justify-center mb-5 group-hover:bg-primary-light transition-colors">
                  <Icon className="h-6 w-6 text-primary dark:text-primary-light" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                  {service.name}
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 text-sm leading-relaxed mb-4">
                  {service.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-primary-light group-hover:gap-2 transition-all">
                  Learn more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          );
        })}
      </StaggerChildren>

      <AnimateOnScroll delay={0.2} className="text-center mt-12">
        <Link
          href="/services"
          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg shadow-sm transition-all"
        >
          Explore All Services
        </Link>
      </AnimateOnScroll>
    </SectionContainer>
  );
}