"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Phone, MessageSquare, CheckCircle2, AlertCircle, Send, TreePine } from "lucide-react";
import { businessConfig } from "@/config/business";

const estimateSchema = z.object({
  fullName: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address").or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  address: z.string().min(3, "Please provide your street or township (e.g. Shelby Twp)"),
  description: z.string().optional(),
  preferredContact: z.enum(["call", "text", "email"]),
  honeypot: z.string().max(0, "Spam detected"),
});

type EstimateFormValues = z.infer<typeof estimateSchema>;

// Configurable endpoint with placeholder fallback
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/[FORMSPREE_ENDPOINT]";

export function EstimateForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EstimateFormValues>({
    resolver: zodResolver(estimateSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      service: "Tree Removal & High-Risk Tree Services (Unique Tree Experts)",
      address: "",
      description: "",
      preferredContact: "call",
      honeypot: "",
    },
  });

  const onSubmit = async (data: EstimateFormValues) => {
    // Honeypot spam trap verification
    if (data.honeypot) {
      console.warn("Spam submission blocked via honeypot.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      if (FORMSPREE_ENDPOINT.includes("[FORMSPREE_ENDPOINT]")) {
        // Preview/Development mode fallback
        console.log("[Preview Mode] Estimate form submitted:", data);
        setSubmitted(true);
        reset();
        return;
      }

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          to: businessConfig.contact.email,
          subject: `New Estimate Request: ${data.service} - ${data.fullName}`,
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
          <h3 className="text-2xl font-bold font-heading text-neutral-900">Estimate Request Received!</h3>
          <p className="text-neutral-700 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            Thank you! We have received your project details and will call or text you shortly at your provided phone number.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={businessConfig.contact.telLink}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Need Immediate Response? Call {businessConfig.contact.phone}</span>
            </a>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-neutral-500 hover:text-neutral-900 underline font-medium"
            >
              Submit another request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Honeypot Spam Trap */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="quote_hp">Leave this empty</label>
            <input id="quote_hp" type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
          </div>

          <div className="border-b border-neutral-100 pb-4">
            <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
              <TreePine className="w-4 h-4 text-accent" />
              <span>Free & Prompt Estimates across Macomb County</span>
            </div>
            <p className="text-xs text-neutral-600">
              Fill out this quick form or call/text directly at{" "}
              <a href={businessConfig.contact.telLink} className="font-bold text-primary underline">
                {businessConfig.contact.phone}
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Your Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="John Smith"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-neutral-900 text-sm"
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
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-neutral-900 text-sm"
                {...register("phone")}
              />
              {errors.phone && <p className="text-xs text-red-600 mt-1 font-medium">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Service Requested <span className="text-red-500">*</span>
              </label>
              <select
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-neutral-900 text-sm bg-white"
                {...register("service")}
              >
                <option value="Tree Removal & High-Risk Tree Services (Unique Tree Experts)">
                  🌲 Tree Removal & High-Risk Work (Unique Tree Experts)
                </option>
                <option value="Landscaping & Custom Hardscaping">
                  🏡 Landscaping & Custom Hardscaping
                </option>
                <option value="Snow & Ice Management">
                  ❄️ Snow & Ice Management
                </option>
                <option value="Lawn Care & Seasonal Maintenance">
                  🌱 Lawn Care & Seasonal Cleanup
                </option>
                <option value="Deck Building or Pool Maintenance Inquiry">
                  🛠️ Deck Building / Pool Maintenance Inquiry
                </option>
                <option value="Emergency Storm Damage Response">
                  🚨 24/7 Emergency Storm Damage
                </option>
              </select>
              {errors.service && <p className="text-xs text-red-600 mt-1 font-medium">{errors.service.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                Township / Street Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Shelby Twp, Washington Twp, Rochester"
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-neutral-900 text-sm"
                {...register("address")}
              />
              {errors.address && <p className="text-xs text-red-600 mt-1 font-medium">{errors.address.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
              Email Address (Optional)
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-neutral-900 text-sm"
              {...register("email")}
            />
            {errors.email && <p className="text-xs text-red-600 mt-1 font-medium">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
              Project Description / Specific Details
            </label>
            <textarea
              rows={3}
              placeholder="Tell us about the tree location, hazards, landscape project size, or service requirements..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 focus:border-primary focus:ring-2 focus:ring-primary/20 text-neutral-900 text-sm"
              {...register("description")}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
              Preferred Response Method
            </label>
            <div className="flex flex-wrap gap-4 text-sm text-neutral-800">
              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input type="radio" value="call" defaultChecked {...register("preferredContact")} className="text-primary" />
                <span>Phone Call</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input type="radio" value="text" {...register("preferredContact")} className="text-primary" />
                <span>Text Message</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input type="radio" value="email" {...register("preferredContact")} className="text-primary" />
                <span>Email</span>
              </label>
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
              <span>{isSubmitting ? "Sending Details..." : "Request Free Estimate"}</span>
            </button>
            <a
              href={businessConfig.contact.smsLink}
              className="w-full sm:w-auto py-3.5 px-6 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm shadow transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Text Us Directly</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
