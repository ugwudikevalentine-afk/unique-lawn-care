"use client";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import StaggerChildren from "@/components/ui/StaggerChildren";

const steps = [
  {
    step: "01",
    title: "Request a Free Estimate",
    description:
      "Fill out our quick online form or give us a call. Tell us about your lawn or project goals, and we'll schedule an initial consultation.",
  },
  {
    step: "02",
    title: "Property Assessment",
    description:
      "We visit your home in person to evaluate soil conditions, measurements, shade patterns, and specific needs before providing a clear quote.",
  },
  {
    step: "03",
    title: "Clear, Itemized Quote",
    description:
      "You receive a transparent quote detailing all work, plant materials, schedule, and exact pricing with no hidden surprises.",
  },
  {
    step: "04",
    title: "Professional Execution",
    description:
      "Our trained local crew arrives on time, works efficiently, cleans up thoroughly every day, and leaves your yard looking fantastic.",
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
            Our Process
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
            How We Bring Your Yard to Life
          </h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            A simple, predictable experience from your first inquiry to project completion.
          </p>
        </AnimateOnScroll>

        <StaggerChildren className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div
              key={s.step}
              className="relative bg-neutral-50 dark:bg-neutral-800 p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-card dark:shadow-none hover:shadow-card-hover transition-all"
            >
              <span className="text-3xl font-heading font-bold text-primary dark:text-primary-light">
                {s.step}
              </span>
              <h3 className="mt-4 text-xl font-heading font-bold text-neutral-900 dark:text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}