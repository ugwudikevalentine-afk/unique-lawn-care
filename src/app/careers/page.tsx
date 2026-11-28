import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Truck, Clock, DollarSign, Phone, ShieldAlert } from "lucide-react";
import { businessConfig } from "@/config/business";
import { careersConfig } from "@/config/careers";
import { CareersForm } from "@/components/forms/CareersForm";

export const metadata: Metadata = {
  title: `Careers & Crew Openings | ${businessConfig.name} - Shelby Twp, MI`,
  description: `Now hiring Seasonal Crew and Year-Round / On-Call Tree & Snow Operators in Shelby Township, MI. Competitive pay based on experience. Apply online or call ${businessConfig.contact.phone}.`,
};

export default function CareersPage() {
  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-neutral-900 text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider mb-4">
              <Truck className="w-3.5 h-3.5" />
              <span>Now Hiring Crew Members • Shelby Township, MI</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
              {careersConfig.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              {careersConfig.subheadline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 text-emerald-300 font-bold">
                <DollarSign className="w-4 h-4" />
                <span>Competitive Pay Based on Experience</span>
              </div>
              <a
                href={businessConfig.contact.telLink}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call or Text: {businessConfig.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Open Crew Positions */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {careersConfig.positions.map((pos) => (
              <div
                key={pos.id}
                className="bg-white rounded-xl border border-neutral-200 shadow-card p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded bg-primary-light text-primary text-xs font-bold uppercase tracking-wider">
                      {pos.type}
                    </span>
                    <span className="text-xs font-bold text-accent bg-accent-light px-2.5 py-1 rounded">
                      {pos.pay}
                    </span>
                  </div>

                  <h2 className="text-2xl font-extrabold font-heading text-neutral-900 mb-2">
                    {pos.title}
                  </h2>
                  <p className="text-sm text-neutral-700 mb-6 leading-relaxed">{pos.description}</p>

                  <div className="space-y-5">
                    <div>
                      <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-primary" />
                        <span>Core Requirements</span>
                      </h3>
                      <ul className="space-y-2">
                        {pos.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2 text-sm text-neutral-800">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-neutral-100">
                      <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>Crew Expectations</span>
                      </h3>
                      <ul className="space-y-2">
                        {pos.expectations.map((exp) => (
                          <li key={exp} className="flex items-start gap-2 text-sm text-neutral-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                            <span>{exp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100">
                  <a
                    href="#apply-form"
                    className="inline-flex items-center justify-center w-full py-3 px-4 rounded-lg bg-neutral-900 hover:bg-primary text-white font-bold text-sm transition-colors"
                  >
                    Apply for {pos.title.split("(")[0].trim()}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Authentic Crew Work Equipment Photo (Rule: Single work photo only if fits well) */}
          <div className="max-w-3xl mx-auto mb-16 rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-card">
            <div className="relative aspect-[16/9] bg-neutral-900">
              <Image
                src="/images/unique-trailer-hedge-trimming.webp"
                alt="Unique Lawn Care crew member trimming a tall privacy hedge from company equipment"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
            </div>
            <div className="p-4 bg-neutral-50 text-center text-xs text-neutral-600 font-medium">
              Unique Lawn Care LLC field operations in Shelby Township & surrounding communities.
            </div>
          </div>

          {/* Application Form Section */}
          <div id="apply-form" className="max-w-3xl mx-auto scroll-mt-24">
            <div className="text-center mb-8">
              <span className="text-xs font-bold text-primary uppercase tracking-wider">Apply Online</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 mt-1">
                Crew Application Form
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Complete the short application below. You can also text your name and experience directly to{" "}
                <a href={businessConfig.contact.smsLink} className="font-bold text-primary underline">
                  {businessConfig.contact.phone}
                </a>
                .
              </p>
            </div>

            <CareersForm />
          </div>
        </div>
      </section>
    </div>
  );
}
