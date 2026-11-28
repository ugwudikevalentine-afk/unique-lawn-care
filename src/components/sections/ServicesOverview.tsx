import React from "react";
import Link from "next/link";
import { ArrowRight, Check, TreePine, Shovel, Snowflake, Scissors } from "lucide-react";
import { servicesConfig, ServiceItem } from "@/config/services";

export function ServicesOverview() {
  const getIcon = (id: string) => {
    switch (id) {
      case "tree-removal":
        return <TreePine className="w-6 h-6 text-accent" />;
      case "landscaping-hardscaping":
        return <Shovel className="w-6 h-6 text-primary" />;
      case "snow-ice-management":
        return <Snowflake className="w-6 h-6 text-blue-600" />;
      default:
        return <Scissors className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <section className="py-14 sm:py-18 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Our Core Capabilities</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 mt-1">
            Professional Tree, Landscape & Snow Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesConfig.services.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="bg-white rounded-xl border border-neutral-200 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="p-3 rounded-lg bg-neutral-100 w-fit mb-4">{getIcon(service.id)}</div>
                <h3 className="text-lg font-bold font-heading text-neutral-900 mb-1">{service.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed mb-4">{service.description}</p>
              </div>

              <Link
                href="/services"
                className="text-xs font-bold text-primary hover:text-primary-dark inline-flex items-center gap-1 pt-3 border-t border-neutral-100"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}