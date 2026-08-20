"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const stats = [
  { value: 20, suffix: "+", label: "Years Experience", desc: "Two decades of engineering mastery" },
  { value: 500, suffix: "+", label: "Projects Completed", desc: "Luxury villas & towers" },
  { value: 1000, suffix: "+", label: "Happy Clients", desc: "Architects & homeowners" },
  { value: 100, suffix: "%", label: "Customized Solutions", desc: "Bespoke specifications" },
];

export default function IntroSection() {
  return (
    <section className="relative py-24 md:py-32 bg-[#0c0e12] overflow-hidden border-t border-b border-white/[0.06]">
      {/* Decorative Grid */}
      <div className="absolute inset-0 architectural-grid-bg opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column (7 cols) */}
          <div className="lg:col-span-7">
            <SectionHeading
              tag="The Architectural Studio"
              number="01"
              title="We Build Spaces That Feel"
              highlight="Different."
              subtitle="Where structural engineering meets visionary interior and exterior architecture. We design, fabricate, and install bespoke glass facades, slimline aluminium systems, and refined interior elements that redefine luxury living."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-4 text-sm sm:text-base text-[#9ea3ae] font-light leading-relaxed mb-10"
            >
              <p>
                From panoramic floor-to-ceiling slimline sliding doors that dissolve the boundary between indoors and outdoors, to high-tensile 316 Marine Grade invisible safety grills and 100% waterproof SPC flooring, every installation is engineered with millimeter precision.
              </p>
              <p>
                We do not deal in generic off-the-shelf assemblies. Every extrusion, glass pane, and hardware fitting is custom-engineered to withstand intense monsoons, high wind loads, and thermal demands while maintaining effortless, whisper-quiet operation.
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button href="/about" variant="primary" size="md" withArrow>
                Discover Our Philosophy
              </Button>
              <Button href="/services" variant="glass" size="md">
                Browse Solutions
              </Button>
            </motion.div>
          </div>

          {/* Right Image Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Main Architectural Image Container */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              <Image
                src="/images/sliding-folding-doors.jpg"
                alt="Luxury architectural sliding doors by Gagangiri Glass House"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Floating Architectural Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#101216]/80 backdrop-blur-xl border border-white/15">
                <p className="text-xs font-mono uppercase tracking-widest text-[#c5a880] mb-1">
                  Featured Execution
                </p>
                <p className="text-sm font-medium text-white">
                  Slimline Bi-Fold Glass Systems with Flush Sub-Floor Track
                </p>
              </div>
            </div>

            {/* Corner Decorative Accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-[#c5a880]/40 rounded-tr-xl pointer-events-none hidden sm:block" />
          </motion.div>
        </div>

        {/* Animated Statistics Row */}
        <div className="mt-20 pt-16 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white mb-2 font-mono">
                <AnimatedCounter
                  to={stat.value}
                  suffix={stat.suffix}
                  duration={2.2}
                />
              </div>
              <h4 className="text-sm sm:text-base font-medium text-[#dfc8a8] mb-1">
                {stat.label}
              </h4>
              <p className="text-xs text-[#9ea3ae] font-light">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
