"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Sparkles, Eye, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import LightboxModal, { LightboxImage } from "@/components/ui/LightboxModal";
import { projectsData } from "@/lib/data/projectsData";
import { cn } from "@/lib/utils";

const categories = ["All", "Residential", "Commercial", "Façade", "Glass", "Aluminium", "Interior"] as const;

export default function ProjectsGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredProjects = activeCategory === "All"
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  const lightboxImages: LightboxImage[] = filteredProjects.map((p) => ({
    src: p.heroImage,
    title: p.title,
    category: p.category,
    description: p.description,
    specs: `${p.location} • Area: ${p.area} • Architect: ${p.architect}`,
  }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="relative pt-24 pb-28">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-[#090a0c] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Masterpiece Portfolio</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
            Built For <span className="font-normal italic text-[#dfc8a8]">Real Spaces.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#9ea3ae] font-light max-w-2xl mx-auto leading-relaxed">
            From sea-facing cliff villas to high-rise corporate boardrooms, discover how we turn complex architectural aspirations into structural realities.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer border",
                  activeCategory === cat
                    ? "bg-[#c5a880] text-[#090a0c] font-bold border-[#c5a880] shadow-lg shadow-[#c5a880]/15 scale-105"
                    : "bg-white/[0.03] text-[#9ea3ae] border-white/10 hover:border-white/20 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-20 bg-[#0c0e12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => {
                const isFeatured = project.featured;

                return (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className={cn(
                      "group relative rounded-3xl overflow-hidden bg-[#12141a] border border-white/10 hover:border-[#c5a880]/50 transition-all duration-500 cursor-pointer shadow-2xl flex flex-col justify-between",
                      isFeatured ? "md:col-span-2 aspect-[16/10]" : "aspect-[4/3] md:aspect-[4/5]"
                    )}
                    onClick={() => openLightbox(index)}
                    data-cursor="Inspect"
                  >
                    {/* Project Image */}
                    <div className="absolute inset-0">
                      <Image
                        src={project.heroImage}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                    </div>

                    {/* Top Meta Bar */}
                    <div className="relative z-10 p-6 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-black/70 backdrop-blur-md text-[#dfc8a8] border border-white/15">
                        {project.category} • {project.year}
                      </span>

                      <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/15 transition-all duration-300 group-hover:bg-[#c5a880] group-hover:text-[#090a0c] group-hover:rotate-45">
                        <Eye className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Bottom Details */}
                    <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#c5a880] font-mono mb-2">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{project.location}</span>
                        <span className="text-white/30">•</span>
                        <span>{project.area}</span>
                      </div>

                      <h3 className="text-2xl font-light text-white mb-2 leading-snug group-hover:text-[#dfc8a8] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#9ea3ae] line-clamp-2 font-light mb-4">
                        {project.description}
                      </p>

                      {/* Services badges */}
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                        {project.servicesUsed.map((s) => (
                          <span
                            key={s}
                            className="text-[10px] font-mono text-white/80 bg-white/[0.04] px-2.5 py-1 rounded-md"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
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
