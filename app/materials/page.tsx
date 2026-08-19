import type { Metadata } from "next";
import { Sparkles, Layers, ShieldCheck, Cpu } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SPCVisualizer from "@/components/materials/SPCVisualizer";
import BrandCatalogShowcase from "@/components/materials/BrandCatalogShowcase";
import AluminiumFinishes from "@/components/materials/AluminiumFinishes";
import GlassShowroom from "@/components/materials/GlassShowroom";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Materials & Finishes Showroom | Gagangiri Glass House",
  description:
    "Explore our interactive architectural materials showroom featuring 16 SPC wooden flooring shades, Qualicoat aluminium finishes, and Saint-Gobain performance glass.",
};

export default function MaterialsPage() {
  return (
    <div className="relative pt-24 pb-28">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-[#090a0c] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Material Atelier</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
            Choose Your <span className="font-normal italic text-[#dfc8a8]">Finish.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#9ea3ae] font-light max-w-2xl mx-auto leading-relaxed">
            Experience our curated architectural palette. From 100% waterproof Stone Plastic Composite wood flooring to aerospace-grade anodized profiles and acoustic glass.
          </p>
        </div>
      </section>

      {/* Main Material Studio Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {/* 1. Official Brand Partner Catalogs (Zustina, VOX, Alstone) */}
        <section id="brand-catalogs" className="space-y-8">
          <SectionHeading
            tag="Authorised Brand Catalogs"
            title="Premium Brand"
            highlight="Partnerships"
            subtitle="Explore official catalog finishes from industry leaders: Zustina Silk Liquid Wallpaper, VOX 3D Slats, Ceilings & Hidden Doors, and Alstone Architectural ACP."
            align="center"
          />
          <BrandCatalogShowcase />
        </section>

        {/* 2. Interactive SPC Flooring Showroom & Visualizer (16 Colors) */}
        <section id="spc-flooring">
          <SPCVisualizer />
        </section>

        {/* 2. Aluminium Architectural Finishes */}
        <section id="aluminium-finishes">
          <AluminiumFinishes />
        </section>

        {/* 3. Performance & Decorative Glass Systems */}
        <section id="glass-systems">
          <GlassShowroom />
        </section>

        {/* Material Request Call to Action Banner */}
        <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#12151c] via-[#161a24] to-[#12151c] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a880] block mb-1">
              Sample Box Courier
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-white">
              Need Physical Finish Samples for Your Mood Board?
            </h3>
            <p className="text-sm text-[#9ea3ae] font-light mt-1 max-w-xl">
              We dispatch architect sample boxes with SPC planks, aluminium extrusion sections, and glass swatches directly to your studio or site.
            </p>
          </div>

          <Button href="/contact" variant="primary" size="md" withArrow className="shrink-0">
            Request Sample Box
          </Button>
        </section>
      </div>
    </div>
  );
}
