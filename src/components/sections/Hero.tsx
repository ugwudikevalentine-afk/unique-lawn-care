"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { businessConfig } from "@/config/business";
import { fadeUp, slowTransition } from "@/components/animation/motion-config";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&h=1080&fit=crop&q=80"
          alt="Beautifully landscaped residential property with lush green lawn"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/80 via-primary-dark/60 to-primary-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 lg:px-16 py-20 md:py-28 w-full">
        <div className="max-w-2xl">
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...slowTransition, delay: 0.1 }}
            className="text-sm md:text-base font-medium tracking-widest uppercase text-primary-light mb-4"
          >
            Residential Landscaping &bull; {businessConfig.serviceArea.slice(0, 3).join(", ")}
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...slowTransition, delay: 0.2 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
          >
            Professional Landscaping for the Triangle
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...slowTransition, delay: 0.35 }}
            className="text-lg md:text-xl text-white/85 leading-relaxed mb-10 max-w-xl"
          >
            From weekly lawn maintenance to complete landscape transformations,
            we help Triangle homeowners create outdoor spaces they love.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...slowTransition, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button href="/contact" variant="primary" size="lg">
              Get a Free Estimate
            </Button>
            <Button
              href="/projects"
              variant="secondary"
              size="lg"
              className="border-white/60 text-white hover:bg-white/15 hover:border-white"
            >
              View Our Work
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}