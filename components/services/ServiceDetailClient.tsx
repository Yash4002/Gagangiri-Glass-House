"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, Sparkles, Layers, ArrowUpRight, MessageSquare, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import LightboxModal, { LightboxImage } from "@/components/ui/LightboxModal";
import { ServiceDetail } from "@/lib/data/servicesData";
import { companyData } from "@/lib/data/companyData";
import { cn } from "@/lib/utils";

export default function ServiceDetailClient({ service }: { service: ServiceDetail }) {
  const [selectedColor, setSelectedColor] = useState(service.availableColors[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxImages: LightboxImage[] = service.gallery.map((img, idx) => ({
    src: img,
    title: `${service.title} - View ${idx + 1}`,
    category: service.title,
    description: service.shortDesc,
    specs: `${service.specifications[0]?.label}: ${service.specifications[0]?.value}`,
  }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const whatsappMessage = `Hello Gagangiri Glass House, I am interested in your service: "${service.title}" with finish preference: "${selectedColor?.name || "Standard"}". Please provide technical specifications & quote.`;
  const whatsappUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="relative pt-24 pb-24">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-[#9ea3ae]">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#c5a880] truncate">{service.title}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-[#090a0c] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 architectural-grid-bg opacity-15 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Info (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Service {service.number} • {service.heroTagline}</span>
                </div>

                {service.brandPartner && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#c5a880]/15 border border-[#c5a880]/40 text-xs font-mono text-[#dfc8a8]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#c5a880]" />
                    <span>Official Partner: {service.brandPartner}</span>
                  </div>
                )}
              </div>

              <h1 className="text-4xl sm:text-6xl font-light text-white tracking-tight leading-[1.1] mb-6">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-[#9ea3ae] font-light leading-relaxed mb-8">
                {service.overview}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Button href={whatsappUrl} external variant="primary" size="md">
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire via WhatsApp</span>
                  </span>
                </Button>

                <Button href="/contact" variant="glass" size="md">
                  Request Custom Quote
                </Button>
              </div>

              {/* Price & Warranty Badge */}
              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs font-mono text-white/70">
                <div>
                  <span className="text-[#c5a880] block">Starting Estimate:</span>
                  <span className="text-sm font-medium text-white">{service.estimatedStartingPrice}</span>
                </div>
                <div className="w-[1px] h-8 bg-white/10" />
                <div>
                  <span className="text-[#c5a880] block">Warranty Protection:</span>
                  <span className="text-sm font-medium text-white">{service.warranty}</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image (5 cols) */}
            <div
              className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[4/4] rounded-3xl overflow-hidden border border-white/15 shadow-2xl cursor-pointer group"
              onClick={() => openLightbox(0)}
              data-cursor="View"
            >
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#090a0c]/85 backdrop-blur-xl border border-white/15 flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-[#c5a880]">Click to Inspect High-Res</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Color Swatches */}
      <section className="py-20 md:py-28 bg-[#0c0e12] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Features (7 cols) */}
            <div className="lg:col-span-7">
              <SectionHeading
                tag="Architectural Capabilities"
                number="01"
                title="Engineered"
                highlight="Features"
                subtitle="Designed and fabricated to meet demanding environmental and structural criteria."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.features.map((feat) => (
                  <div
                    key={feat.title}
                    className="p-5 rounded-xl bg-[#13161e] border border-white/[0.08] hover:border-[#c5a880]/30 transition-colors"
                  >
                    <h4 className="text-base font-medium text-white mb-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                      <span>{feat.title}</span>
                    </h4>
                    <p className="text-xs text-[#9ea3ae] font-light leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Color Finishes Swatch Selector (5 cols) */}
            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#12151c] border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a880] block mb-2">
                  Finish & Palette
                </span>
                <h3 className="text-2xl font-light text-white mb-6">
                  Available <span className="italic text-[#dfc8a8]">Finishes</span>
                </h3>

                {/* Swatches List */}
                <div className="space-y-3 mb-8">
                  {service.availableColors.map((color) => {
                    const isSelected = selectedColor?.name === color.name;
                    return (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          "w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between",
                          isSelected
                            ? "bg-[#181d26] border-[#c5a880] shadow-md shadow-[#c5a880]/10"
                            : "bg-white/[0.02] border-white/10 hover:border-white/20"
                        )}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-6 h-6 rounded-full border border-white/20 shadow-inner shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <div>
                            <h5 className="text-xs font-semibold text-white">{color.name}</h5>
                            <span className="text-[10px] text-[#9ea3ae] font-light">{color.desc}</span>
                          </div>
                        </div>

                        {isSelected && <Check className="w-4 h-4 text-[#c5a880]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-[#9ea3ae] font-light">
                Custom RAL and Pantone powder coat shades available upon architectural request.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Table & Applications */}
      <section className="py-20 md:py-28 bg-[#090a0c] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Specs Table (7 cols) */}
            <div className="lg:col-span-7">
              <SectionHeading
                tag="Technical Parameters"
                number="02"
                title="Engineering"
                highlight="Specifications"
                subtitle="High-grade alloys, tested interlayers, and European mechanical fittings."
              />

              <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#12151c]">
                {service.specifications.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={cn(
                      "p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm",
                      idx !== service.specifications.length - 1 && "border-b border-white/[0.06]",
                      idx % 2 === 1 ? "bg-white/[0.01]" : "bg-transparent"
                    )}
                  >
                    <span className="font-mono text-[#c5a880] uppercase tracking-wider">{spec.label}</span>
                    <span className="text-white font-light">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications List (5 cols) */}
            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#12151c] border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a880] block mb-2">
                  Spatial Suitability
                </span>
                <h3 className="text-2xl font-light text-white mb-6">
                  Recommended <span className="italic text-[#dfc8a8]">Applications</span>
                </h3>

                <div className="space-y-3 mb-6">
                  {service.applications.map((app) => (
                    <div
                      key={app}
                      className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-3 text-xs sm:text-sm text-white"
                    >
                      <Layers className="w-4 h-4 text-[#c5a880] shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <Button href="/contact" variant="primary" size="md" className="w-full justify-center">
                  Request Site Assessment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Gallery */}
      <section className="py-20 bg-[#0c0e12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Visual Showcase"
            number="03"
            title="Installed Reference"
            highlight="Gallery"
            subtitle="Click any image to inspect high-resolution details."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {service.gallery.map((img, index) => (
              <div
                key={index}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#12141a] cursor-pointer"
                onClick={() => openLightbox(index)}
                data-cursor="View"
              >
                <Image
                  src={img}
                  alt={`${service.title} - ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-xs font-mono text-[#dfc8a8] opacity-0 group-hover:opacity-100 transition-opacity">
                  View Large • 0{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </div>
  );
}
