"use client";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Award, Users, HeartHandshake } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";
import ProcessSteps from "@/components/sections/ProcessSteps";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { faqItems } from "@/config/faq";

const values = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description: "Full liability and workers' compensation coverage for complete peace of mind on every project.",
  },
  {
    icon: Award,
    title: "10+ Years Experience",
    description: "Over a decade of hands-on landscaping experience tailored specifically to Triangle soil and climate.",
  },
  {
    icon: HeartHandshake,
    title: "Transparent Pricing",
    description: "Detailed, itemized quotes with zero hidden fees or unexpected charges down the road.",
  },
  {
    icon: Users,
    title: "Dedicated Local Crew",
    description: "Uniformed, professional team members who respect your property, pets, and privacy.",
  },
];

export default function AboutPage() {
  const aboutFaqs = faqItems.filter((f) => f.page === "both" || f.page === "services");

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors">
      {/* Page Header */}
      <section className="bg-primary-dark text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimateOnScroll>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold">
              About Oakline Outdoor Co.
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              Building lasting outdoor beauty across the Raleigh-Durham area with honesty, quality, and personal care.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 lg:py-24 bg-white dark:bg-neutral-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimateOnScroll>
              <div className="relative h-80 sm:h-[420px] rounded-2xl overflow-hidden shadow-elevated">
                <Image
                  src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80"
                  alt="Oakline Outdoor team working on a garden"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <div>
                <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
                  Our Mission
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
                  Landscaping Done Right
                </h2>
                <div className="mt-4 space-y-4 text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  <p>
                    Oakline Outdoor Co. was founded on a simple idea: homeowners in the Triangle deserve a landscaping partner who shows up, does quality work, and communicates clearly at every step.
                  </p>
                  <p>
                    We know the frustration of unreliable contractors, vague quotes, and work that looks great for a week but falls apart by the end of the season. We built this company to be the opposite of that experience.
                  </p>
                  <p>
                    Whether you need weekly mowing or a complete backyard transformation, we approach every project with the same standard of care, professionalism, and attention to detail.
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-neutral-50 dark:bg-neutral-800/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
              Why Homeowners Choose Us
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
              Built on Trust &amp; Quality
            </h2>
            <p className="mt-3 text-neutral-600 dark:text-neutral-300">
              Four pillars that guide every job we take on in Raleigh, Durham, and surrounding communities.
            </p>
          </AnimateOnScroll>

          <StaggerChildren className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-white dark:bg-neutral-800 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-card dark:shadow-none hover:shadow-card-hover transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-lightest dark:bg-primary-dark/40 flex items-center justify-center text-primary dark:text-primary-light">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-heading font-bold text-neutral-900 dark:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* How We Work */}
      <ProcessSteps />

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-neutral-50 dark:bg-neutral-800/50 transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
              Got Questions?
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2} className="mt-10">
            <FaqAccordion items={aboutFaqs} />
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </div>
  );
}