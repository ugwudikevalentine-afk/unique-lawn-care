import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { businessConfig } from "@/config/business";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-neutral-50 px-4 py-16">
      <div className="max-w-md w-full text-center bg-white p-8 rounded-xl border border-neutral-200 shadow-sm">
        <span className="text-5xl font-black font-heading text-primary">404</span>
        <h1 className="text-2xl font-bold font-heading text-neutral-900 mt-2 mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-neutral-600 mb-6">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm inline-flex items-center justify-center transition-colors"
          >
            Request an Estimate
          </Link>
        </div>
      </div>
    </div>
  );
}
