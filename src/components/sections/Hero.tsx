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
              <TreePine className="w-3.5 h-3.5 text-emerald-400" />
              <span>Celebrating {businessConfig.yearsInBusiness} Years • Est. {businessConfig.foundedYear}</span>
            </span>

            {isWinter ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-950/80 text-blue-200 border border-blue-700/60 text-xs font-bold">
                <Snowflake className="w-3.5 h-3.5 text-blue-300" />
                <span>Winter Tree & Snow Operations</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-200 border border-emerald-700/60 text-xs font-bold">
                <Sun className="w-3.5 h-3.5 text-emerald-300" />
                <span>Spring/Summer Landscaping & Tree Care</span>
              </span>
            )}
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white leading-[1.15]">
            {isWinter ? (
              <>
                High-Risk Tree Removal & <span className="text-emerald-400">Winter Snow Management</span>
              </>
            ) : (
              <>
                High-Risk Tree Removal & <span className="text-emerald-400">Custom Landscaping</span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-neutral-200 leading-relaxed font-normal max-w-2xl">
            {isWinter ? (
              <>
                Operated by <strong className="text-white font-semibold">Unique Tree Experts</strong> and Unique Lawn Care LLC.
                Specialized bucket-lift tree cutting, storm damage response, and on-call commercial & residential snow clearing across Shelby Township, Washington Township, and Rochester.
              </>
            ) : (
              <>
                Operated by <strong className="text-white font-semibold">Unique Tree Experts</strong> and Unique Lawn Care LLC.
                Delivering high-risk tree removals, paver hardscaping, retaining walls, and seasonal lawn care throughout Macomb and Oakland County since 2003.
              </>
            )}
          </p>

          {/* Primary Action Buttons */}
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
            <Link
              href="/contact"
              className="px-5 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-all flex items-center justify-center gap-1.5 backdrop-blur-sm"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="mt-10 pt-6 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-300 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Shelby Twp Local Contractor</span>
            </div>
            <div className="flex items-center gap-2">
              <TreePine className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Unique Tree Experts Division</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Fast Call & Text Estimates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
