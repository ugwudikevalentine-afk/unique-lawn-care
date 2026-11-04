"use client";

type EventName =
  | "click_phone"
  | "submit_estimate"
  | "click_estimate_cta"
  | "select_service_filter"
  | "toggle_dark_mode";

interface EventProps {
  [key: string]: string | number | boolean;
}

export function trackEvent(name: EventName, properties?: EventProps) {
  if (typeof window === "undefined") return;

  // Development logging
  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics Event]: ${name}`, properties || {});
  }

  // Window custom event dispatcher for external providers (GA4, Plausible, PostHog, Vercel)
  try {
    const event = new CustomEvent("oakline_analytics", {
      detail: { name, properties, timestamp: new Date().toISOString() },
    });
    window.dispatchEvent(event);
  } catch (err) {
    // Ignore event dispatch errors
  }
}