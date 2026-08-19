"use client";

import { useState } from "react";
import { Send, CheckCircle2, Phone, MessageSquare, MapPin, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { companyData } from "@/lib/data/companyData";
import { servicesData } from "@/lib/data/servicesData";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "Residential Villa",
    service: servicesData[0].title,
    location: "",
    budget: "₹ 5 Lakhs - ₹ 15 Lakhs",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate clean submission and preparation
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const whatsappInquiryUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent(
    `Hello Gagangiri Glass House,
New Inquiry from Website:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Project Type: ${formData.projectType}
Service Required: ${formData.service}
Location: ${formData.location}
Budget: ${formData.budget}
Message: ${formData.message}`
  )}`;

  return (
    <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-[#0e1015] border border-white/10 shadow-2xl">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-[0.2em] text-[#c5a880] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Direct Studio Inquiry</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-light text-white">
          Request an Architectural <span className="font-normal italic text-[#dfc8a8]">Consultation & Quote</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#9ea3ae] font-light mt-1">
          Share your project details and our senior architectural engineers will respond within 24 hours.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-2xl bg-[#141820] border border-[#c5a880]/40 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#c5a880]/20 flex items-center justify-center text-[#dfc8a8] mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-medium text-white">Thank You, {formData.name}!</h4>
          <p className="text-sm text-[#9ea3ae] font-light max-w-md mx-auto">
            Your inquiry for <span className="text-[#dfc8a8] font-medium">{formData.service}</span> has been received. Our engineering team is reviewing your specs.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              href={whatsappInquiryUrl}
              external
              variant="primary"
              size="sm"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>Forward Details to WhatsApp</span>
              </span>
            </Button>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs font-mono text-[#9ea3ae] hover:text-white uppercase tracking-wider underline cursor-pointer py-2 px-4"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ar. Rohan Deshmukh"
                className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white placeholder-white/25 text-sm focus:border-[#c5a880] focus:outline-none transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98000 00000"
                className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white placeholder-white/25 text-sm focus:border-[#c5a880] focus:outline-none transition-colors font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Email */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="rohan@example.com"
                className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white placeholder-white/25 text-sm focus:border-[#c5a880] focus:outline-none transition-colors"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
                Project City / Location *
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Mumbai, Pune, Alibaug, Lonavala"
                className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white placeholder-white/25 text-sm focus:border-[#c5a880] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Project Type */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
                Project Type
              </label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white text-sm focus:border-[#c5a880] focus:outline-none cursor-pointer"
              >
                <option value="Residential Villa">Residential Villa</option>
                <option value="Apartment / Penthouse">Apartment / Penthouse</option>
                <option value="Commercial Tower / Office">Commercial Tower / Office</option>
                <option value="Retail & Showroom">Retail & Showroom</option>
                <option value="Hospitality / Resort">Hospitality / Resort</option>
                <option value="Custom Renovation">Custom Renovation</option>
              </select>
            </div>

            {/* Required Service */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
                Required Solution
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white text-sm focus:border-[#c5a880] focus:outline-none cursor-pointer"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
                Approximate Budget
              </label>
              <select
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white text-sm focus:border-[#c5a880] focus:outline-none cursor-pointer"
              >
                <option value="Under ₹ 2 Lakhs">Under ₹ 2 Lakhs</option>
                <option value="₹ 2 Lakhs - ₹ 5 Lakhs">₹ 2 Lakhs - ₹ 5 Lakhs</option>
                <option value="₹ 5 Lakhs - ₹ 15 Lakhs">₹ 5 Lakhs - ₹ 15 Lakhs</option>
                <option value="₹ 15 Lakhs - ₹ 35 Lakhs">₹ 15 Lakhs - ₹ 35 Lakhs</option>
                <option value="₹ 35 Lakhs+ Monumental">₹ 35 Lakhs+ Monumental</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#c5a880] mb-2">
              Project Description & Specific Measurements / Requirements
            </label>
            <textarea
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about the elevation, number of openings, floor level, glass preferences, or timeframe..."
              className="w-full px-4 py-3.5 rounded-xl bg-[#14171e] border border-white/10 text-white placeholder-white/25 text-sm focus:border-[#c5a880] focus:outline-none transition-colors"
            />
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              disabled={loading}
            >
              {loading ? "Processing..." : "REQUEST A QUOTE"}
            </Button>

            <span className="text-xs text-[#9ea3ae] font-light">
              We respect your privacy. No spam.
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
