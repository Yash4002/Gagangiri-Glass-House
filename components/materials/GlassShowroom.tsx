"use client";

import { motion } from "framer-motion";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { glassTypes } from "@/lib/data/materialsData";

export default function GlassShowroom() {
  return (
    <div className="rounded-3xl bg-[#0e1015] border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl">
      <div className="max-w-2xl mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.2em] text-[#c5a880] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Architectural Glazing Portfolio</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
          Performance & Decorative <span className="font-normal italic text-[#dfc8a8]">Glass Systems</span>
        </h3>
        <p className="text-sm text-[#9ea3ae] font-light mt-2">
          From ultra-clear Low-Iron and SGP structural safety glass to acoustic DGU units and smart switchable PDLC privacy panels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {glassTypes.map((glass, index) => (
          <motion.div
            key={glass.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="p-6 rounded-2xl bg-[#13161d] border border-white/[0.08] hover:border-[#c5a880]/40 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#c5a880] bg-[#c5a880]/10 px-2.5 py-0.5 rounded-full">
                  {glass.category}
                </span>
                <span className="text-xs font-mono text-white/40">0{index + 1}</span>
              </div>

              <h4 className="text-lg font-medium text-white mb-2">{glass.name}</h4>
              <p className="text-xs text-[#9ea3ae] font-light leading-relaxed mb-4">
                {glass.description}
              </p>

              <div className="space-y-1.5 mb-6">
                {glass.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-xs text-white/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-white/60">
              <span className="text-[#c5a880]">Thickness:</span> {glass.thicknesses}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
