import React from "react";
import { MapPin, ShieldCheck, TreePine } from "lucide-react";
import { businessConfig } from "@/config/business";

export function ServiceArea() {
  return (
    <section className="py-14 sm:py-18 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-8 sm:p-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary-light text-primary text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Local Service Region</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900">
              Serving Shelby Township & Surrounding Communities
            </h2>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              Operating locally since {businessConfig.foundedYear}. Our tree division, Unique Tree Experts, and landscaping crews
              provide prompt on-site estimates across:
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
              {businessConfig.serviceAreas.primary.map((area: string) => (
                <span
                  key={area}
                  className="px-4 py-2 rounded-lg bg-white border border-neutral-200 text-xs sm:text-sm font-bold text-neutral-800 shadow-sm"
                >
                  {area}
                </span>
              ))}
            </div>

            <p className="text-xs text-neutral-500 pt-2 flex items-center justify-center gap-1">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span>Call or text {businessConfig.contact.phone} for prompt local scheduling</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}