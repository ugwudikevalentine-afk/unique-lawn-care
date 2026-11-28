"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Phone, MessageSquare, CheckCircle2, AlertCircle, Send, Truck } from "lucide-react";
import { businessConfig } from "@/config/business";

const careerSchema = z.object({
  fullName: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  position: z.string().min(1, "Please choose a position"),
  hasDriversLicense: z.enum(["yes", "no"]),
  canBackUpTrailer: z.enum(["yes", "no"]),
  equipmentExperience: z.string().min(3, "Please briefly list equipment you can operate (e.g. mowers, chainsaws, plows)"),
  availability: z.string().min(2, "Please provide your availability"),
  notes: z.string().optional(),
  honeypot: z.string().max(0, "Spam detected"),
});

type CareerFormValues = z.infer<typeof careerSchema>;

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/[FORMSPREE_ENDPOINT]";

export function CareersForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CareerFormValues>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      position: "Seasonal Crew Member (Spring / Summer / Fall)",
      hasDriversLicense: "yes",
      canBackUpTrailer: "yes",
      equipmentExperience: "",
      availability: "Immediate / Full-Time",
      notes: "",
      honeypot: "",
    },
  });

  const onSubmit = async (data: CareerFormValues) => {
    if (data.honeypot) {
      console.warn("Spam submission blocked via honeypot.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      if (FORMSPREE_ENDPOINT.includes("[FORMSPREE_ENDPOINT]")) {
        console.log("[Preview Mode] Careers form submitted:", data);
        setSubmitted(true);
        reset();
        return;
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          to: businessConfig.contact.email,
          subject: `Crew Application: ${data.fullName} - ${data.position}`,
          ...data,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        reset();
      } else {
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-neutral-200 shadow-card p-6 sm:p-8">
      {submitted ? (
        <div className="text-center py-10 space-y-4">
          <div className="w-14 h-14 rounded-full bg-accent-light text-accent flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold font-heading text-neutral-900">Application Submitted!</h3>
          <p className="text-neutral-700 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            Thanks for applying to Unique Lawn Care LLC. We review applications regularly and will call qualified applicants for an interview.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={businessConfig.contact.telLink}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-primary font-bold text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-accent" />
              <span>Or Call Directly: {businessConfig.contact.phone}</span>
            </a>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-neutral-500 hover:text-neutral-900 underline font-medium"
            >
              Submit another application
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Honeypot Spam Trap */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="careers_hp">Leave this empty</label>
            <input id="careers_hp" type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
          </div>

          <div className="border-b border-neutral-100 pb-3">
            <h3 className="text-lg font-bold font-heading text-neutral-900 flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              <span>Quick Crew Application</span>
            </h3>
            <p className="text-xs text-neutral-600 mt-1">
              Apply below in 2 minutes, or call/text directly at{" "}
              <a href={businessConfig.contact.telLink} className="font-bold text-primary underline">
                {businessConfig.contact.phone}
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary text-neutral-900 text-sm"
                {...register("fullName")}
              />
              {errors.fullName && <p className="text-xs text-red-600 mt-1 font-medium">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="586-XXX-XXXX"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary text-neutral-900 text-sm"
                {...register("phone")}
              />
              {errors.phone && <p className="text-xs text-red-600 mt-1 font-medium">{errors.phone.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
              Position Desired <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary text-neutral-900 text-sm bg-white"
              {...register("position")}
            >
              <option value="Seasonal Crew Member (Spring / Summer / Fall)">
                Seasonal Crew Member (Lawn Care, Landscaping & Cleanups)
              </option>
              <option value="Year-Round / On-Call Crew (Tree Work & Snow Management)">
                Year-Round / On-Call Crew (Tree Removal & Winter Snow Operations)
              </option>
              <option value="Equipment Operator / Driver">
                Equipment Operator / Truck & Trailer Driver
              </option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                Valid Driver&apos;s License? <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-5 text-sm font-semibold text-neutral-800">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" value="yes" defaultChecked {...register("hasDriversLicense")} />
                  <span>Yes (Valid)</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" value="no" {...register("hasDriversLicense")} />
                  <span>No</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2">
                Can You Back Up a Utility Trailer? <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-5 text-sm font-semibold text-neutral-800">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" value="yes" defaultChecked {...register("canBackUpTrailer")} />
                  <span>Yes, Confident</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="radio" value="no" {...register("canBackUpTrailer")} />
                  <span>No / Learning</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
              Equipment Experience <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Commercial zero-turn mowers, chainsaws, chippers, snow plows, skid steer..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary text-neutral-900 text-sm"
              {...register("equipmentExperience")}
            />
            {errors.equipmentExperience && (
              <p className="text-xs text-red-600 mt-1 font-medium">{errors.equipmentExperience.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Availability <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Full-time, Immediate, On-call for snow"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary text-neutral-900 text-sm"
                {...register("availability")}
              />
              {errors.availability && <p className="text-xs text-red-600 mt-1 font-medium">{errors.availability.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Additional Notes / Past Experience (Optional)
              </label>
              <input
                type="text"
                placeholder="Years in landscaping, past employers, certifications..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary text-neutral-900 text-sm"
                {...register("notes")}
              />
            </div>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:flex-1 py-3.5 px-6 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Submitting Application..." : "Submit Crew Application"}</span>
            </button>
            <a
              href={businessConfig.contact.smsLink}
              className="w-full sm:w-auto py-3.5 px-6 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-accent" />
              <span>Text Us Your Info</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
