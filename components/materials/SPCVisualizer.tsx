"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Droplet, Shield, VolumeX, Sparkles, Check, ArrowUpRight, MessageSquare } from "lucide-react";
import Button from "@/components/ui/Button";
import { spcSwatches, SPCSwatch } from "@/lib/data/materialsData";
import { companyData } from "@/lib/data/companyData";
import { cn } from "@/lib/utils";

export default function SPCVisualizer() {
  const [selectedSwatch, setSelectedSwatch] = useState<SPCSwatch>(spcSwatches[0]);
  const [activeRoomView, setActiveRoomView] = useState<"living" | "bedroom">("living");

  const sampleRequestMessage = `Hello Gagangiri Glass House, I would like to request physical sample swatches for SPC Flooring in shade: "${selectedSwatch.name}" (${selectedSwatch.category}). Please share details.`;
  const whatsappUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent(sampleRequestMessage)}`;

  return (
    <div className="rounded-3xl bg-[#0e1015] border border-white/10 overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.2em] text-[#c5a880] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Floor Studio</span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            SPC Wooden Flooring <span className="font-normal italic text-[#dfc8a8]">Colour Visualizer</span>
          </h3>
          <p className="text-sm text-[#9ea3ae] font-light mt-2 max-w-xl">
            Select from our 16 curated authentic wood-grain shades to preview how the timber tone enriches your living space.
          </p>
        </div>

        {/* Room View Toggle */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-white/[0.04] border border-white/10 self-start">
          <button
            onClick={() => setActiveRoomView("living")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all",
              activeRoomView === "living"
                ? "bg-[#c5a880] text-[#090a0c] font-bold shadow"
                : "text-[#9ea3ae] hover:text-white"
            )}
          >
            Living Lounge
          </button>
          <button
            onClick={() => setActiveRoomView("bedroom")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all",
              activeRoomView === "bedroom"
                ? "bg-[#c5a880] text-[#090a0c] font-bold shadow"
                : "text-[#9ea3ae] hover:text-white"
            )}
          >
            Master Suite
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Interactive Room Preview (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl">
            {/* Base Architectural Room Image */}
            <Image
              src={activeRoomView === "living" ? "/images/spc-flooring.jpg" : "/images/designer-wardrobe-mirror.jpg"}
              alt="SPC Flooring Room Visualizer"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />

            {/* Dynamic Color Floor Tint Overlay with Mix Blend Mode */}
            <motion.div
              key={selectedSwatch.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-0 left-0 right-0 h-[48%] pointer-events-none"
              style={{
                backgroundColor: selectedSwatch.roomOverlayColor,
                mixBlendMode: "color",
                opacity: 0.75,
              }}
            />

            {/* Subtle Gradient Shade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

            {/* Floating Live Swatch Indicator */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between p-4 rounded-xl bg-[#090a0c]/85 backdrop-blur-xl border border-white/15">
              <div className="flex items-center gap-3.5">
                <div
                  className="w-8 h-8 rounded-lg border border-white/20 shadow-inner"
                  style={{ background: selectedSwatch.gradient }}
                />
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    {selectedSwatch.name}
                  </h4>
                  <span className="text-[11px] font-mono text-[#c5a880] uppercase tracking-wider">
                    {selectedSwatch.category} • {selectedSwatch.tone} Tone
                  </span>
                </div>
              </div>

              <div className="hidden sm:block text-right">
                <span className="text-[10px] font-mono uppercase text-white/50 block">Plank Rating</span>
                <span className="text-xs font-semibold text-[#dfc8a8]">Class 33 Heavy Commercial</span>
              </div>
            </div>
          </div>

          {/* Core SPC Tech Spec Badges */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
              <Droplet className="w-4 h-4 text-[#c5a880] mx-auto mb-1.5" />
              <p className="text-xs font-medium text-white">100% Waterproof</p>
              <p className="text-[10px] text-[#9ea3ae] font-light">Zero swelling or rot</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
              <Shield className="w-4 h-4 text-[#c5a880] mx-auto mb-1.5" />
              <p className="text-xs font-medium text-white">0.5mm Wear Layer</p>
              <p className="text-[10px] text-[#9ea3ae] font-light">Scratch & pet resistant</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
              <VolumeX className="w-4 h-4 text-[#c5a880] mx-auto mb-1.5" />
              <p className="text-xs font-medium text-white">IXPE Acoustic Pad</p>
              <p className="text-[10px] text-[#9ea3ae] font-light">Quiet footstep damping</p>
            </div>
          </div>
        </div>

        {/* Right Swatch Selector Grid (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a880]">
                Select Swatch (16 Curated Shades)
              </h4>
              <span className="text-xs font-mono text-white/50">
                16 / 16 In Stock
              </span>
            </div>

            {/* 16 Swatches Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-4 gap-2.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
              {spcSwatches.map((swatch) => {
                const isSelected = selectedSwatch.id === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    onClick={() => setSelectedSwatch(swatch)}
                    className={cn(
                      "group relative flex flex-col p-2 rounded-xl border text-left transition-all duration-200 cursor-pointer overflow-hidden",
                      isSelected
                        ? "bg-[#161a22] border-[#c5a880] shadow-lg shadow-[#c5a880]/10 scale-[1.02]"
                        : "bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]"
                    )}
                  >
                    {/* Swatch Color Preview */}
                    <div
                      className="w-full h-12 rounded-lg border border-black/20 mb-2 relative overflow-hidden shadow-inner"
                      style={{ background: swatch.gradient }}
                    >
                      {isSelected && (
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Check className="w-4 h-4 text-[#dfc8a8]" />
                        </div>
                      )}
                    </div>

                    <span className="text-[11px] font-medium text-white truncate w-full group-hover:text-[#dfc8a8]">
                      {swatch.name}
                    </span>
                    <span className="text-[9px] font-mono text-[#9ea3ae] truncate">
                      {swatch.tone}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Swatch Detailed Description Card */}
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h5 className="text-base font-semibold text-white">
                  {selectedSwatch.name}
                </h5>
                <span className="text-xs font-mono text-[#c5a880] bg-[#c5a880]/10 px-2.5 py-0.5 rounded-full">
                  {selectedSwatch.category}
                </span>
              </div>
              <p className="text-xs text-[#9ea3ae] font-light leading-relaxed mb-3">
                {selectedSwatch.description}
              </p>
              <div className="text-[11px] text-white/80 font-mono">
                <span className="text-[#c5a880]">Best Application:</span> {selectedSwatch.bestFor}
              </div>
            </div>

            {/* Request Swatch Sample WhatsApp Button */}
            <Button
              href={whatsappUrl}
              external
              variant="primary"
              size="sm"
              className="w-full justify-center"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Request Physical Sample ({selectedSwatch.name})</span>
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
