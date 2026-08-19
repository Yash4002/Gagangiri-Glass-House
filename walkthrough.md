# Gagangiri Glass House — Architectural Website Walkthrough

## Executive Overview
The **Gagangiri Glass House** digital architectural platform has been built to elevate the brand from a standard fabrication company into a **luxury architectural facade atelier and high-end interior solutions brand**.

The application is built on **Next.js (App Router) + React + TypeScript + Tailwind CSS + Framer Motion + Lenis Smooth Scroll**, featuring custom photography, rich micro-interactions, dark obsidian aesthetics, subtle champagne/bronze accents, and interactive tools.

---

## Workspace Location
- **Directory**: `C:\Users\LOQ\.gemini\antigravity\scratch\gagangiri-glass-house`
- **Development Server**: [http://localhost:3000](http://localhost:3000)

---

## Visual Aesthetics & Design System
- **Color Tokens**: Obsidian deep black (`#090a0c`, `#101216`), Warm off-white (`#f8f9fa`), Champagne Bronze (`#c5a880`, `#dfc8a8`), and frosted glass panels (`backdrop-blur-xl bg-white/[0.03] border-white/10`).
- **Typography**: Google Fonts `Plus Jakarta Sans` for titles and `Inter` for clean technical body copy with refined tracking and optical kerning.
- **Micro-Interactions**: Custom magnetic cursor with context sensing, slow image hover zoom, word-by-word reveal, scroll progress indicators, and glassmorphic navigation transitions.

---

## Page-by-Page Summary

### 1. Home Page (`/`)
- **Fullscreen Hero**: Slow zoom background of a luxury modern villa facade, staggered headline reveal (*"Modern Facades. Timeless Spaces."*), live trust indicators, and animated scroll indicator.
- **Company Intro**: *"We Build Spaces That Feel Different"* with animated statistics (10+ Years, 500+ Projects, 1000+ Happy Clients, 100% Customized).
- **Horizontal Services Showcase**: Horizontal scrolling card carousel displaying featured architectural solutions with quick links.
- **Signature Showcase**: Full-width *"Designed Around Your Vision"* section highlighting structural engineering features.
- **Why Gagangiri**: 5 luxury feature pillars (*Precision, Premium Materials, Custom Design, Professional Installation, Long-Term Quality*).
- **Spaces We've Transformed**: Filterable masonry gallery (Residential, Commercial, Façade, Glass, Aluminium, Interior) with fullscreen Lightbox viewer.
- **Final CTA**: High-conversion dark banner with direct WhatsApp forwarding and quote trigger.

### 2. About Us (`/about`)
- **Hero**: *"Crafting Modern Spaces With Precision"* with architectural visuals.
- **Who We Are**: Detailed brand positioning and engineering legacy.
- **Triad Philosophy**: *Measure Precisely. Design Intelligently. Build Beautifully.*
- **Company Journey**: Interactive vertical timeline (2015 to 2026).
- **Core Values**: 5 foundational principles with luxury cards and verified architect testimonials.

### 3. Services Catalogue (`/services`)
- **Interactive Grid Showcase**: Complete catalogue of all 13 specialized architectural solutions:
  1. *Aluminium Windows & Doors*
  2. *Sliding & Folding Systems*
  3. *uPVC Windows & Doors*
  4. *Glass Railings*
  5. *Invisible Grills*
  6. *Glass Roofing & Skylights*
  7. *Glass Partitions*
  8. *Aluminium Composite Panels / ACP*
  9. *SPC Wooden Flooring*
  10. *Silk Liquid Wallpaper*
  11. *Designer Wardrobes*
  12. *Designer Mirrors*
  13. *Customized Architectural Solutions*
- Hover effects with image zoom, index badges, and direct links to dedicated service subpages.

### 4. Dynamic Service Details (`/services/[slug]`)
- **Dynamic Route**: Dedicated page for all 13 services.
- **Interactive Color Swatches**: Switch between Matt Black, Anthracite Grey, Pure White, Champagne Bronze, and Teak Finishes.
- **Technical Specifications**: Full engineering parameters table (Alloy Grade, Profile Depth, Glass Specs, Sealants, Hardware).
- **Spatial Applications**: Villas, Penthouses, Commercial Atriums, Corporate Suites.
- **Curated Photo Gallery**: High-resolution image gallery with Lightbox modal.
- **Instant Inquiry**: Pre-fills service name and chosen finish into WhatsApp and quote forms.

### 5. Projects & Gallery (`/projects`)
- **Category Filter Tabs**: All, Residential, Commercial, Façade, Glass, Aluminium, Interior.
- **Masonry Grid Layout**: Clean architectural cards with location tags, project area, architect credits, and year.
- **Fullscreen Lightbox**: High-res inspector with metadata, image transitions, and direct quote triggers.

### 6. Materials & Finishes Showroom (`/materials`)
- **Interactive SPC Flooring Visualizer**: Complete 16-color authentic wood-grain palette:
  - *Nordic Brown, Country White, Almond Brown, Deep Brown, Light Oak, Silver Grey, Western Oak, Walnut Brown, Golden Teak, Smoky Brown, Black Cedar, Red Cherry, White Beech, Rosewood, Ebony, Apple Wood*.
  - Live room visualizer updates floor color in real-time on swatch selection.
  - Direct *"Request Physical Sample Box"* button.
- **Aluminium Finishes**: Qualicoat Powder, 25-Micron Anodized, and Decoral Wood Sublimation finishes.
- **Performance Glass Systems**: Ultra-Clear Low-Iron, SGP Structural Laminated, Solar Control DGU, Fluted Reeded, and Smart Switchable PDLC Privacy Glass.

### 7. Why Choose Us & Process (`/why-us`)
- **5 Pillars of Excellence**: Comprehensive breakdown of materials, installation, engineering, and warranty.
- **7-Step Animated Process Workflow**:
  `01 Consultation` → `02 Site Visit` → `03 Design & 3D Engineering` → `04 Material Selection` → `05 Precision Fabrication` → `06 Installation` → `07 Final Inspection & Handover`.

### 8. Contact & Instant Cost Estimator (`/contact`)
- **Architectural Cost Estimator**: Interactive calculator that factors in service type, project scale, approximate sq.ft area, and material tier to compute ballpark pricing in ₹ INR.
- **Direct WhatsApp Forwarding**: Sends configured estimate details straight to WhatsApp.
- **Conversion Enquiry Form**: Comprehensive form with immediate feedback.
- **Studio Details & Map**: Interactive location map, contact numbers, and service territory footprint.

---

## Global Experience Elements
- **Sticky Navbar**: Transparent over hero, blur glassmorphic on scroll with reduced height and active route indicator. Full-screen curtain drawer on mobile.
- **Floating Contact Bar**: Sleek floating glass capsule on desktop + sticky bottom bar on mobile (`CALL NOW | WHATSAPP | GET QUOTE`).
- **SEO & Schema**: JSON-LD `LocalBusiness` schema, OpenGraph tags, `sitemap.xml`, and `robots.txt`.

---

## Verification & Build Results
- `npm run build`: **Success (Exit code 0)** with zero TypeScript errors. All 25 static & dynamic SSG routes compiled cleanly.
- `npm run dev`: **Running live on `http://localhost:3000`**.
