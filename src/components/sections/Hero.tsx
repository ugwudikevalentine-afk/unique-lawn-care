import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, ShieldCheck, TreePine, Snowflake, Sun } from "lucide-react";
import { businessConfig } from "@/config/business";

interface HeroProps {
  season?: "fall-winter" | "spring-summer";
}

export function Hero({ season = businessConfig.flags.DEFAULT_SEASON }: HeroProps) {
  const isWinter = season === "fall-winter";

  return (
    <section className="relative bg-neutral-900 text-white py-16 sm:py-24 overflow-hidden border-b border-neutral-800">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Top Badge: 22+ Years & Seasonal Indicator */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/80 border border-blue-400/30 text-white text-xs font-bold uppercase tracking-wider">
              <TreePine className="w-3.5 h-3.5 text-accent-light" />
              <span>Celebrating {businessConfig.yearsInBusiness} Years • Est. {businessConfig.foundedYear}</span>
            </span>

            {isWinter ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-900/60 text-blue-200 border border-blue-700/50 text-xs font-semibold">
                <Snowflake className="w-3.5 h-3.5 text-blue-300" />
                <span>Winter Snow & Tree Operations</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-900/60 text-emerald-200 border border-emerald-700/50 text-xs font-semibold">
                <Sun className="w-3.5 h-3.5 text-emerald-300" />
                <span>Spring/Summer Landscaping & Tree Removal</span>
              </span>
            )}
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white leading-tight">
            {isWinter ? (
              <>
                High-Risk Tree Removal & <span className="text-emerald-400">Reliable Snow Management</span>
              </>
            ) : (
              <>
                Expert Tree Removal & <span className="text-emerald-400">Custom Landscaping</span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal max-w-2xl">
            {isWinter ? (
              <>
                Specialized hazardous tree cutting, 24/7 storm damage clearing, and on-call commercial and residential
                snow plowing across Shelby Township, Washington Township, and Rochester.
              </>
            ) : (
              <>
                Operated by <strong className="text-white font-semibold">Unique Tree Experts</strong> and Unique Lawn Care LLC.
                Delivering high-risk tree removals, paver hardscaping, and seasonal property care throughout Macomb County since 2003.
              </>
            )}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={businessConfig.contact.telLink}
              className="px-7 py-4 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call {businessConfig.contact.phone}</span>
            </a>

            <a
              href={businessConfig.contact.smsLink}
              className="px-6 py-4 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-base border border-blue-400/30 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Text Us for Free Estimate</span>
            </a>

            <Link
              href="/services"
              className="px-5 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-all flex items-center justify-center gap-1.5 backdrop-blur-sm"
            >
              <span>Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="mt-10 pt-6 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Local Shelby Twp Contractor</span>
            </div>
            <div className="flex items-center gap-2">
              <TreePine className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Dedicated Tree Experts Division</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Prompt Call & Text Response</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
