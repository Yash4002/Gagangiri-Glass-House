"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import Button from "./Button";
import { companyData } from "@/lib/data/companyData";

export interface LightboxImage {
  src: string;
  title: string;
  category?: string;
  description?: string;
  specs?: string;
}

interface LightboxModalProps {
  images: LightboxImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function LightboxModal({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((currentIndex - 1 + images.length) % images.length);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || images.length === 0) return null;

  const current = images[currentIndex] || images[0];

  const whatsappMessage = `Hi Gagangiri Glass House, I am inquiring about the project/service image: "${current.title}" (${current.category || "Architectural Glazing"}). Please share details.`;
  const whatsappUrl = `https://wa.me/${companyData.whatsappRaw}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
              className="absolute left-4 md:left-8 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => onNavigate((currentIndex + 1) % images.length)}
              className="absolute right-4 md:right-8 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Main Content Modal Container */}
        <motion.div
          key={currentIndex}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-6xl w-full max-h-[90vh] flex flex-col md:flex-row bg-[#101216] border border-white/10 rounded-xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image Area */}
          <div className="relative flex-1 min-h-[300px] md:min-h-[550px] bg-black/50 flex items-center justify-center overflow-hidden">
            <Image
              src={current.src}
              alt={current.title}
              fill
              className="object-contain"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>

          {/* Details Sidebar */}
          <div className="w-full md:w-80 lg:w-96 p-6 md:p-8 flex flex-col justify-between bg-[#14171d] border-t md:border-t-0 md:border-l border-white/10">
            <div>
              {/* Category & Index Indicator */}
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#c5a880] mb-3">
                <span>{current.category || "Architectural Work"}</span>
                <span className="font-mono text-white/50">
                  {currentIndex + 1} / {images.length}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-light text-white mb-4 leading-tight">
                {current.title}
              </h3>

              {/* Description */}
              {current.description && (
                <p className="text-sm text-[#9ea3ae] leading-relaxed mb-6 font-light">
                  {current.description}
                </p>
              )}

              {/* Specs Tag */}
              {current.specs && (
                <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 mb-6">
                  <p className="text-[11px] uppercase tracking-wider text-[#c5a880] mb-1 font-semibold">
                    Specification Note
                  </p>
                  <p className="text-xs text-white/80 font-mono">{current.specs}</p>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <Button
                href={whatsappUrl}
                external
                variant="primary"
                size="sm"
                className="w-full justify-center"
              >
                Inquire on WhatsApp
              </Button>
              <Button
                href="/contact"
                variant="glass"
                size="sm"
                className="w-full justify-center"
                onClick={onClose}
              >
                Request Custom Quote
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
