import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicesData } from "@/lib/data/servicesData";

export const metadata: Metadata = {
  title: "Architectural Services & Catalogue | Gagangiri Glass House",
  description:
    "Explore our complete range of 13 architectural glazing, aluminium, uPVC, facade cladding, and interior solutions.",
};

export default function ServicesPage() {
  return (
    <div className="relative pt-24 pb-24">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-[#090a0c] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Architectural Catalogue</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
            Solutions For Every <span className="font-normal italic text-[#dfc8a8]">Modern Space.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#9ea3ae] font-light max-w-2xl mx-auto leading-relaxed">
            From precision slimline aluminium sliding systems to acoustic glass partitions and 100% waterproof SPC wooden flooring, explore our 13 specialized engineering disciplines.
          </p>
        </div>
      </section>

      {/* 13 Services Grid */}
      <section className="py-20 bg-[#0c0e12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group relative rounded-2xl overflow-hidden bg-[#12141a] border border-white/10 hover:border-[#c5a880]/50 transition-all duration-500 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#c5a880]/10"
                data-cursor="Explore"
              >
                {/* Image Container with Zoom */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12141a] via-black/30 to-transparent" />

                  {/* Number & Brand Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <div className="font-mono text-xs font-bold text-[#c5a880] px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10">
                      {service.number}
                    </div>

                    {service.brandPartner && (
                      <div className="font-mono text-[10px] font-semibold text-[#dfc8a8] px-2.5 py-1 rounded-full bg-[#c5a880]/20 backdrop-blur-md border border-[#c5a880]/40">
                        {service.brandPartner}
                      </div>
                    )}
                  </div>

                  {/* Top Right Arrow */}
                  <div className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/15 transition-all duration-300 group-hover:bg-[#c5a880] group-hover:text-[#090a0c] group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono tracking-[0.2em] text-[#dfc8a8] uppercase block mb-2">
                      {service.heroTagline}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-light text-white mb-3 group-hover:text-[#dfc8a8] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9ea3ae] font-light leading-relaxed mb-6 line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="font-mono text-[#c5a880]">{service.estimatedStartingPrice}</span>
                    <span className="font-semibold uppercase tracking-wider text-white/80 group-hover:text-white flex items-center gap-1">
                      View Details & Specs
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
