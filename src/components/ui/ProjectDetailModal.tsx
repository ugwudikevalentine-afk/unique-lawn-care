"use client";

import { motion } from "framer-motion";
import { MessageSquare, MapPin, FileText, Wrench } from "lucide-react";
import { AnimateOnScroll } from "@/components/animation/AnimateOnScroll";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Get in Touch",
    description:
      "Fill out our estimate form or give us a call. Tell us a bit about your property and what you have in mind.",
  },
  {
    icon: MapPin,
    number: "02",
    title: "On-Site Consultation",
    description:
      "We visit your property to assess the space, discuss your goals, and understand the conditions we are working with.",
  },
  {
    icon: FileText,
    number: "03",
    title: "Custom Plan & Quote",
    description:
      "You receive a clear, detailed proposal with scope, timeline, and pricing. No hidden fees, no pressure.",
  },
  {
    icon: Wrench,
    number: "04",
    title: "Expert Execution",
    description:
      "Our team completes the work on schedule with attention to detail. We clean up and walk you through the result.",
  },
];

export function ProcessSteps() {
  return (
    <div className="relative">
      {/* Connecting Line (desktop) */}
      <div className="hidden md:block absolute top-10 left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-0.5 bg-neutral-200">
        <motion.div
          className="h-full bg-primary origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Connecting Line (mobile) */}
      <div className="md:hidden absolute top-0 bottom-0 left-[27px] w-0.5 bg-neutral-200">
        <motion.div
          className="w-full bg-primary origin-top"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.4,
              delay: index * 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex md:flex-col items-start md:items-center gap-5 md:gap-4 md:text-center"
          >
            {/* Icon Circle */}
            <div className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-white dark:bg-neutral-800 dark:bg-neutral-800 dark:bg-neutral-800 dark:bg-neutral-800 dark:bg-neutral-800 border-2 border-primary shadow-card dark:shadow-lg dark:shadow-black/20 dark:shadow-lg dark:shadow-black/20 dark:shadow-lg dark:shadow-black/20 flex items-center justify-center">
              <step.icon
                className="h-6 w-6 text-primary"
                aria-hidden="true"
              />
            </div>

            {/* Content */}
            <div>
              <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                Step {step.number}
              </p>
              <h3 className="font-heading text-lg font-semibold text-neutral-900 dark:text-neutral-50 dark:text-neutral-50 dark:text-neutral-50 dark:text-neutral-50 dark:text-neutral-50 dark:text-neutral-50 dark:text-neutral-50 mb-1.5">
                {step.title}
              </h3>
              <p className="text-neutral-700 dark:text-neutral-200 dark:text-neutral-200 dark:text-neutral-200 dark:text-neutral-200 dark:text-neutral-200 dark:text-neutral-200 dark:text-neutral-200 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}