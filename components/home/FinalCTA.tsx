"use client";

import { motion } from "framer-motion";
import { MessageSquare, ArrowUpRight, PhoneCall, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { companyData } from "@/lib/data/companyData";

export default function FinalCTA() {
  const whatsappUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent("Hello Gagangiri Glass House, I would like to initiate a new architectural project consultation.")}`;

  return (
    <section className="relative py-28 md:py-40 bg-[#050608] overflow-hidden border-t border-white/[0.08]">
      {/* Background Architectural Grid & Subtle Radial Glow */}
      <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c5a880]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Decorative Border Frame */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative p-10 sm:p-16 md:p-20 rounded-3xl bg-[#0e1014]/90 border border-white/10 backdrop-blur-2xl text-center shadow-2xl overflow-hidden">
          {/* Subtle Top Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-8"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Begin Your Architectural Transformation</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-tight leading-tight mb-6 max-w-3xl mx-auto"
          >
            Your Space Deserves <span className="font-normal italic text-[#dfc8a8]">Better Design.</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-[#9ea3ae] font-light max-w-xl mx-auto leading-relaxed mb-12"
          >
            Let's create a façade that combines beauty, performance and precision. Schedule an on-site laser measurement or architectural consultation.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              withArrow
              className="w-full sm:w-auto"
            >
              Start Your Project
            </Button>

            <Button
              href={whatsappUrl}
              external
              variant="glass"
              size="lg"
              className="w-full sm:w-auto text-[#25D366] hover:text-white border-[#25D366]/30 hover:border-[#25D366]/60"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Us</span>
              </span>
            </Button>

            <a
              href={`tel:${companyData.phoneRaw}`}
              className="hidden sm:inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#9ea3ae] hover:text-[#dfc8a8] transition-colors px-4 py-3"
            >
              <PhoneCall className="w-4 h-4 text-[#c5a880]" />
              <span>{companyData.phone}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
