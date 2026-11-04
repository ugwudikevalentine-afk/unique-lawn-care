"use client";

import { Suspense } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { businessConfig } from "@/config/business";
import { faqItems } from "@/config/faq";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { FaqAccordion } from "@/components/ui/Accordion";
import { AnimateOnScroll } from "@/components/animation/AnimateOnScroll";

const contactFaqs = faqItems.filter(
  (f) => f.page === "contact" || f.page === "both"
);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: contactFaqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

function ContactContent() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="relative h-[35vh] md:h-[45vh] min-h-[280px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&h=800&fit=crop&q=80"
            alt="Beautiful residential landscape at golden hour"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/40 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 lg:px-16 pb-10 md:pb-14 w-full">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-3">
            Get Your Free Estimate
          </h1>
          <p className="text-white/85 text-lg md:text-xl max-w-2xl leading-relaxed">
            Tell us about your project and we will get back to you within one
            business day. No obligation. No pressure.
          </p>
        </div>
      </section>

      {/* Form + Contact Info */}
      <SectionContainer variant="white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <AnimateOnScroll>
              <EstimateForm />
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll delay={0.15}>
            <aside className="space-y-8">
              <div>
                <h2 className="font-heading text-xl font-bold text-neutral-900 dark:text-neutral-50 mb-5">
                  Other Ways to Reach Us
                </h2>
                <ul className="space-y-4">
                  <li>
                    <a
                      href={`tel:+1${businessConfig.phone}`}
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-card bg-primary-lightest flex items-center justify-center shrink-0 group-hover:bg-primary-light transition-colors">
                        <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">Phone</p>
                        <p className="text-primary font-semibold group-hover:underline">
                          {businessConfig.phoneDisplay}
                        </p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${businessConfig.email}`}
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-card bg-primary-lightest flex items-center justify-center shrink-0 group-hover:bg-primary-light transition-colors">
                        <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">Email</p>
                        <p className="text-primary font-semibold group-hover:underline break-all">
                          {businessConfig.email}
                        </p>
                      </div>
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-card bg-primary-lightest flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">Service Area</p>
                      <p className="text-neutral-700 dark:text-neutral-200 text-sm">
                        {businessConfig.serviceArea.slice(0, 5).join(", ")} &amp; more
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-card bg-primary-lightest flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">Hours</p>
                      <ul className="text-neutral-700 dark:text-neutral-200 text-sm space-y-0.5">
                        {businessConfig.hours.map((h) => (
                          <li key={h.day}>
                            {h.day}: {h.hours}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-primary-lightest rounded-card p-5">
                <p className="text-sm font-semibold text-primary-dark mb-1">
                  Prefer to talk?
                </p>
                <p className="text-sm text-neutral-700 dark:text-neutral-200 mb-3">
                  Give us a call and we will discuss your project over the phone.
                </p>
                <a
                  href={`tel:+1${businessConfig.phone}`}
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {businessConfig.phoneDisplay}
                </a>
              </div>
            </aside>
          </AnimateOnScroll>
        </div>
      </SectionContainer>

      {/* FAQ */}
      <SectionContainer variant="light">
        <div className="max-w-3xl mx-auto">
          <AnimateOnScroll className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">
              Questions
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50">
              Frequently Asked Questions
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <FaqAccordion items={contactFaqs} />
          </AnimateOnScroll>
        </div>
      </SectionContainer>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense>
      <ContactContent />
    </Suspense>
  );
}