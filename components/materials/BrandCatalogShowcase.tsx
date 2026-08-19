"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Layers, ShieldCheck, Download, ArrowUpRight, MessageSquare, CheckCircle2 } from "lucide-react";
import { brandCatalogs, BrandCatalogItem } from "@/lib/data/materialsData";
import { companyData } from "@/lib/data/companyData";
import Button from "@/components/ui/Button";

type BrandKey = "zustina" | "vox" | "alstone";

interface BrandInfo {
  key: BrandKey;
  brandName: string;
  badge: string;
  tagline: string;
  description: string;
  image: string;
  catalogName: string;
  warranty: string;
}

const brands: Record<BrandKey, BrandInfo> = {
  zustina: {
    key: "zustina",
    brandName: "Zustina",
    badge: "Official Authorised Partner",
    tagline: "Eco-Luxury Silk Liquid Wallpaper & Natural Plaster",
    description: "Zustina brings the next generation of seamless wall coatings. Formulated with 100% natural silk and textile fibers, cellulose, and decorative mineral glitter, it creates an unbroken, monolithic surface on flat or curved walls without peeling joints or seams.",
    image: "/images/zustina-silk-wallpaper.jpg",
    catalogName: "Zustina Art Silk & Mineral Plaster 2026 Collection",
    warranty: "7-Year Material Guarantee"
  },
  vox: {
    key: "vox",
    brandName: "VOX",
    badge: "Official Authorised Partner",
    tagline: "Linerio 3D Slats, Infratop Ceilings & Invisible Hidden Doors",
    description: "VOX transforms modern architecture with lightweight polystyrene acoustic 3D wall slats (S-Line, M-Line, L-Line), ventilated Infratop ceiling soffits, and frameless hidden doors with concealed 3D pivot hinges that disappear into the wall slats.",
    image: "/images/vox-hidden-doors-panels.jpg",
    catalogName: "VOX Linerio Slats & Infratop Ceilings Master Catalog",
    warranty: "10-Year VOX System Guarantee"
  },
  alstone: {
    key: "alstone",
    brandName: "Alstone",
    badge: "Official Authorised Partner",
    tagline: "Architectural Aluminium Composite Panels (ACP) & Louvers",
    description: "Alstone is India's leading brand in architectural ACP cladding. Engineered with Class A2/B1 non-combustible mineral cores and 70% Kynar 500 PVDF coatings, Alstone delivers unmatched planar flatness, weather durability, and parametric CNC folding capabilities.",
    image: "/images/alstone-acp-facade.jpg",
    catalogName: "Alstone Architectural ACP & Louver Specifier Guide",
    warranty: "15-Year Exterior Coating Warranty"
  }
};

export default function BrandCatalogShowcase() {
  const [activeBrand, setActiveBrand] = useState<BrandKey>("zustina");
  const [selectedSwatch, setSelectedSwatch] = useState<BrandCatalogItem>(brandCatalogs.zustina[0]);

  const currentBrandInfo = brands[activeBrand];
  const currentCatalog = brandCatalogs[activeBrand];

  const handleBrandChange = (brand: BrandKey) => {
    setActiveBrand(brand);
    setSelectedSwatch(brandCatalogs[brand][0]);
  };

  const whatsappInquiryUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent(
    `Hello Gagangiri Glass House, I am interested in the ${currentBrandInfo.brandName} Catalog (${selectedSwatch?.title || currentBrandInfo.catalogName}). Please share details and sample box availability.`
  )}`;

  return (
    <div className="space-y-12">
      {/* Brand Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(Object.keys(brands) as BrandKey[]).map((key) => {
          const b = brands[key];
          const isSelected = activeBrand === key;
          return (
            <button
              key={key}
              onClick={() => handleBrandChange(key)}
              className={`px-6 py-3.5 rounded-full text-xs font-mono uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center gap-2.5 ${
                isSelected
                  ? "bg-[#c5a880] text-[#090a0c] font-bold shadow-lg shadow-[#c5a880]/20 scale-105"
                  : "bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.08] border border-white/10"
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${isSelected ? "text-[#090a0c]" : "text-[#c5a880]"}`} />
              <span>{b.brandName} Catalog</span>
            </button>
          );
        })}
      </div>

      {/* Main Brand Stage Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeBrand}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left Visualizer & Hero Render (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl overflow-hidden bg-[#0e1015] border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#c5a880]/15 text-[#dfc8a8] border border-[#c5a880]/30 text-[10px] font-mono uppercase tracking-widest">
                  {currentBrandInfo.badge}
                </span>
                <span className="text-xs font-mono text-white/50">{currentBrandInfo.warranty}</span>
              </div>
              <span className="text-xs font-mono text-[#c5a880] uppercase tracking-wider">
                {currentBrandInfo.catalogName}
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-4xl font-light text-white tracking-tight mb-2">
                {currentBrandInfo.brandName} <span className="font-normal italic text-[#dfc8a8]">{currentBrandInfo.tagline.split(" ")[0]}</span>
              </h3>
              <p className="text-sm text-[#9ea3ae] font-light leading-relaxed">
                {currentBrandInfo.description}
              </p>
            </div>

            {/* Architectural Render Showcase */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 group">
              <Image
                src={currentBrandInfo.image}
                alt={`${currentBrandInfo.brandName} Catalog Architecture`}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[11px] font-mono text-white/90">
                    Active Swatch: <strong className="text-[#c5a880]">{selectedSwatch.title}</strong>
                  </span>
                </div>

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request Sample</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Swatch Palette & Specs (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#0e1015] border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a880] block mb-2">
                Curated Swatch Registry
              </span>
              <h4 className="text-xl font-light text-white mb-4">
                Select Shade / Texture
              </h4>

              {/* Swatch Selection Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {currentCatalog.map((item) => {
                  const isSelected = selectedSwatch.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedSwatch(item)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                        isSelected
                          ? "bg-white/[0.08] border-[#c5a880] shadow-md shadow-[#c5a880]/10 ring-1 ring-[#c5a880]"
                          : "bg-white/[0.02] border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div
                        className="w-full h-12 rounded-xl shadow-inner border border-white/10"
                        style={{
                          background: item.gradient || item.hex,
                          backgroundColor: item.hex
                        }}
                      />
                      <div className="truncate">
                        <span className="text-xs font-semibold text-white truncate block">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-mono text-white/50 block">
                          {item.code}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Swatch Inspector Box */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#dfc8a8]">{selectedSwatch.title}</span>
                  <span className="text-[10px] font-mono text-white/40">{selectedSwatch.code}</span>
                </div>
                <p className="text-xs text-[#9ea3ae] font-light leading-relaxed">
                  {selectedSwatch.description}
                </p>
                <div className="pt-2 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-[#c5a880] font-mono">
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  <span>{selectedSwatch.highlight}</span>
                </div>
              </div>
            </div>

            {/* Catalog Action CTA */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
              <Button
                href={whatsappInquiryUrl}
                external
                variant="primary"
                size="md"
                className="w-full justify-center"
              >
                <span className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>Inquire {currentBrandInfo.brandName}</span>
                </span>
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
