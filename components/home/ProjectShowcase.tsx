"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin, Eye } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import LightboxModal, { LightboxImage } from "@/components/ui/LightboxModal";
import { projectsData } from "@/lib/data/projectsData";
import { cn } from "@/lib/utils";

const categories = ["All", "Residential", "Commercial", "Façade", "Glass", "Aluminium", "Interior"] as const;

export default function ProjectShowcase() {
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
    specs: `${p.location} • ${p.area} • ${p.servicesUsed.join(", ")}`,
  }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="relative py-24 md:py-36 bg-[#07090c] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <SectionHeading
            tag="Curated Portfolio"
            number="04"
            title="Spaces We've"
            highlight="Transformed"
            subtitle="Explore our executed residential estates, corporate landmarks, and bespoke architectural façades."
            className="mb-0 md:mb-0"
          />

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-[#dfc8a8] hover:text-white transition-colors"
          >
            <span>View Complete Project Archive</span>
            <ArrowUpRight className="w-4 h-4 text-[#c5a880]" />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer border",
                activeCategory === cat
                  ? "bg-[#c5a880] text-[#090a0c] font-semibold border-[#c5a880] shadow-lg shadow-[#c5a880]/10"
                  : "bg-white/[0.03] text-[#9ea3ae] border-white/10 hover:border-white/20 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              const isLarge = index === 0;

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={cn(
                    "group relative rounded-2xl overflow-hidden bg-[#12141a] border border-white/10 hover:border-[#c5a880]/50 transition-all duration-500 cursor-pointer shadow-xl",
                    isLarge ? "md:col-span-2 aspect-[16/10]" : "aspect-[4/3] md:aspect-[4/5]"
                  )}
                  onClick={() => openLightbox(index)}
                  data-cursor="View"
                >
                  {/* Image with slow zoom */}
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                  {/* Top Badges */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-black/60 backdrop-blur-md text-[#dfc8a8] border border-white/10">
                      {project.category}
                    </span>

                    <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/15 transition-all duration-300 group-hover:bg-[#c5a880] group-hover:text-[#090a0c]">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Bottom Content Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-[#c5a880] font-mono mb-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.location}</span>
                      <span className="text-white/30">•</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-light text-white mb-2 leading-snug group-hover:text-[#dfc8a8] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs text-[#9ea3ae] line-clamp-2 font-light mb-3">
                      {project.description}
                    </p>

                    {/* Services Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                      {project.servicesUsed.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="text-[10px] font-mono text-white/70 bg-white/[0.04] px-2 py-0.5 rounded"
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

      {/* Reusable Lightbox Modal */}
      <LightboxModal
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />
    </section>
  );
}
