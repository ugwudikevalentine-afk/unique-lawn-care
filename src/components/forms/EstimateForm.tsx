"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { estimateFormSchema, type EstimateFormValues } from "@/lib/validation";
import { submitEstimateForm } from "@/lib/form-submission";
import { services } from "@/config/services";
import { businessConfig } from "@/config/business";
import { cn } from "@/lib/utils";

const timelineOptions = [
  { value: "", label: "Select a timeline (optional)" },
  { value: "asap", label: "As soon as possible" },
  { value: "2-weeks", label: "Within 2 weeks" },
  { value: "month", label: "Within a month" },
  { value: "planning", label: "Just planning ahead" },
];

const referralOptions = [
  { value: "", label: "Select one (optional)" },
  { value: "google", label: "Google Search" },
  { value: "referral", label: "Friend or Neighbor" },
  { value: "social", label: "Social Media" },
  { value: "drive-by", label: "Drove by a Job Site" },
  { value: "other", label: "Other" },
];

export function EstimateForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EstimateFormValues>({
    resolver: zodResolver(estimateFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      service: "",
      address: "",
      description: "",
      timeline: "",
      referral: "",
      honeypot: "",
    },
  });

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (serviceParam) {
      const match = services.find((s) => s.slug === serviceParam);
      if (match) {
        setValue("service", match.slug);
      }
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data: EstimateFormValues) => {
    if (data.honeypot) return;

    setStatus("submitting");
    setErrorMessage("");

    const result = await submitEstimateForm(data);

    if (result.success) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMessage(result.error);
    }
  };

  if (status === "success") {
    return (
      <div className="bg-primary-lightest border border-primary-light rounded-card p-8 md:p-10 text-center">
        <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-bold text-neutral-900 mb-3">
          Thank You!
        </h3>
        <p className="text-neutral-700 leading-relaxed mb-2">
          We have received your estimate request and will get back to you within
          one business day.
        </p>
        <p className="text-neutral-700 leading-relaxed mb-6">
          Need to reach us sooner? Call{" "}
          <a
            href={`tel:+1${businessConfig.phone}`}
            className="text-primary font-semibold underline underline-offset-4"
          >
            {businessConfig.phoneDisplay}
          </a>
          .
        </p>
        <button
          onClick={() => {
            reset();
            setStatus("idle");
          }}
          className="text-sm font-semibold text-primary underline underline-offset-4 hover:text-primary-dark transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  const inputClass = (field: keyof EstimateFormValues) =>
    cn(
      "w-full rounded-card border px-4 py-3 text-base text-neutral-900 bg-white transition-colors duration-fast",
      "placeholder:text-neutral-400",
      "focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary",
      errors[field]
        ? "border-semantic-error focus:ring-semantic-error/30"
        : "border-neutral-200"
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      {/* Error Banner */}
      {status === "error" && (
        <div
          className="flex items-start gap-3 bg-red-50 border border-semantic-error/30 rounded-card p-4"
          role="alert"
        >
          <AlertCircle className="h-5 w-5 text-semantic-error shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-semantic-error font-medium text-sm">
              {errorMessage}
            </p>
            <p className="text-semantic-error/80 text-sm mt-1">
              You can also call us at{" "}
              <a
                href={`tel:+1${businessConfig.phone}`}
                className="font-semibold underline"
              >
                {businessConfig.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {/* Required Fields */}
      <fieldset className="space-y-5">
        <legend className="font-heading text-lg font-semibold text-neutral-900 mb-1">
          Your Information
        </legend>

        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-neutral-900 mb-1.5">
            Full Name <span className="text-semantic-error" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={inputClass("fullName")}
            placeholder="John Smith"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-sm text-semantic-error flex items-center gap-1" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-neutral-900 mb-1.5">
              Email <span className="text-semantic-error" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClass("email")}
              placeholder="john@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-sm text-semantic-error flex items-center gap-1" role="alert">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-neutral-900 mb-1.5">
              Phone <span className="text-semantic-error" aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              aria-required="true"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={inputClass("phone")}
              placeholder="(555) 123-4567"
              {...register("phone")}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1.5 text-sm text-semantic-error flex items-center gap-1" role="alert">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-neutral-900 mb-1.5">
            Service Interest <span className="text-semantic-error" aria-hidden="true">*</span>
          </label>
          <select
            id="service"
            aria-required="true"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={cn(inputClass("service"), "appearance-none pr-10")}
            {...register("service")}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="other">Other / Not Sure</option>
          </select>
          {errors.service && (
            <p id="service-error" className="mt-1.5 text-sm text-semantic-error flex items-center gap-1" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.service.message}
            </p>
          )}
        </div>
      </fieldset>

      {/* Optional Fields */}
      <fieldset className="space-y-5 pt-4 border-t border-neutral-200">
        <legend className="font-heading text-lg font-semibold text-neutral-900 mb-1">
          Additional Details{" "}
          <span className="text-sm font-normal text-neutral-400">(optional)</span>
        </legend>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-neutral-900 mb-1.5">
            Property Address or Zip Code
          </label>
          <input
            id="address"
            type="text"
            autoComplete="street-address"
            className={inputClass("address")}
            placeholder="123 Main St, Raleigh, NC"
            {...register("address")}
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-neutral-900 mb-1.5">
            Tell Us About Your Project
          </label>
          <textarea
            id="description"
            rows={4}
            className={cn(inputClass("description"), "resize-y min-h-[100px]")}
            placeholder="Describe what you need done, any specific concerns, or questions you have..."
            {...register("description")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="timeline" className="block text-sm font-medium text-neutral-900 mb-1.5">
              Preferred Timeline
            </label>
            <select
              id="timeline"
              className={cn(inputClass("timeline"), "appearance-none pr-10")}
              {...register("timeline")}
            >
              {timelineOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="referral" className="block text-sm font-medium text-neutral-900 mb-1.5">
              How Did You Hear About Us?
            </label>
            <select
              id="referral"
              className={cn(inputClass("referral"), "appearance-none pr-10")}
              {...register("referral")}
            >
              {referralOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-card text-base font-semibold transition-all duration-fast min-h-[48px]",
          "bg-primary text-white hover:bg-primary-dark active:scale-[0.98]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-light",
          "disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
        )}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Send Estimate Request"
        )}
      </button>
    </form>
  );
}