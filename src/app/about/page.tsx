import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { TreePine, ShieldCheck, MapPin, Phone, Calendar, CheckCircle2 } from "lucide-react";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = {
  title: `About Us | Celebrating 22+ Years | ${businessConfig.name}`,
  description: `${businessConfig.name} and Unique Tree Experts have served Shelby Township, Washington Township, Rochester, and Rochester Hills since 2003.`,
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-neutral-900 text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider mb-4">
              <Calendar className="w-3.5 h-3.5 text-accent-light" />
              <span>Serving the Community Since {businessConfig.foundedYear}</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
              Celebrating {businessConfig.yearsInBusiness} Years of Local Outdoor & Tree Expertise
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              Founded in 2003 in Shelby Township, Michigan, <strong className="text-white">{businessConfig.legalName}</strong> has
              built a reputation for tackling demanding tree removals, custom landscaping, and reliable winter snow management.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900">
                Built on Hard Work, Proper Equipment & Straightforward Service
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                For over two decades, homeowners and commercial property managers in Shelby Township and surrounding communities
                have relied on our crew for jobs that require real experience and heavy-duty equipment.
              </p>

              {/* Unique Tree Experts Division Highlight */}
              <div className="p-6 rounded-xl bg-primary-lightest border border-primary/20 space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
                  <TreePine className="w-4 h-4 text-accent" />
                  <span>Dedicated Tree Service Brand</span>
                </div>
                <h3 className="text-xl font-bold font-heading text-neutral-900">
                  {businessConfig.dbaDivisions.tree.name}
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {businessConfig.dbaDivisions.tree.description} Same local ownership, same direct phone line ({businessConfig.contact.phone}),
                  and dedicated rigging and cutting capability for hazardous trees.
                </p>
              </div>

              {businessConfig.flags.SHOW_INSURED && (
                <div className="p-4 rounded-lg bg-accent-light/50 border border-accent/30 flex items-center gap-3 text-sm font-bold text-neutral-900">
                  <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
                  <span>{businessConfig.flags.INSURANCE_STATEMENT}</span>
                </div>
              )}

              <div className="pt-4">
                <h3 className="text-lg font-bold font-heading text-neutral-900 mb-3">
                  Why Property Owners Choose Us
                </h3>
                <ul className="space-y-2.5 text-sm text-neutral-800">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>Over 22 years of continuous local operation in Shelby Township (Since 2003)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>Specialized in high-risk tree removal, tight quarters, and storm emergencies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>Direct owner communication—call or text {businessConfig.contact.phone}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>Thorough job site cleanup on every tree and landscape project</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar Info Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6 sm:p-8 space-y-5">
                <h3 className="text-xl font-bold font-heading text-neutral-900">
                  Company Headquarters & Service Area
                </h3>

                <div className="space-y-3 text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                    <div>
                      <strong className="block text-neutral-900">Address:</strong>
                      <span>{businessConfig.contact.address.formatted}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-accent shrink-0 mt-1" />
                    <div>
                      <strong className="block text-neutral-900">Phone / Text:</strong>
                      <a href={businessConfig.contact.telLink} className="text-primary font-bold underline">
                        {businessConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200">
                  <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-3">
                    Primary Service Communities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {businessConfig.serviceAreas.primary.map((area) => (
                      <span
                        key={area}
                        className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-800"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="w-full py-3.5 px-6 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm text-center block transition-colors"
                  >
                    Request a Free Estimate
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
