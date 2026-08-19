import type { Metadata } from "next";
import { Sparkles, Phone, MessageSquare, MapPin, Mail, Clock, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import EstimatorCalculator from "@/components/contact/EstimatorCalculator";
import ContactForm from "@/components/contact/ContactForm";
import Button from "@/components/ui/Button";
import { companyData } from "@/lib/data/companyData";

export const metadata: Metadata = {
  title: "Contact Us & Instant Cost Estimator | Gagangiri Glass House",
  description:
    "Get an instant architectural quote for your glass facade, aluminium slimline doors, frameless railings, or SPC flooring. Connect directly with Gagangiri Glass House.",
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent("Hello Gagangiri Glass House, I would like to schedule an architectural consultation.")}`;

  return (
    <div className="relative pt-24 pb-28">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-[#090a0c] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 architectural-grid-bg opacity-20 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Studio & Engineering Desk</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
            Let's Build Something <span className="font-normal italic text-[#dfc8a8]">Beautiful.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#9ea3ae] font-light max-w-2xl mx-auto leading-relaxed mb-10">
            Tell us about your project and our senior engineering team will help you calculate structural wind loads, select matching finishes, and execute flawless installation.
          </p>

          {/* Quick Connect Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href={`tel:${companyData.phoneRaw}`}
              variant="primary"
              size="md"
            >
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Call: {companyData.phone}</span>
              </span>
            </Button>

            <Button
              href={`tel:${companyData.phoneSecondaryRaw}`}
              variant="glass"
              size="md"
            >
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#c5a880]" />
                <span>Call: {companyData.phoneSecondary}</span>
              </span>
            </Button>

            <Button
              href={whatsappUrl}
              external
              variant="glass"
              size="md"
              className="text-[#25D366] hover:text-white border-[#25D366]/40"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </span>
            </Button>

            <a
              href={companyData.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-none border border-white/15 text-white text-xs md:text-sm font-medium tracking-widest uppercase hover:bg-white/[0.05] transition-colors inline-flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#c5a880]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Form & Estimator Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {/* Instant Cost Estimator Calculator Tool */}
        <section id="estimator">
          <EstimatorCalculator />
        </section>

        {/* Detailed Contact Form & Studio Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Form (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right Studio Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Studio Info Card */}
            <div className="p-8 rounded-3xl bg-[#0e1015] border border-white/10 shadow-xl space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a880] block">
                Studio Headquarters
              </span>

              <h4 className="text-2xl font-light text-white">
                Gagangiri Glass House
              </h4>

              <div className="space-y-4 text-xs sm:text-sm text-[#9ea3ae] font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                  <span className="text-white/80 leading-relaxed">
                    {companyData.address}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#c5a880] shrink-0" />
                  <span className="text-white/80 font-mono">Primary: {companyData.phone}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#c5a880] shrink-0" />
                  <span className="text-white/80 font-mono">Secondary: {companyData.phoneSecondary}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#c5a880] shrink-0" />
                  <span className="text-white/80">{companyData.email}</span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <span className="text-white/80">{companyData.businessHours}</span>
                </div>
              </div>
            </div>

            {/* Turnkey Service Territory Card */}
            <div className="p-8 rounded-3xl bg-[#0e1015] border border-white/10 shadow-xl space-y-3">
              <h5 className="text-sm font-semibold text-white uppercase tracking-wider">
                Service Footprint & Sites
              </h5>
              <p className="text-xs text-[#9ea3ae] font-light leading-relaxed">
                We provide turnkey architectural measurements, fabrication, and certified installations across:
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Mumbai", "Pune", "Alibaug", "Lonavala & Khandala", "Nashik", "Navi Mumbai", "Thane", "Western Maharashtra"].map((city) => (
                  <span key={city} className="text-[11px] font-mono text-white/80 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Map Section */}
        <div className="rounded-3xl overflow-hidden border border-white/10 h-[380px] relative bg-[#12151c] shadow-2xl">
          <iframe
            src={companyData.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(90%)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Gagangiri Glass House Location"
          />
        </div>
      </div>
    </div>
  );
}
