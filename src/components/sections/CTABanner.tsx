import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, TreePine } from "lucide-react";
import { businessConfig } from "@/config/business";

export function CTABanner() {
  return (
    <section className="bg-neutral-900 text-white py-14 sm:py-16 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider mb-4">
          <TreePine className="w-3.5 h-3.5" />
          <span>Serving Macomb & Oakland County Since {businessConfig.foundedYear}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
          Ready for a Free, Honest Project Estimate?
        </h2>
        <p className="mt-3 text-neutral-300 text-sm sm:text-base">
          Get in touch today for expert tree removal, custom hardscaping, or winter snow management.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={businessConfig.contact.telLink}
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-accent hover:bg-accent-dark text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {businessConfig.contact.phone}</span>
          </a>

          <a
            href={businessConfig.contact.smsLink}
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Text Us</span>
          </a>

          <Link
            href="/contact"
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center gap-1.5 transition-colors border border-white/20"
          >
            <span>Online Form</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
