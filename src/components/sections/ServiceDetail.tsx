"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Service } from "@/types/services";
import { AnimateOnScroll } from "@/components/animation/AnimateOnScroll";
import { slideFromLeft, slideFromRight, defaultTransition } from "@/components/animation/motion-config";
import { Button } from "@/components/ui/Button";

const serviceImages: Record<string, string> = {
  "lawn-maintenance":
    "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&h=600&fit=crop&q=80",
  "lawn-care":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80",
  "mulching-garden-beds":
    "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&h=600&fit=crop&q=80",
  "planting-softscaping":
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop&q=80",
  "landscape-design":
    "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&h=600&fit=crop&q=80",
};

const fallbackImg =
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80";

interface ServiceDetailProps {
  service: Service;
  index: number;
}

export function ServiceDetail({ service, index }: ServiceDetailProps) {
  const isReversed = index % 2 === 1;
  const imgSrc = serviceImages[service.slug] || fallbackImg;

  return (
    <div
      id={service.slug}
      className="scroll-mt-24 md:scroll-mt-28"
    >
      <div
        className={`flex flex-col gap-8 md:gap-12 items-center ${
          isReversed ? "md:flex-row-reverse" : "md:flex-row"
        }`}
      >
        {/* Image */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={isReversed ? slideFromRight : slideFromLeft}
          transition={{ ...defaultTransition, duration: 0.5 }}
          className="w-full md:w-1/2"
        >
          <div className="relative aspect-[4/3] rounded-card overflow-hidden shadow-card dark:shadow-lg dark:shadow-black/20">
            <Image
              src={imgSrc}
              alt={service.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </motion.div>

        {/* Content */}
        <AnimateOnScroll
          variants={isReversed ? slideFromLeft : slideFromRight}
          className="w-full md:w-1/2"
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
            {service.name}
          </h3>
          <p className="text-neutral-700 dark:text-neutral-200 leading-relaxed mb-6">
            {service.fullDescription}
          </p>

          <ul className="space-y-3 mb-8">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check
                  className="h-5 w-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-neutral-700 dark:text-neutral-200 text-sm md:text-base">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          <Button
            href={`/contact?service=${service.slug}`}
            variant="primary"
            size="md"
          >
            Request an Estimate for {service.name}
          </Button>
        </AnimateOnScroll>
      </div>
    </div>
  );
}
