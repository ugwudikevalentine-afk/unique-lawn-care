import React, { Suspense } from "react";
import { Metadata } from "next";
import { Phone, MessageSquare, Mail, MapPin, Clock, AlertTriangle } from "lucide-react";
import { businessConfig } from "@/config/business";
import { EstimateForm } from "@/components/forms/EstimateForm";

export const metadata: Metadata = {
  title: `Contact & Free Estimate | ${businessConfig.name} - ${businessConfig.contact.phone}`,
  description: `Call or text ${businessConfig.contact.phone} for a free tree removal, landscaping, or snow management estimate in Shelby Township, MI.`,
};

export default function ContactPage() {
  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <section className="bg-neutral-900 text-white py-14 sm:py-16 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider mb-3">
              <span>Fast Free Estimates • Call or Text</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white">
              Contact {businessConfig.name}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-neutral-300">
              Reach out by phone, text message, or the estimate request form below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-neutral-200 p-6 sm:p-8 shadow-sm space-y-6">
                <h2 className="text-xl font-bold font-heading text-neutral-900">
                  Direct Contact Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <a
                    href={businessConfig.contact.telLink}
                    className="p-4 rounded-lg bg-primary text-white hover:bg-primary-dark transition-colors flex items-center gap-3"
                  >
                    <Phone className="w-5 h-5 text-accent-light shrink-0" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-blue-200 font-semibold">
                        Call Us Directly
                      </span>
                      <span className="text-lg font-extrabold">{businessConfig.contact.phone}</span>
                    </div>
                  </a>

                  <a
                    href={businessConfig.contact.smsLink}
                    className="p-4 rounded-lg bg-accent text-white hover:bg-accent-dark transition-colors flex items-center gap-3"
                  >
                    <MessageSquare className="w-5 h-5 text-white shrink-0" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-emerald-100 font-semibold">
                        Send a Text Message
                      </span>
                      <span className="text-lg font-extrabold">{businessConfig.contact.phone}</span>
                    </div>
                  </a>
                </div>

                <div className="space-y-4 pt-4 border-t border-neutral-100 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-neutral-900">Email:</strong>
                      <a
                        href={`mailto:${businessConfig.contact.email}`}
                        className="text-primary hover:underline break-all"
                      >
                        {businessConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-neutral-900">Office Address:</strong>
                      <p className="text-neutral-700">{businessConfig.contact.address.formatted}</p>
                      <a
                        href={businessConfig.contact.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary underline mt-1 inline-block"
                      >
                        Open in Google Maps
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-neutral-900">Hours & Availability:</strong>
                      <p className="text-neutral-700">{businessConfig.contact.hours}</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900 font-semibold">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{businessConfig.contact.emergency}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Estimate Form */}
            <div className="lg:col-span-7">
              <Suspense fallback={<div className="p-8 bg-white rounded-xl border">Loading form...</div>}>
                <EstimateForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
