import React from 'react';
import Link from 'next/link';
import { Trees, Phone, Mail, MapPin } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { mainNavigation } from '@/config/navigation';

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white">
                <Trees className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-lg text-white">
                Oakline Outdoor <span className="text-xs font-normal text-amber-400 font-sans block">(Sample Demo)</span>
              </span>
            </div>
            <p className="text-sm text-neutral-400">
              Sample landscaping website layout designed to demonstrate modern digital experiences for outdoor contractors.
            </p>
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
              Sample website created by Valentine. Not a commercial landscaping business.
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-primary-light transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-4">
              Sample Services
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>Hardscaping & Patios</li>
              <li>Turf & Lawn Care</li>
              <li>Yard Drainage Systems</li>
              <li>Landscape Lighting</li>
              <li>3D Outdoor Design</li>
            </ul>
          </div>

          {/* Column 4: Contact Concept */}
          <div>
            <h3 className="text-white font-heading font-semibold text-sm tracking-wider uppercase mb-4">
              Demo Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary-light shrink-0" />
                <span>{businessConfig.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary-light shrink-0" />
                <span>{businessConfig.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-primary-light shrink-0" />
                <span>{businessConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Oakline Outdoor Co. Concept by Valentine. All sample rights reserved.</p>
          <p className="text-amber-400 font-medium">Sample Portfolio Demo Website</p>
        </div>
      </div>
    </footer>
  );
}