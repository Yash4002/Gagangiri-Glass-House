import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import HorizontalServices from "@/components/home/HorizontalServices";
import SignatureShowcase from "@/components/home/SignatureShowcase";
import WhyGagangiri from "@/components/home/WhyGagangiri";
import ProjectShowcase from "@/components/home/ProjectShowcase";
import FinalCTA from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <div className="relative">
      {/* 01: Fullscreen Hero */}
      <HeroSection />

      {/* 02: Introduction & Animated Stats */}
      <IntroSection />

      {/* 03: Horizontal Scrolling Services Showcase */}
      <HorizontalServices />

      {/* 04: Signature Showcase with Interactive Hotspots */}
      <SignatureShowcase />

      {/* 05: Why Gagangiri 5 Feature Blocks */}
      <WhyGagangiri />

      {/* 06: Filterable Masonry Project Gallery & Lightbox */}
      <ProjectShowcase />

      {/* 07: Final Conversion CTA */}
      <FinalCTA />
    </div>
  );
}
