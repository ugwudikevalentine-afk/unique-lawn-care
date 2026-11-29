import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, ShieldCheck, TreePine, Snowflake, Sun } from "lucide-react";
import { businessConfig } from "@/config/business";

interface HeroProps {
  season?: "fall-winter" | "spring-summer";
}

export function Hero({ season = businessConfig.flags.DEFAULT_SEASON }: HeroProps) {
  const isWinter = season === "fall-winter";

  return (
    <section className="relative bg-neutral-950 text-white py-20 sm:py-28 lg:py-32 overflow-hidden border-b border-neutral-800 min-h-[560px] flex items-center">
      {/* Background Image Container with Dark Readability Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/tree-lift-hero.webp"
          alt="Bucket lift operator pruning branches in a large tree canopy"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45 sm:opacity-50"
        />
        {/* Subtle Dark Gradient Overlay for Maximum Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/85 to-neutral-950/70 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Top Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/90 border border-blue-400/40 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
              <TreePine className="w-3.5 h-3.5 text-accent" />
              <span>Celebrating {businessConfig.yearsInBusiness} Years • Est. {businessConfig.foundedYear}</span>
            </span>

            {isWinter ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-950/80 text-blue-200 border border-blue-700/60 text-xs font-bold">
                <Snowflake className="w-3.5 h-3.5 text-blue-300" />
                <span>Winter Tree & Snow Operations</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/20 text-accent border border-accent/40 text-xs font-bold">
                <Sun className="w-3.5 h-3.5 text-accent" />
                <span>Spring/Summer Landscaping & Tree Care</span>
              </span>
            )}
          </div>

          {/* Main Headline - Single unified dark green accent */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white leading-[1.15]">
            {isWinter ? (
              <>
                High-Risk Tree Removal & <span className="text-accent">Winter Snow Management</span>
              </>
            ) : (
              <>
                High-Risk Tree Removal & <span className="text-accent">Custom Landscaping</span>
              </>
            )}
          </h1>

          {/* Subtitle - Exactly 2 Sentences */}
          <p className="mt-5 text-base sm:text-lg text-neutral-200 leading-relaxed font-normal max-w-2xl">
            {isWinter ? (
              <>
                Unique Lawn Care LLC | Unique Tree Experts. Providing tree removal, bucket-lift tree cutting and snow and ice management across Shelby Township, Washington Township, Rochester, and Rochester Hills.
              </>
            ) : (
              <>
                Unique Lawn Care LLC | Unique Tree Experts. Delivering tree removal, bucket-lift tree cutting, custom landscaping, and lawn care across Shelby Township, Washington Township, Rochester, and Rochester Hills.
              </>
            )}
          </p>

          {/* Primary Action Buttons (Call Now & Text Us Only) */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={businessConfig.contact.telLink}
              className="px-7 py-4 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now: {businessConfig.contact.phone}</span>
            </a>

            <a
              href={businessConfig.contact.smsLink}
              className="px-6 py-4 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-base border border-blue-400/30 transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Text Us for Estimate</span>
            </a>
          </div>

          {/* Request an Estimate as Text Link Below */}
          <div className="mt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-300 hover:text-white underline underline-offset-4 decoration-neutral-500 hover:decoration-white transition-colors"
            >
              <span>Prefer to send a message? Request an Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Trust Highlights - Single unified green */}
          <div className="mt-10 pt-6 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-300 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              <span>Serving Macomb & Oakland County</span>
            </div>
            <div className="flex items-center gap-2">
              <TreePine className="w-4 h-4 text-accent shrink-0" />
              <span>Unique Tree Experts Division</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <span>Fast Call & Text Estimates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
