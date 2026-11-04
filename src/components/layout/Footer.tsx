import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { businessConfig } from "@/config/business";
import { mainNavigation } from "@/config/navigation";
import { services } from "@/config/services";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
};

export default function Footer() {
  const year = new Date().getFullYear();
  const hoursText = businessConfig.hours
    .map((h) => h.day + ": " + h.hours)
    .join(" | ");

  return (
    <footer className="bg-primary-dark dark:bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="text-xl font-heading font-bold text-white">
              {businessConfig.name}
            </Link>
            <p className="mt-3 text-sm text-white/70 dark:text-neutral-400 max-w-xs">
              {businessConfig.tagline}. Serving the Raleigh-Durham area with pride since 2012.
            </p>
            <div className="flex gap-3 mt-5">
              {businessConfig.socialLinks.map((link) => {
                const Icon = iconMap[link.platform];
                if (!Icon) return null;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-white/90">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {mainNavigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 dark:text-neutral-400 hover:text-white dark:hover:text-primary-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-white/90">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 5).map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={"/services#" + svc.slug}
                    className="text-sm text-white/70 dark:text-neutral-400 hover:text-white dark:hover:text-primary-light transition-colors"
                  >
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-white/90">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-primary-light shrink-0" />
                <a
                  href={"tel:+1" + businessConfig.phone}
                  className="text-sm text-white/70 dark:text-neutral-400 hover:text-white transition-colors"
                >
                  {businessConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-primary-light shrink-0" />
                <a
                  href={"mailto:" + businessConfig.email}
                  className="text-sm text-white/70 dark:text-neutral-400 hover:text-white transition-colors"
                >
                  {businessConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-light shrink-0" />
                <span className="text-sm text-white/70 dark:text-neutral-400">
                  {businessConfig.serviceArea.slice(0, 4).join(", ")} and more
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-primary-light shrink-0" />
                <span className="text-sm text-white/70 dark:text-neutral-400">
                  {hoursText}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/50 dark:text-neutral-500">
            {"\u00A9"} {year} {businessConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/50 dark:text-neutral-500">
            Licensed and Insured | NC Landscape Contractor
          </p>
        </div>
      </div>
    </footer>
  );
}