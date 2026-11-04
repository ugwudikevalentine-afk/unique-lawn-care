import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { services } from "@/config/services";
import { faqItems } from "@/config/faq";

export default function ServicesPage() {
  const servicesFaqs = faqItems.filter((f) => f.page === "services" || f.page === "both");

  return (
    <div className="bg-white dark:bg-neutral-900 transition-colors">
      {/* Header */}
      <section className="bg-primary-dark text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimateOnScroll>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold">
              Landscaping Services in Raleigh-Durham
            </h1>
            <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
              From weekly lawn maintenance to full property transformations, we offer reliable outdoor care tailored to the Triangle.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 lg:py-24 bg-white dark:bg-neutral-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
              >
                <AnimateOnScroll className={isEven ? "lg:order-1" : "lg:order-2"}>
                  <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-elevated">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll delay={0.2} className={isEven ? "lg:order-2" : "lg:order-1"}>
                  <div>
                    <span className="text-xs font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
                      Service #{index + 1}
                    </span>
                    <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
                      {service.name}
                    </h2>
                    <p className="mt-4 text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {service.fullDescription}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-primary-lightest dark:bg-primary-dark/40 flex items-center justify-center text-primary dark:text-primary-light shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg shadow-sm transition-all"
                      >
                        Request an Estimate for {service.name}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </AnimateOnScroll>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-neutral-50 dark:bg-neutral-800/50 transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <span className="text-sm font-heading font-bold uppercase tracking-wider text-primary dark:text-primary-light">
              Service Questions
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-neutral-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2} className="mt-10">
            <FaqAccordion items={servicesFaqs} />
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </div>
  );
}