import React from "react";
import { Phone, MessageSquare } from "lucide-react";
import { businessConfig } from "@/config/business";

export function DemoBanner() {
  return (
    <div className="bg-primary-dark text-white text-xs py-1.5 px-4 border-b border-primary/40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-semibold tracking-wide">Website preview. Not final.</span>
          <span className="hidden sm:inline text-neutral-300">
            Celebrating {businessConfig.yearsInBusiness} years in Shelby Township & Macomb County
          </span>
        </div>
        <div className="flex items-center gap-4 font-medium">
          <a
            href={businessConfig.contact.telLink}
            className="flex items-center gap-1 hover:text-accent-light transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-accent-light" />
            <span>Call {businessConfig.contact.phone}</span>
          </a>
          <a
            href={businessConfig.contact.smsLink}
            className="hidden sm:flex items-center gap-1 hover:text-accent-light transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-accent-light" />
            <span>Text Us</span>
          </a>
        </div>
      </div>
    </div>
  );
}
