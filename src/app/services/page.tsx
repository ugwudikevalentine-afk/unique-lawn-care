import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { TreePine, Shovel, Snowflake, Scissors, Check, Phone, MessageSquare, ShieldCheck, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";
import { servicesConfig } from "@/config/services";

export const metadata: Metadata = {
  title: `Tree Removal, Landscaping & Snow Services | ${businessConfig.name}`,
  description: `Professional high-risk tree removal by Unique Tree Experts, custom landscaping and hardscaping, snow management, and lawn care in Shelby Township, MI.`,
};

export default function ServicesPage() {
  const featuredServices = servicesConfig.services.filter((s) => s.isFeatured);
  const secondaryServices = servicesConfig.services.filter((s) => !s.isFeatured);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-neutral-900 text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider mb-4">
              <TreePine className="w-3.5 h-3.5 text-accent-light" />
              <span>Serving Shelby Twp & Surrounding Communities Since 2003</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
              Tree Removal, Landscaping & Property Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              From hazardous crane and rigging tree removals by <strong className="text-white">Unique Tree Experts</strong> to
              custom paver hardscaping and 24/7 winter snow management.
            </p>
            {businessConfig.flags.SHOW_INSURED && (
              <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-950/80 border border-emerald-700/50 text-emerald-200 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{businessConfig.flags.INSURANCE_STATEMENT}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Priority Services (1. Tree Removal, 2. Landscaping, 3. Snow & Ice) */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {featuredServices.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`rounded-2xl border p-6 sm:p-10 scroll-mt-24 ${
                index === 0
                  ? "bg-primary-lightest/60 border-primary/30 shadow-card"
                  : "bg-white border-neutral-200 shadow-sm"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-primary text-white text-xs font-bold uppercase">
                      Priority Service #{service.priority}
                    </span>
                    {service.divisionBadge && (
                      <span className="px-3 py-1 rounded bg-accent text-white text-xs font-bold flex items-center gap-1">
                        <TreePine className="w-3.5 h-3.5" />
                        <span>Division: {service.divisionBadge}</span>
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900">
                    {service.title}
                  </h2>
                  <p className="text-base font-bold text-primary">{service.tagline}</p>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className="px-6 py-3 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm transition-colors inline-flex items-center gap-2"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={businessConfig.contact.telLink}
                      className="px-5 py-3 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-bold text-sm transition-colors inline-flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4 text-accent" />
                      <span>Call {businessConfig.contact.phone}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-xl border border-neutral-200 p-6">
                  <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-4">
                    Included Capabilities & Scope
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-neutral-800 font-medium">
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}

          {/* 4. Secondary Service: Lawn Care (Smaller Card per Client Requirement) */}
          {secondaryServices.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="max-w-4xl mx-auto rounded-xl bg-neutral-50 border border-neutral-200 p-6 sm:p-8 scroll-mt-24"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
                <div>
                  <span className="text-xs font-bold text-accent uppercase tracking-wider">
                    Client Maintenance Program
                  </span>
                  <h3 className="text-xl font-bold font-heading text-neutral-900 mt-0.5">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-neutral-600 mt-1">{service.tagline}</p>
                </div>
                <Link
                  href="/contact"
                  className="shrink-0 px-4 py-2.5 rounded-lg bg-white border border-neutral-300 hover:border-primary text-primary font-bold text-xs sm:text-sm transition-colors text-center"
                >
                  {service.ctaLabel}
                </Link>
              </div>
              <p className="text-sm text-neutral-700 mt-4 mb-4">{service.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-xs text-neutral-700">
                    <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* 5. Single Small Line for Deck Building & Pool Maintenance */}
          <div className="p-4 rounded-lg bg-neutral-100 border border-neutral-200 text-center text-sm text-neutral-800 font-semibold">
            Also available: Deck Building and Pool Maintenance.{" "}
            <Link href="/contact" className="text-primary underline ml-1">
              Inquire for details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
