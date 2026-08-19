"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageSquare, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { companyData } from "@/lib/data/companyData";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Materials", href: "/materials" },
  { name: "Why Us", href: "/why-us" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "py-3.5 bg-[#090a0c]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/40"
            : "py-6 bg-gradient-to-b from-black/80 via-black/30 to-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="group flex flex-col tracking-tight">
            <span className="text-lg sm:text-xl font-light tracking-[0.2em] text-white uppercase group-hover:text-[#dfc8a8] transition-colors">
              Gagangiri
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.35em] text-[#c5a880] uppercase -mt-0.5">
              Glass House
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-2 text-xs xl:text-sm font-medium tracking-wider uppercase transition-colors duration-200",
                    isActive
                      ? "text-[#dfc8a8]"
                      : "text-[#9ea3ae] hover:text-white"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#c5a880]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${companyData.phoneRaw}`}
              className="flex items-center gap-2 text-xs font-mono tracking-wider text-[#9ea3ae] hover:text-[#dfc8a8] transition-colors py-2 px-3 rounded-full hover:bg-white/[0.03]"
            >
              <Phone className="w-3.5 h-3.5 text-[#c5a880]" />
              <span>{companyData.phone}</span>
            </a>

            <Button href="/contact" variant="primary" size="sm" withArrow>
              Get a Quote
            </Button>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#c5a880]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Curtain Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#090a0c]/98 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            {/* Links List */}
            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#c5a880] uppercase mb-2">
                Navigation Directory
              </span>
              {navLinks.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center justify-between py-3 text-xl font-light tracking-wide border-b border-white/[0.06] transition-colors",
                        isActive ? "text-[#dfc8a8] font-normal" : "text-[#9ea3ae] hover:text-white"
                      )}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className={cn("w-4 h-4", isActive ? "text-[#c5a880]" : "text-white/30")} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Contact & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="pt-6 mt-6 border-t border-white/10 flex flex-col gap-3"
            >
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${companyData.phoneRaw}`}
                  className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors truncate"
                  title={`Call ${companyData.phone}`}
                >
                  <Phone className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                  <span className="truncate">{companyData.phone}</span>
                </a>
                <a
                  href={`tel:${companyData.phoneSecondaryRaw}`}
                  className="flex items-center justify-center gap-1.5 py-3 px-2 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors truncate"
                  title={`Call ${companyData.phoneSecondary}`}
                >
                  <Phone className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                  <span className="truncate">{companyData.phoneSecondary}</span>
                </a>
              </div>

              <a
                href={`https://wa.me/${companyData.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 text-xs font-semibold uppercase tracking-wider text-[#25D366] hover:bg-[#25D366]/30 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full justify-center"
              >
                Request Architectural Quote
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
