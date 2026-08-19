"use client";

import { motion } from "framer-motion";
import { Compass, Gem, PenTool, Wrench, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { companyData } from "@/lib/data/companyData";

const iconMap = [Compass, Gem, PenTool, Wrench, ShieldCheck];

export default function WhyGagangiri() {
  return (
    <section className="relative py-24 md:py-36 bg-[#0a0c10] overflow-hidden border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionHeading
            tag="The Gagangiri Standard"
            number="03"
            title="Why Architecture Studios"
            highlight="Trust Us."
            subtitle="Engineered with uncompromising precision, premium raw materials, and flawless installation craftsmanship."
            className="mb-0 md:mb-0"
          />

          <Link
            href="/why-us"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#dfc8a8] hover:text-white transition-colors"
          >
            <span>Learn About Our 7-Step Process</span>
            <ArrowRight className="w-4 h-4 text-[#c5a880]" />
          </Link>
        </div>

        {/* 5 Feature Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyData.trustPillars.map((pillar, index) => {
            const Icon = iconMap[index] || ShieldCheck;
            const isLarge = index === 0 || index === 3;

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`relative p-8 rounded-2xl bg-[#12151c] border border-white/[0.08] hover:border-[#c5a880]/40 transition-all duration-400 group overflow-hidden ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                {/* Subtle Glow Accent on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a880]/5 rounded-full blur-2xl group-hover:bg-[#c5a880]/15 transition-all duration-500 pointer-events-none" />

                {/* Number & Icon Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] group-hover:bg-[#c5a880]/15 border border-white/10 group-hover:border-[#c5a880]/40 flex items-center justify-center text-[#dfc8a8] transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#c5a880]/70">
                    {pillar.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-light text-white mb-3 group-hover:text-[#dfc8a8] transition-colors">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#9ea3ae] font-light leading-relaxed">
                  {pillar.desc}
                </p>

                {/* Bottom line accent */}
                <div className="mt-8 h-[1px] w-12 bg-white/10 group-hover:w-full group-hover:bg-[#c5a880]/30 transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
