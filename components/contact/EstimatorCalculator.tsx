"use client";

import { useState } from "react";
import { Calculator, Sparkles, MessageSquare, ArrowRight, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { companyData } from "@/lib/data/companyData";
import { formatCurrency } from "@/lib/utils";

const estimatorServices = [
  { name: "Aluminium Slimline Windows & Doors", baseRate: 750, unit: "sq.ft" },
  { name: "Sliding & Folding Door Systems (Bi-Fold)", baseRate: 1150, unit: "sq.ft" },
  { name: "Frameless Glass Railings (SGP / Base Shoe)", baseRate: 650, unit: "sq.ft" },
  { name: "Marine Grade 316 Invisible Grills", baseRate: 140, unit: "sq.ft" },
  { name: "Glass Roofing & Skylights", baseRate: 950, unit: "sq.ft" },
  { name: "Acoustic Glass Partitions", baseRate: 420, unit: "sq.ft" },
  { name: "German uPVC Windows & Doors", baseRate: 480, unit: "sq.ft" },
  { name: "Waterproof SPC Wooden Flooring", baseRate: 165, unit: "sq.ft" },
  { name: "Aluminium Composite Panels / ACP", baseRate: 280, unit: "sq.ft" },
  { name: "Designer Glass Wardrobe Systems", baseRate: 1800, unit: "sq.ft" },
  { name: "Smart LED Backlit Mirrors", baseRate: 550, unit: "sq.ft" }
];

const tiers = [
  { name: "Premium Architectural", multiplier: 1.0, desc: "High-grade 6063-T6 alloy / Toughened Safety Glass" },
  { name: "Ultra-Performance Thermal Break", multiplier: 1.35, desc: "Acoustic DGU + Low-E Solar Control + European Hardware" },
  { name: "Bespoke Monumental Haute Couture", multiplier: 1.75, desc: "SGP Laminated + Switchable Smart Glass + Custom Extrusion" }
];

export default function EstimatorCalculator() {
  const [selectedService, setSelectedService] = useState(estimatorServices[0]);
  const [area, setArea] = useState(350);
  const [selectedTier, setSelectedTier] = useState(tiers[0]);
  const [projectType, setProjectType] = useState("Luxury Villa");

  const estimatedTotal = Math.round(selectedService.baseRate * area * selectedTier.multiplier);
  const estimatedRatePerSqft = Math.round(selectedService.baseRate * selectedTier.multiplier);

  const whatsappEstimateText = `Hello Gagangiri Glass House, I used your online Cost Estimator:
- Service: ${selectedService.name}
- Project Type: ${projectType}
- Area: ${area} sq.ft
- Spec Tier: ${selectedTier.name}
- Ballpark Estimate: ${formatCurrency(estimatedTotal)} (approx ₹${estimatedRatePerSqft}/sq.ft)

Please review and schedule a laser site measurement or detailed quotation.`;

  const whatsappUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent(whatsappEstimateText)}`;

  return (
    <div className="p-6 sm:p-10 rounded-3xl bg-[#0e1015] border border-white/10 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#c5a880]/15 border border-[#c5a880]/30 flex items-center justify-center text-[#dfc8a8]">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-light text-white">
            Instant Architectural <span className="font-normal italic text-[#dfc8a8]">Cost Estimator</span>
          </h3>
          <p className="text-xs text-[#9ea3ae] font-light">
            Configure your architectural requirements for a realistic ballpark estimate.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Select Service */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
              1. Select Solution / Service
            </label>
            <select
              value={selectedService.name}
              onChange={(e) => {
                const found = estimatorServices.find((s) => s.name === e.target.value);
                if (found) setSelectedService(found);
              }}
              className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white text-sm focus:border-[#c5a880] focus:outline-none cursor-pointer"
            >
              {estimatorServices.map((s) => (
                <option key={s.name} value={s.name} className="bg-[#14171e] text-white">
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Project Type */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
              2. Project Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {["Luxury Villa", "Apartment / Penthouse", "Commercial Tower", "Boutique Retail", "Hospitality", "Farmhouse"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setProjectType(type)}
                  className={`py-2 px-3 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer border text-center truncate ${
                    projectType === type
                      ? "bg-[#c5a880] text-[#090a0c] font-bold border-[#c5a880]"
                      : "bg-white/[0.02] text-[#9ea3ae] border-white/10 hover:border-white/20"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Approximate Area Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-mono uppercase tracking-wider text-[#c5a880]">
                3. Approximate Area (sq.ft)
              </label>
              <span className="font-mono text-sm font-bold text-white bg-white/10 px-3 py-1 rounded-lg">
                {area} sq.ft
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="3000"
              step="25"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full h-2 bg-[#222731] rounded-lg appearance-none cursor-pointer accent-[#c5a880]"
            />
            <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1">
              <span>50 sq.ft</span>
              <span>1,500 sq.ft</span>
              <span>3,000+ sq.ft</span>
            </div>
          </div>

          {/* 4. Specification Tier */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
              4. Specification & Glass Grade
            </label>
            <div className="space-y-2">
              {tiers.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setSelectedTier(t)}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                    selectedTier.name === t.name
                      ? "bg-[#181c24] border-[#c5a880] shadow"
                      : "bg-white/[0.02] border-white/10 hover:border-white/20"
                  }`}
                >
                  <div>
                    <h5 className="text-xs font-semibold text-white">{t.name}</h5>
                    <p className="text-[11px] text-[#9ea3ae] font-light">{t.desc}</p>
                  </div>
                  {selectedTier.name === t.name && (
                    <CheckCircle className="w-4 h-4 text-[#c5a880] shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#14171f] border border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#c5a880] block mb-2">
              Estimated Ballpark Price
            </span>

            <div className="text-3xl sm:text-4xl font-light text-white font-mono tracking-tight mb-2">
              {formatCurrency(estimatedTotal)}
            </div>

            <div className="text-xs font-mono text-[#9ea3ae] mb-6">
              Approx. <span className="text-[#dfc8a8]">₹{estimatedRatePerSqft}</span> / sq.ft (Inclusive of fabrication & standard hardware)
            </div>

            {/* Spec Breakdown */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-2 text-xs font-light text-[#9ea3ae] mb-6">
              <div className="flex justify-between">
                <span>Solution:</span>
                <span className="text-white font-medium truncate max-w-[160px]">{selectedService.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Scope Area:</span>
                <span className="text-white font-medium">{area} sq.ft</span>
              </div>
              <div className="flex justify-between">
                <span>Grade Tier:</span>
                <span className="text-white font-medium">{selectedTier.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Project Scope:</span>
                <span className="text-white font-medium">{projectType}</span>
              </div>
            </div>

            <p className="text-[11px] text-[#9ea3ae]/80 font-light leading-relaxed mb-6">
              * Final estimate is subject to on-site laser measurements, glass thickness, elevation wind load criteria, and hardware brand selections.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              href={whatsappUrl}
              external
              variant="primary"
              size="md"
              className="w-full justify-center"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>Send Estimate to WhatsApp</span>
              </span>
            </Button>

            <a
              href={`tel:${companyData.phoneRaw}`}
              className="block text-center text-xs font-mono uppercase tracking-widest text-[#9ea3ae] hover:text-[#dfc8a8] transition-colors py-2"
            >
              Or Call {companyData.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
