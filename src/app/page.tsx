import React, { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { BeforeAfterSlider } from '@/components/sections/BeforeAfterSlider';
import { SampleReviews } from '@/components/sections/SampleReviews';
import { EstimateForm } from '@/components/forms/EstimateForm';
import { getServices, getProjects } from '@/lib/cms';

export default async function HomePage() {
  const services = await getServices();
  const projects = await getProjects();

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-neutral-900 text-white overflow-hidden py-20">
        <Image
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=80"
          alt="Sample Landscaping Concept"
          fill
          priority
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/60 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-6 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sample Website Concept by Valentine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading tracking-tight max-w-4xl mx-auto leading-tight">
            Crafting Premium Outdoor Living Experiences in Central NC
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-neutral-300 max-w-2xl mx-auto font-normal">
            A high-converting website concept built for residential landscaping, hardscaping, and turf maintenance contractors.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-base transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <span>Explore Quote Concept</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base transition-colors backdrop-blur-sm border border-white/20"
            >
              View Sample Portfolio
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Sample Website Layout</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Mobile-First & System Dark Mode</span>
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Built by Valentine</span>
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Centerpiece: Before & After Slider */}
      <BeforeAfterSlider />

      {/* Services Overview */}
      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold font-heading text-neutral-900 dark:text-white">
              Sample Services Showcase
            </h2>
            <p className="mt-4 text-neutral-600 dark:text-neutral-300">
              Clear service cards tailored for local search queries and residential clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => (
              <div
                key={service.id}
                className="group p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden mb-5">
                  <Image
                    src={service.image}
                    alt={service.name || 'Sample Service'}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-bold font-heading text-neutral-900 dark:text-white mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-4">
                  {service.shortDescription}
                </p>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-primary dark:text-primary-light inline-flex items-center gap-1 hover:underline"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Reviews Block */}
      <SampleReviews />

      {/* Lead Capture Estimate Form */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-800/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold font-heading text-neutral-900 dark:text-white">
              Interactive Estimate Form Demo
            </h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              Test the lead generation workflow below with instant validation and analytics tracking.
            </p>
          </div>
          <Suspense fallback={<div className="text-center py-10 text-neutral-500">Loading estimate form...</div>}>
            <EstimateForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}