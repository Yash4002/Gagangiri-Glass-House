"use client";

import Link from "next/link";
import { ArrowUpRight, Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { companyData } from "@/lib/data/companyData";
import { servicesData } from "@/lib/data/servicesData";

export default function Footer() {
  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Featured Projects", href: "/projects" },
    { name: "Materials Showroom", href: "/materials" },
    { name: "Why Gagangiri", href: "/why-us" },
    { name: "Instant Quote Estimator", href: "/contact" },
  ];

  const featuredServices = servicesData.slice(0, 6);

  return (
    <footer className="relative bg-[#060708] border-t border-white/[0.08] text-[#9ea3ae] pt-16 md:pt-24 pb-12 overflow-hidden">
      {/* Background Architectural Grid Accent */}
      <div className="absolute inset-0 architectural-grid-bg opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/[0.08]">
          {/* Brand & Statement (5 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block group mb-6">
                <span className="text-2xl font-light tracking-[0.25em] text-white uppercase group-hover:text-[#dfc8a8] transition-colors block">
                  Gagangiri
                </span>
                <span className="text-xs font-mono tracking-[0.4em] text-[#c5a880] uppercase block mt-0.5">
                  Glass House
                </span>
              </Link>

              <p className="text-sm font-light text-[#9ea3ae] leading-relaxed max-w-sm mb-6">
                {companyData.tagline}
                <br />
                {companyData.subTagline}
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/[0.03] hover:bg-[#c5a880]/20 border border-white/10 text-white/80 hover:text-[#dfc8a8] transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/[0.03] hover:bg-[#c5a880]/20 border border-white/10 text-white/80 hover:text-[#dfc8a8] transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/[0.03] hover:bg-[#c5a880]/20 border border-white/10 text-white/80 hover:text-[#dfc8a8] transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-[#c5a880] mb-6">
              Company
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-light">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-[#c5a880]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-[#c5a880] mb-6">
              Architectural Services
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-light">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5 group"
                  >
                    <span className="text-[10px] font-mono text-white/30 group-hover:text-[#c5a880]">{service.number}</span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-[#c5a880] mb-6">
              Studio & Contact
            </h3>
            <div className="flex flex-col gap-4 text-xs sm:text-sm font-light">
              <a
                href={`tel:${companyData.phoneRaw}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#c5a880] shrink-0" />
                <span className="font-mono">{companyData.phone}</span>
              </a>

              <a
                href={`tel:${companyData.phoneSecondaryRaw}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#c5a880] shrink-0" />
                <span className="font-mono">{companyData.phoneSecondary}</span>
              </a>

              <a
                href={`https://wa.me/${companyData.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp: {companyData.whatsapp}</span>
              </a>

              <a
                href={`mailto:${companyData.email}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#c5a880] shrink-0" />
                <span>{companyData.email}</span>
              </a>

              <a
                href={companyData.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors group"
              >
                <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                <span className="leading-relaxed text-xs text-white/70 group-hover:text-white">
                  {companyData.address}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-white/40">
          <p>© 2026 Gagangiri Glass House. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span>ISO 9001:2015 Certified Fabrication</span>
            <span>Made with Precision in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
