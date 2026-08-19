"use client";

import Link from "next/link";
import { Phone, MessageSquare, Calculator } from "lucide-react";
import { companyData } from "@/lib/data/companyData";

export default function FloatingContact() {
  return (
    <>
      {/* Desktop Floating Glass Pill (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-1.5 p-1.5 rounded-full bg-[#101216]/90 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/80">
        <a
          href={`https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent("Hello Gagangiri Glass House, I would like to inquire about your architectural solutions.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#25D366] text-xs font-semibold uppercase tracking-wider transition-colors"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${companyData.phoneRaw}`}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
          title="Direct Phone Call"
        >
          <Phone className="w-3.5 h-3.5 text-[#c5a880]" />
          <span>Call</span>
        </a>

        <Link
          href="/contact"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#c5a880] hover:bg-[#dfc8a8] text-[#090a0c] text-xs font-bold uppercase tracking-widest transition-colors shadow-md"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Get Quote</span>
        </Link>
      </div>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#090a0c]/95 backdrop-blur-xl border-t border-white/10 p-2.5 px-3 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href={`tel:${companyData.phoneRaw}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#c5a880]" />
          <span>Call</span>
        </a>

        <a
          href={`https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent("Hello Gagangiri Glass House, I would like to inquire about your architectural solutions.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 text-[11px] font-semibold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366]/30 transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/contact"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#c5a880] text-[#090a0c] text-[11px] font-bold uppercase tracking-wider hover:bg-[#dfc8a8] transition-colors"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Quote</span>
        </Link>
      </div>
    </>
  );
}
