import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, TreePine, ShieldCheck, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";
import { navigationConfig } from "@/config/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-24 lg:pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <div>
              <span className="text-2xl font-black font-heading text-white tracking-tight">
                Unique Lawn Care <span className="text-xs text-accent-light font-bold">LLC</span>
              </span>
              <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 mt-1">
                <TreePine className="w-4 h-4" />
                <span>DBA Unique Tree Experts</span>
              </p>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Serving the community since {businessConfig.foundedYear}. Specializing in professional tree removal,
              high-risk removals, landscaping, and winter snow and ice management.
            </p>
            {businessConfig.flags.SHOW_INSURED && (
              <div className="p-3 rounded-lg bg-neutral-800 border border-neutral-700 text-xs text-neutral-300 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{businessConfig.flags.INSURANCE_STATEMENT}</span>
              </div>
            )}
          </div>

          {/* Column 2: Direct Contact */}
          <div className="space-y-3">
            <h3 className="text-base font-bold font-heading text-white">Direct Contact</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={businessConfig.contact.telLink}
                  className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-light" />
                  <span>Call: {businessConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={businessConfig.contact.smsLink}
                  className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-light" />
                  <span>Text: {businessConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${businessConfig.contact.email}`}
                  className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-accent-light" />
                  <span className="break-all">{businessConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-neutral-300">
                <MapPin className="w-4 h-4 text-accent-light shrink-0 mt-0.5" />
                <span>{businessConfig.contact.address.formatted}</span>
              </li>
            </ul>
            <p className="text-xs text-emerald-400 font-semibold pt-1">
              {businessConfig.contact.emergency}
            </p>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-3">
            <h3 className="text-base font-bold font-heading text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {navigationConfig.footerNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-600" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Service Communities */}
          <div className="space-y-3">
            <h3 className="text-base font-bold font-heading text-white">Service Areas</h3>
            <p className="text-xs text-neutral-400 leading-relaxed mb-2">
              Proudly serving homeowners, commercial properties, and municipalities throughout:
            </p>
            <ul className="space-y-1.5 text-sm text-neutral-300 font-medium">
              {businessConfig.serviceAreas.primary.map((area) => (
                <li key={area} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-light" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <p className="text-xs text-neutral-500 italic">
                Also available: Deck Building and Pool Maintenance upon request.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            &copy; {currentYear} {businessConfig.legalName}. All rights reserved. Serving the community since {businessConfig.foundedYear}.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/careers" className="hover:text-neutral-300 transition-colors">
              Careers & Hiring
            </Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-neutral-300 transition-colors">
              Contact & Estimates
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
