import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Button from "@/components/ui/Button";
import { companyData } from "@/lib/data/companyData";
import { CheckCircle2, Award, Sparkles, Target, Compass, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Gagangiri Glass House — Modern Facades & Architectural Solutions",
  description:
    "Discover Gagangiri Glass House's legacy in architectural glass, slimline aluminium systems, precision engineering, and turnkey facade craftsmanship.",
};

const values = [
  {
    icon: Award,
    title: "Uncompromising Quality",
    desc: "We exclusively employ certified 6063-T6 virgin aluminium, Saint-Gobain toughened & laminated glass, and European multipoint locking hardware."
  },
  {
    icon: Compass,
    title: "Millimeter Precision",
    desc: "Every site measurement is mapped with digital laser technology to ensure zero-tolerance fitment and seamless fluid mechanical glide."
  },
  {
    icon: Sparkles,
    title: "Architectural Innovation",
    desc: "Pioneering minimalist slim sightlines, flush floor thresholds, acoustic isolation, and smart switchable glass technologies."
  },
  {
    icon: Target,
    title: "Absolute Transparency",
    desc: "Clear engineering drawings, transparent material specifications, guaranteed schedules, and certified warranties with no hidden compromises."
  },
  {
    icon: Users,
    title: "Customer Satisfaction",
    desc: "Trusted by top architectural firms, luxury homeowners, and commercial builders across Maharashtra and Western India."
  }
];

export default function AboutPage() {
  return (
    <div className="relative pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-[#090a0c] overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Heritage & Vision</span>
              </div>

              <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6">
                Crafting Modern Spaces <span className="font-normal italic text-[#dfc8a8]">With Precision.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#9ea3ae] font-light leading-relaxed mb-8 max-w-2xl">
                Gagangiri Glass House is a premier architectural atelier dedicated to high-performance glass facades, slimline aluminium systems, frameless railings, and bespoke interior spaces.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button href="/projects" variant="primary" size="md" withArrow>
                  Explore Our Work
                </Button>
                <Button href="/contact" variant="glass" size="md">
                  Connect with Our Team
                </Button>
              </div>
            </div>

            {/* Right Hero Image (5 cols) */}
            <div className="lg:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src="/images/hero-facade.jpg"
                alt="Gagangiri Glass House Architectural Masterpiece"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#090a0c]/80 backdrop-blur-xl border border-white/15">
                <span className="text-xs font-mono uppercase text-[#c5a880] block mb-1">Architectural Philosophy</span>
                <p className="text-sm font-medium text-white">Engineering transparency with structural strength.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are & Stats */}
      <section className="py-24 md:py-32 bg-[#0c0e12] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Image (5 cols) */}
            <div className="lg:col-span-5 relative aspect-square sm:aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 order-2 lg:order-1">
              <Image
                src="/images/glass-partitions.jpg"
                alt="Architectural Craftsmanship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Text (7 cols) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <SectionHeading
                tag="Who We Are"
                number="01"
                title="Elevating Architecture"
                highlight="Through Precision"
                subtitle="We do not look at glass and aluminium as mere building materials; we treat them as architectural mediums that shape light, space, and emotional well-being."
              />

              <div className="space-y-4 text-sm sm:text-base text-[#9ea3ae] font-light leading-relaxed mb-8">
                <p>
                  Established over two decades ago, Gagangiri Glass House has evolved from a specialized glass fabrication workshop into a full-scale architectural façade and interior solutions powerhouse with over 20 years of craftsmanship.
                </p>
                <p>
                  Today, we collaborate with premier architects, structural consultants, and luxury homeowners to deliver expansive slimline sliding doors, hurricane-resistant frameless glass railings, 316 Marine Grade invisible safety grills, and 100% waterproof SPC wooden flooring.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/10">
                {companyData.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl sm:text-4xl font-light text-white font-mono mb-1">
                      <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                    </div>
                    <span className="text-xs font-mono text-[#dfc8a8] block">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy: Measure, Design, Build */}
      <section className="py-24 md:py-32 bg-[#090a0c] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Our Core Creed"
            number="02"
            title="Our Triad"
            highlight="Philosophy"
            subtitle="The three non-negotiable principles that guide every single project we execute."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {companyData.philosophy.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-8 rounded-2xl bg-[#12151c] border border-white/10 hover:border-[#c5a880]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-3xl text-[#c5a880]/40 font-light block mb-6">
                    0{idx + 1}
                  </span>
                  <h3 className="text-2xl font-light text-white mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#9ea3ae] font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-8 h-[2px] w-12 bg-[#c5a880]/40" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Company Journey Timeline */}
      <section className="py-24 md:py-32 bg-[#0c0e12] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="The Journey"
            number="03"
            title="A Decade of"
            highlight="Evolution"
            subtitle="From a specialized glazing workshop to an industry-leading architectural solutions provider."
            align="center"
          />

          <div className="mt-16 relative border-l border-white/15 ml-4 md:ml-32 space-y-12 max-w-3xl">
            {companyData.timeline.map((item) => (
              <div key={item.year} className="relative pl-8 sm:pl-12 group">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#090a0c] border-2 border-[#c5a880] group-hover:bg-[#dfc8a8] transition-colors" />

                <div className="p-6 sm:p-8 rounded-2xl bg-[#12151c] border border-white/10 group-hover:border-[#c5a880]/40 transition-all duration-300">
                  <span className="font-mono text-xs font-bold text-[#c5a880] uppercase tracking-widest bg-[#c5a880]/10 px-3 py-1 rounded-full mb-3 inline-block">
                    {item.year}
                  </span>
                  <h4 className="text-xl font-light text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-[#9ea3ae] font-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 md:py-32 bg-[#090a0c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Guiding Values"
            number="04"
            title="The Values That"
            highlight="Drive Us"
            subtitle="Built into every extrusion, screw, glass panel, and client interaction."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-8 rounded-2xl bg-[#12151c] border border-white/10 hover:border-[#c5a880]/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#dfc8a8] mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-light text-white mb-3">{v.title}</h4>
                    <p className="text-sm text-[#9ea3ae] font-light leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Testimonial Quote Highlight */}
          <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#12151c] via-[#161a22] to-[#12151c] border border-white/10 text-center max-w-4xl mx-auto">
            <p className="text-lg sm:text-2xl font-light italic text-[#dfc8a8] leading-relaxed mb-6">
              "{companyData.testimonials[0].quote}"
            </p>
            <div className="text-sm font-medium text-white">
              {companyData.testimonials[0].author}
            </div>
            <div className="text-xs font-mono text-[#c5a880]">
              {companyData.testimonials[0].role}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
