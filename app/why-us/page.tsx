import type { Metadata } from "next";
import { Sparkles, CheckCircle2, ShieldCheck, Compass, Award, PenTool, Cpu, Wrench, Layers } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { companyData } from "@/lib/data/companyData";

export const metadata: Metadata = {
  title: "Why Choose Us & 7-Step Process | Gagangiri Glass House",
  description:
    "Learn why architects and luxury homeowners choose Gagangiri Glass House. Explore our rigorous 7-step turnkey execution pipeline.",
};

const pillarDetails = [
  {
    icon: Award,
    title: "Quality Materials",
    tagline: "Aerospace-Grade Metallurgy & Certified Glazing",
    desc: "We never compromise on metal gauge, alloy purity, or glass tempering standards. We source 6063-T6 architectural aluminium, Saint-Gobain toughened & laminated glass, and Marine Grade 316 stainless steel accessories designed for intense tropical sun and saline coastal weather.",
  },
  {
    icon: Wrench,
    title: "Expert Installation",
    tagline: "Factory-Trained Senior Installation Crews",
    desc: "Even the world's finest architectural profile will leak or rattle if fitted poorly. Our dedicated in-house technicians carry out laser-aligned anchor fastening, structural silicone weathersealing, and frictionless roller balance adjustments.",
  },
  {
    icon: PenTool,
    title: "Customized Solutions",
    tagline: "Tailored to Your Architectural Blueprint",
    desc: "From 4-meter tall slimline glass panels with zero corner posts to custom geometric glass pyramid skylights, we engineer solutions adapted precisely to your site's physical opening dimensions and structural wind loads.",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    tagline: "CNC Machining & Digital Shop Drawings",
    desc: "We combine advanced CAD modeling, FEA stress simulations, automatic double-miter saw precision cuts, and smart switchable PDLC privacy glass to deliver next-generation architectural facades.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    tagline: "No Ambiguity. Verified Deliverables.",
    desc: "From laser site measurements to sample approval, fabrication milestone updates, and clear 10-to-15 year written warranty certificates, our clients enjoy complete peace of mind.",
  }
];

export default function WhyUsPage() {
  return (
    <div className="relative pt-24 pb-28">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-[#090a0c] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Trust Standard</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
            More Than Products. <span className="font-normal italic text-[#dfc8a8]">We Deliver Possibilities.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#9ea3ae] font-light max-w-2xl mx-auto leading-relaxed">
            Discover why India's leading architects, interior designers, and luxury estate owners trust Gagangiri Glass House for their most ambitious architectural spaces.
          </p>
        </div>
      </section>

      {/* 5 Pillars of Excellence */}
      <section className="py-24 bg-[#0c0e12] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Core Advantages"
            number="01"
            title="The 5 Pillars of"
            highlight="Gagangiri Excellence"
            subtitle="Engineered with uncompromising precision, premium raw materials, and certified installation mastery."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {pillarDetails.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`p-8 sm:p-10 rounded-3xl bg-[#12151c] border border-white/10 hover:border-[#c5a880]/40 transition-all duration-300 flex flex-col justify-between ${
                    idx === 0 ? "lg:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#dfc8a8]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#c5a880]/80">0{idx + 1}</span>
                    </div>

                    <span className="text-[11px] font-mono text-[#c5a880] uppercase tracking-wider block mb-1">
                      {pillar.tagline}
                    </span>
                    <h3 className="text-2xl font-light text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#9ea3ae] font-light leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-white/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880]" />
                    <span>Guaranteed Gagangiri Benchmark</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7-Step Animated Process Timeline */}
      <section className="py-24 md:py-32 bg-[#090a0c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Execution Workflow"
            number="02"
            title="Our 7-Step"
            highlight="Turnkey Process"
            subtitle="From initial concept and laser measurements to precision fabrication and certified handover."
            align="center"
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyData.processSteps.map((step, idx) => (
              <div
                key={step.step}
                className={`p-6 sm:p-8 rounded-2xl bg-[#12151c] border border-white/10 hover:border-[#c5a880]/40 transition-all duration-300 flex flex-col justify-between ${
                  idx === 6 ? "md:col-span-2 lg:col-span-2 bg-gradient-to-r from-[#12151c] to-[#181d26]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-light text-[#c5a880]">
                      {step.step}
                    </span>
                    <div className="h-1.5 w-1.5 rounded-full bg-[#c5a880]" />
                  </div>

                  <h4 className="text-lg font-medium text-white mb-2">{step.title}</h4>
                  <p className="text-xs sm:text-sm text-[#9ea3ae] font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/[0.06] text-[10px] font-mono text-white/40 uppercase">
                  Stage 0{idx + 1} of 07
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Trust Action */}
          <div className="mt-16 text-center">
            <Button href="/contact" variant="primary" size="lg" withArrow>
              Schedule Your Site Measurement
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
