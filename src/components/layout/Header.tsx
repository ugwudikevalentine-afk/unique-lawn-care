"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MessageSquare, Menu, X, TreePine } from "lucide-react";
import { businessConfig } from "@/config/business";
import { navigationConfig } from "@/config/navigation";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Mark (Non-wrapping typographic logo) */}
          <Link href="/" className="flex flex-col group py-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-black font-heading text-primary tracking-tight whitespace-nowrap">
                Unique Lawn Care
              </span>
              <span className="text-xs font-bold text-accent px-1.5 py-0.5 bg-accent-light/50 rounded border border-accent/20">
                LLC
              </span>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-700">
              <TreePine className="w-3 h-3 text-accent" />
              <span className="text-primary font-bold">Unique Tree Experts</span>
              <span className="hidden sm:inline text-neutral-400">| Since 2003</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navigationConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-neutral-700 hover:text-primary transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={businessConfig.contact.telLink}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-primary font-bold text-sm border border-neutral-200 transition-colors"
            >
              <Phone className="w-4 h-4 text-accent" />
              <span>{businessConfig.contact.phone}</span>
            </a>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-sm transition-colors"
            >
              Free Estimate
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={businessConfig.contact.telLink}
              className="p-2 text-primary hover:bg-neutral-100 rounded-lg sm:hidden"
              aria-label="Call Unique Lawn Care"
            >
              <Phone className="w-5 h-5 text-accent" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-700 hover:bg-neutral-100 rounded-lg focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pb-2">
            <a
              href={businessConfig.contact.telLink}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-accent text-white font-bold text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <a
              href={businessConfig.contact.smsLink}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-primary text-white font-bold text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Text Us</span>
            </a>
          </div>

          <nav className="flex flex-col space-y-1">
            {navigationConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-neutral-900 hover:bg-neutral-100 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-2 border-t border-neutral-100">
            <p className="text-xs text-neutral-500 font-medium text-center">
              Shelby Twp • Washington Twp • Rochester • Rochester Hills
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
