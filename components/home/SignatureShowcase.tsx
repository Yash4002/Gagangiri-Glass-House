"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Layers, Shield, Cpu, Wind } from "lucide-react";
import Button from "@/components/ui/Button";

const highlights = [
  { icon: Layers, title: "Triple Seal Barrier", desc: "EPDM dual compression gaskets eliminate water & air ingress." },
  { icon: Shield, title: "SGP Structural Interlayer", desc: "100x stiffer safety glass designed for high-altitude wind pressure." },
  { icon: Cpu, title: "European Concealed Locks", desc: "Multi-point precision steel locking pins with anti-jemmy security." },
  { icon: Wind, title: "Thermal Acoustic Break", desc: "Polyamide insulating strips maintaining serene 42dB acoustic isolation." }
];

export default function SignatureShowcase() {
  return (
    <section className="relative py-28 md:py-40 bg-[#07080a] overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 architectural-grid-bg opacity-15 pointer-events-none" />

      {/* Decorative Architectural Lines */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a880]/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Signature Engineering</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-tight leading-tight mb-6"
          >
            Designed Around <span className="font-normal italic text-[#dfc8a8]">Your Vision.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-[#9ea3ae] font-light leading-relaxed"
          >
            Every monumental façade begins with an architectural aspiration. We turn boundary-pushing designs into high-performance structural reality with precision engineering and timeless aesthetic purity.
          </motion.p>
        </div>

        {/* Full-width Immersive Showcase Visual with Hotspots */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden border border-white/15 shadow-2xl group"
        >
          <Image
            src="/images/hero-facade.jpg"
            alt="Monumental modern villa glass facade by Gagangiri Glass House"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />

          {/* Bottom Floating Stats & Action */}
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 z-20">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#c5a880] block mb-1">
                Custom Architectural Benchmark
              </span>
              <h3 className="text-xl sm:text-3xl font-light text-white tracking-tight">
                Panoramic Slimline Cantilever Villa Facade
              </h3>
            </div>

            <Button href="/contact" variant="primary" size="md" withArrow>
              Consult an Engineer
            </Button>
          </div>
        </motion.div>

        {/* 4 Feature Spec Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-[#c5a880]/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-[#c5a880]/10 flex items-center justify-center text-[#dfc8a8] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-medium text-white mb-2">{item.title}</h4>
                <p className="text-xs text-[#9ea3ae] font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
