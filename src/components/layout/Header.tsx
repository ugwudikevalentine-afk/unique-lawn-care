"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Sun, Moon } from "lucide-react";
import { businessConfig } from "@/config/business";
import { mainNavigation } from "@/config/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { resolved, setTheme, mounted } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    setTheme(resolved === "dark" ? "light" : "dark");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-sm border-b border-neutral-200 dark:border-neutral-800 py-3"
          : "bg-white dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl sm:text-2xl font-heading font-bold text-primary-dark dark:text-primary-light tracking-tight group-hover:text-primary transition-colors">
            {businessConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {mainNavigation.map((item) => {
            if (item.cta) return null;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  active
                    ? "text-primary dark:text-primary-light font-semibold"
                    : "text-neutral-700 dark:text-neutral-200 hover:text-primary dark:hover:text-primary-light"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary dark:bg-primary-light rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Bar */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Theme Toggle Button */}
          {mounted && (
            <button
              onClick={() => { toggleTheme(); trackEvent("toggle_dark_mode", { new_theme: resolved === "dark" ? "light" : "dark" }); }}
              aria-label="Toggle dark mode"
              className="p-2.5 rounded-lg text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {resolved === "dark" ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-neutral-600" />
              )}
            </button>
          )}

          {/* Desktop Call Link */}
          <a
            href={`tel:+1${businessConfig.phone}`} onClick={() => trackEvent("click_phone", { location: "header" })}
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:text-primary dark:hover:text-primary-light transition-colors"
          >
            <Phone className="w-4 h-4 text-primary dark:text-primary-light" />
            <span>{businessConfig.phoneDisplay}</span>
          </a>

          {/* Free Estimate CTA */}
          <Link
            href="/contact" onClick={() => trackEvent("click_estimate_cta", { location: "header" })}
            className="px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Free Estimate
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-4 pt-4 pb-6 space-y-3">
          {mainNavigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                  active
                    ? "bg-primary/10 text-primary dark:text-primary-light font-semibold"
                    : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800">
            <a
              href={`tel:+1${businessConfig.phone}`} onClick={() => trackEvent("click_phone", { location: "header" })}
              className="flex items-center gap-2 px-3 py-2 text-base font-semibold text-neutral-800 dark:text-neutral-200"
            >
              <Phone className="w-5 h-5 text-primary dark:text-primary-light" />
              <span>{businessConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}