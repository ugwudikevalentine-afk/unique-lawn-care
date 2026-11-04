"use client";

import { Phone, FileText } from "lucide-react";
import Link from "next/link";
import { businessConfig } from "@/config/business";

export function MobileActionBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 shadow-[0_-2px_10px_rgba(0,0,0,0.08)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex">
        <a
          href={`tel:+1${businessConfig.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 active:bg-neutral-100 transition-colors border-r border-neutral-200 dark:border-neutral-700 min-h-[52px]"
          aria-label={`Call ${businessConfig.phoneDisplay}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Now
        </a>
        <Link
          href="/contact"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white bg-primary hover:bg-primary-dark active:bg-primary-dark transition-colors min-h-[52px]"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Free Estimate
        </Link>
      </div>
    </div>
  );
}
