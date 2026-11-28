import React from "react";
import Link from "next/link";
import { TreePine, Shovel, Snowflake, Scissors, Check, ArrowRight, ShieldAlert } from "lucide-react";
import { servicesConfig } from "@/config/services";

export function FeaturedServices() {
  const getIcon = (id: string) => {
    switch (id) {
      case "tree-removal":
        return <TreePine className="w-7 h-7 text-accent" />;
      case "landscaping-hardscaping":
        return <Shovel className="w-7 h-7 text-primary" />;
      case "snow-ice-management":
        return <Snowflake className="w-7 h-7 text-blue-600" />;
      default:
        return <Scissors className="w-7 h-7 text-emerald-600" />;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary-light text-primary text-xs font-bold uppercase tracking-wider mb-2">
            <span>Primary Contractor Offerings</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-neutral-900 tracking-tight">
            Comprehensive Tree & Outdoor Services in Macomb County
          </h2>
          <p className="mt-3 text-neutral-700 text-sm sm:text-base">
            Equipped for demanding, high-risk tree removals, structural hardscaping, and seasonal property protection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesConfig.services.map((service) => (
            <div
              key={service.id}
              className={`p-6 sm:p-8 rounded-xl bg-white border transition-shadow shadow-sm hover:shadow-card-hover flex flex-col justify-between ${
                service.priority === 1 ? "border-primary/40 ring-1 ring-primary/20" : "border-neutral-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-neutral-100">{getIcon(service.id)}</div>
                  {service.divisionBadge && (
                    <span className="px-2.5 py-1 rounded bg-accent-light text-accent text-xs font-bold flex items-center gap-1 border border-accent/20">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{service.divisionBadge}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-heading text-neutral-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm font-semibold text-primary mb-3">{service.tagline}</p>
                <p className="text-sm text-neutral-700 leading-relaxed mb-5">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-800">
                      <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                <Link
                  href="/contact"
                  className="text-sm font-bold text-primary hover:text-primary-dark inline-flex items-center gap-1"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-neutral-400 font-medium">Free Estimate</span>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Specialty Services Note */}
        <div className="mt-8 p-4 rounded-lg bg-white border border-neutral-200 text-center text-xs sm:text-sm text-neutral-700 font-medium">
          <span>🛠️ {servicesConfig.additionalServicesNote}</span>
        </div>
      </div>
    </section>
  );
}
