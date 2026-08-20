"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ShieldCheck, Sparkles, Compass } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const words = "Modern Facades. Timeless Spaces.".split(" ");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#090a0c]">
      {/* Cinematic Background Image with Zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/hero-facade.jpg"
            alt="Luxury modern architectural facade by Gagangiri Glass House"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Architectural Vignette and Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#090a0c]/65 to-black/40" />
          <div className="absolute inset-0 bg-radial from-transparent via-[#090a0c]/40 to-[#090a0c]/90" />
        </motion.div>
      </div>

      {/* Decorative Architectural Grid Overlay */}
      <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none z-10" />

      {/* Architectural Geometric Lines */}
      <div className="absolute left-8 md:left-16 top-0 bottom-0 w-[1px] bg-white/[0.06] hidden lg:block z-10" />
      <div className="absolute right-8 md:right-16 top-0 bottom-0 w-[1px] bg-white/[0.06] hidden lg:block z-10" />

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20 flex flex-col items-center">
        {/* Subtle Architectural Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/10 text-xs font-mono tracking-[0.25em] text-[#dfc8a8] uppercase mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#c5a880]" />
          <span>Architectural Glazing & Facade Atelier</span>
        </motion.div>

        {/* Brand Title (Prominent Architectural Headline) */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.16em] sm:tracking-[0.22em] uppercase text-white mb-4 sm:mb-6"
        >
          <span className="font-light tracking-[0.18em] text-white">GAGANGIRI </span>
          <span className="font-normal italic text-[#dfc8a8] tracking-[0.18em]">GLASS HOUSE</span>
        </motion.h1>

        {/* Main Tagline with Staggered Word Reveal */}
        <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extralight tracking-tight text-white/90 leading-[1.15] mb-6 max-w-3xl">
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4 + index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block mr-2 sm:mr-3 ${
                word.includes("Timeless") ? "italic font-normal text-[#dfc8a8]" : "text-white/80"
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h2>

        {/* Supporting Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-[#9ea3ae] font-light max-w-2xl leading-relaxed mb-10"
        >
          Premium Glass, Aluminium, uPVC & Architectural Solutions for Modern Homes and Commercial Spaces.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto justify-center"
        >
          <Button
            href="/projects"
            variant="primary"
            size="lg"
            withArrow
            className="w-full sm:w-auto"
          >
            Explore Our Work
          </Button>

          <Button
            href="/contact"
            variant="glass"
            size="lg"
            className="w-full sm:w-auto"
          >
            Get a Free Quote
          </Button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-14 hidden sm:flex items-center gap-8 text-[11px] font-mono tracking-widest text-[#9ea3ae]/80 uppercase"
        >
          <div className="flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Precision German Tech</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>15-Year Quality Guarantee</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[10px] font-mono tracking-[0.3em] text-[#9ea3ae] uppercase select-none"
      >
        <span>SCROLL TO EXPLORE</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#c5a880]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
