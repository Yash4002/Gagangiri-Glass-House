"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicesData } from "@/lib/data/servicesData";

// Featured services for the showcase
const featuredSlugs = [
  "aluminium-windows-doors",
  "sliding-folding-systems",
  "vox-3d-wall-ceiling-hidden-doors",
  "acp-cladding",
  "invisible-grills",
  "glass-railings",
  "spc-flooring",
  "silk-liquid-wallpaper",
  "glass-roofing",
  "glass-partitions"
];

export default function HorizontalServices() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const featuredServices = servicesData.filter((s) => featuredSlugs.includes(s.slug));

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -420 : 420;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#090a0c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            tag="Portfolio of Solutions"
            number="02"
            title="Our Architectural"
            highlight="Solutions"
            subtitle="Engineered for high-end residences, corporate headquarters, and architectural landmarks."
            className="mb-0 md:mb-0"
          />

          {/* Slider Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="p-3 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-white transition-colors cursor-pointer"
              aria-label="Previous Services"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-white transition-colors cursor-pointer"
              aria-label="Next Services"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Showcase Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {featuredServices.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="snap-start shrink-0 w-[300px] sm:w-[380px] md:w-[420px]"
          >
            <Link
              href={`/services/${service.slug}`}
              className="group block relative h-[480px] sm:h-[540px] rounded-2xl overflow-hidden border border-white/10 bg-[#12141a] transition-all duration-500 hover:border-[#c5a880]/50 hover:shadow-2xl hover:shadow-[#c5a880]/10"
              data-cursor="Explore"
            >
              {/* Background Image with Slow Zoom on Hover */}
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 300px, 420px"
                />
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/60 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
              </div>

              {/* Service Number & Brand Badge */}
              <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                <div className="font-mono text-xs font-bold tracking-widest text-[#c5a880] px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                  {service.number}
                </div>

                {service.brandPartner && (
                  <div className="font-mono text-[10px] font-semibold text-[#dfc8a8] px-2.5 py-1 rounded-full bg-[#c5a880]/20 backdrop-blur-md border border-[#c5a880]/40">
                    {service.brandPartner}
                  </div>
                )}
              </div>

              {/* Explore Arrow Top Right */}
              <div className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/15 transition-all duration-300 group-hover:bg-[#c5a880] group-hover:text-[#090a0c] group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              {/* Card Content at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-2">
                <span className="text-[11px] font-mono tracking-[0.2em] text-[#dfc8a8] uppercase mb-2">
                  {service.brandPartner ? `Official Partner • ${service.brandPartner}` : "Architectural Glazing"}
                </span>
                <h3 className="text-xl sm:text-2xl font-light text-white mb-3 leading-snug group-hover:text-[#dfc8a8] transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#9ea3ae] line-clamp-3 font-light leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Starting Price & Explore Label */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-mono text-[#c5a880]">{service.estimatedStartingPrice}</span>
                  <span className="font-semibold uppercase tracking-widest text-white/70 group-hover:text-white flex items-center gap-1">
                    View Details
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* View All Services Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-[#dfc8a8] hover:text-white transition-colors"
        >
          <span>Explore Complete Architectural Catalogue & Brand Partnerships</span>
          <ArrowUpRight className="w-4 h-4 text-[#c5a880]" />
        </Link>
      </div>
    </section>
  );
}
