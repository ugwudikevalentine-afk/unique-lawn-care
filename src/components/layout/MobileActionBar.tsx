import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ClipboardList } from "lucide-react";
import { businessConfig } from "@/config/business";

export function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-neutral-200 shadow-elevated p-2.5 sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={businessConfig.contact.telLink}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-accent text-white font-bold text-sm shadow active:scale-[0.98] transition-all"
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-primary text-white font-bold text-sm shadow active:scale-[0.98] transition-all"
        >
          <ClipboardList className="w-4 h-4" />
          <span>Free Quote</span>
        </Link>
      </div>
    </div>
  );
}
