"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ShieldCheck } from "lucide-react";
import { aluminiumFinishes } from "@/lib/data/materialsData";
import { cn } from "@/lib/utils";

export default function AluminiumFinishes() {
  const [selected, setSelected] = useState(aluminiumFinishes[0]);

  return (
    <div className="rounded-3xl bg-[#0e1015] border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl">
      <div className="max-w-2xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.2em] text-[#c5a880] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Surface Coatings & Metallurgy</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
          Aluminium Architectural <span className="font-normal italic text-[#dfc8a8]">Finishes</span>
        </h3>
        <p className="text-sm text-[#9ea3ae] font-light mt-2">
          AkzoNobel Qualicoat Class 2 Superdurable powder coatings, 25-micron architectural anodization, and Decoral wood sublimation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Swatch Selection Tabs (6 cols) */}
        <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {aluminiumFinishes.map((finish) => {
            const isSelected = selected.code === finish.code;
            return (
              <button
                key={finish.code}
                onClick={() => setSelected(finish)}
                className={cn(
                  "p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[120px]",
                  isSelected
                    ? "bg-[#161a22] border-[#c5a880] shadow-lg shadow-[#c5a880]/15"
                    : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                )}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="w-7 h-7 rounded-full border border-white/20 shadow-sm"
                    style={{ backgroundColor: finish.hex }}
                  />
                  {isSelected && <Check className="w-4 h-4 text-[#c5a880]" />}
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-white mt-3 truncate">{finish.name}</h4>
                  <span className="text-[10px] font-mono text-[#9ea3ae]">{finish.code}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Finish Spec Card (6 cols) */}
        <div className="lg:col-span-6 p-8 rounded-2xl bg-[#14171e] border border-white/10 flex flex-col justify-between min-h-[260px]">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-xl border border-white/20 shadow-md shrink-0"
                style={{ backgroundColor: selected.hex }}
              />
              <div>
                <h4 className="text-xl font-light text-white">{selected.name}</h4>
                <div className="flex items-center gap-2 text-xs font-mono text-[#c5a880]">
                  <span>{selected.code}</span>
                  <span>•</span>
                  <span>{selected.type}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-[#9ea3ae] font-light leading-relaxed mb-6">
              {selected.description}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center gap-3 text-xs font-mono text-white/80">
            <ShieldCheck className="w-4 h-4 text-[#c5a880]" />
            <span>Certified Durability: {selected.durability}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
