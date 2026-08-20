export interface ServiceDetail {
  id: string;
  slug: string;
  number: string;
  title: string;
  brandPartner?: string;
  catalogName?: string;
  shortDesc: string;
  heroTagline: string;
  overview: string;
  heroImage: string;
  gallery: string[];
  features: { title: string; desc: string }[];
  specifications: { label: string; value: string }[];
  availableColors: { name: string; hex: string; desc: string }[];
  applications: string[];
  glassOptions?: string[];
  estimatedStartingPrice: string;
  warranty: string;
}

export const servicesData: ServiceDetail[] = [
  {
    id: "01",
    slug: "aluminium-windows-doors",
    number: "01",
    title: "Aluminium System Windows & Doors",
    shortDesc: "Precision-engineered slimline aluminium system window and door profiles designed for maximum glass area, superior thermal insulation, and timeless aesthetics.",
    heroTagline: "Precision. Performance. Elegance.",
    overview: "Our high-performance aluminium system window and door profiles combine architectural slim sightlines with uncompromising structural rigidity. Crafted with aerospace-grade 6063-T6 virgin aluminium alloys, multi-chambered thermal breaks, and multipoint European hardware, these systems provide exceptional resistance to high wind loads, monsoon downpours, and acoustic disturbances while maximizing natural daylight.",
    heroImage: "/images/aluminium-system-windows.jpg",
    gallery: [
      "/images/aluminium-system-windows.jpg",
      "/images/hero-facade.jpg",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Ultra-Slim Sightlines", desc: "Minimal visible frame profiles as narrow as 20mm, expanding panoramic outdoor views." },
      { title: "Thermal Break Technology", desc: "Polyamide insulating strips prevent heat conduction and maintain ambient indoor cooling." },
      { title: "European Multipoint Locks", desc: "High-security multi-point locking mechanisms for effortless glide and total security." },
      { title: "Heavy Windload Tested", desc: "Engineered to withstand coastal gales and high-rise structural wind pressures up to 3500 Pa." },
      { title: "Acoustic Attenuation", desc: "Sound reduction up to 42 dB with acoustic double-glazed laminate options." },
      { title: "Weatherproof EPDM Sealing", desc: "Continuous dual-gasket weatherstripping eliminates water ingress and air infiltration." }
    ],
    specifications: [
      { label: "Alloy Grade", value: "6063-T6 Architectural Grade Aluminium" },
      { label: "Profile Depth", value: "45mm, 65mm, 85mm, 120mm Heavy Duty Series" },
      { label: "Glass Capacity", value: "Single 6mm–12mm / DGU 24mm–36mm Double Glazed" },
      { label: "Surface Finish", value: "AkzoNobel Qualicoat Powder Coating / Anodized" },
      { label: "Hardware Grade", value: "German & Italian Multipoint Concealed Fittings" },
      { label: "Max Sash Height", value: "Up to 4.2 Meters per panel" }
    ],
    availableColors: [
      { name: "Matt Black", hex: "#1A1A1A", desc: "Deep architectural matte black" },
      { name: "Anthracite Grey", hex: "#383E42", desc: "Modern urban charcoal metallic" },
      { name: "Pure White", hex: "#F5F5F7", desc: "Clean architectural powder white" },
      { name: "Champagne Bronze", hex: "#8C7355", desc: "Luxury brushed metallic bronze" },
      { name: "Natural Teak Finish", hex: "#6E4723", desc: "Sublimated realistic wood texture" }
    ],
    applications: ["Luxury Modern Villas", "High-Rise Penthouses", "Commercial Facades", "Corporate Offices", "Boutique Hospitality"],
    glassOptions: ["Toughened Glass (8mm-12mm)", "Low-E Sunban Double Glazed (DGU)", "Acoustic PVB Laminated", "Reflective Tinted"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "10-Year Comprehensive Profile & Coating Warranty"
  },
  {
    id: "02",
    slug: "sliding-folding-systems",
    number: "02",
    title: "Sliding & Folding Door Systems",
    shortDesc: "Effortless floor-to-ceiling bi-fold and multi-track sliding glass doors that dissolve boundaries between interior living and exterior landscapes.",
    heroTagline: "Seamless Transitions. Limitless Living.",
    overview: "Our sliding and folding glass door systems (Bi-Fold & Lift-and-Slide) transform expansive wall openings into panoramic vistas. Engineered with heavy-duty stainless steel bottom-running tandem rollers and sunken flush floor tracks, panels glides smoothly with a feather-touch touch. Ideal for connecting living lounges to swimming pool decks, landscaped gardens, and open-air patios.",
    heroImage: "/images/sliding-folding-doors.jpg",
    gallery: [
      "/images/sliding-folding-doors.jpg",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Concealed Flush Threshold", desc: "Zero-trip flush floor track that creates a seamless seamless transition across flooring surfaces." },
      { title: "Heavy Duty Load Capacity", desc: "Precision rollers supporting panel weights up to 400kg per sash without friction." },
      { title: "Versatile Stacking Schemes", desc: "Configurable with 2 to 10 folding or sliding panels stacking neatly to either side." },
      { title: "Corner-Free Openings", desc: "90-degree floating corner openable systems with no stationary corner post." },
      { title: "Anti-Jemmy Security Pins", desc: "Concealed interlocking shootbolts for certified intrusion protection." }
    ],
    specifications: [
      { label: "Configurations", value: "2 to 10 Panels (Bi-Fold / Multi-Track Sliding)" },
      { label: "Roller System", value: "Dual Stainless Steel 316 Sealed Bearings" },
      { label: "Max Panel Dimensions", value: "3.5m Width x 4.0m Height per panel" },
      { label: "Track Options", value: "Flush Low-Profile Track / Weathered High-Performance Track" },
      { label: "Infill Thickness", value: "10mm to 32mm DGU Glass" }
    ],
    availableColors: [
      { name: "Matt Black", hex: "#1A1A1A", desc: "Sleek contemporary obsidian" },
      { name: "Metallic Charcoal", hex: "#2E3138", desc: "Rich satin charcoal" },
      { name: "Brushed Bronze", hex: "#7E6347", desc: "Warm architectural bronze" },
      { name: "Warm White", hex: "#EDEBE6", desc: "Soft architectural warm white" },
      { name: "Walnut Wood Grain", hex: "#4A3319", desc: "Textured Italian walnut grain" }
    ],
    applications: ["Villa Living Rooms", "Poolside Cabanas", "Penthouse Terraces", "Luxury Restaurants & Cafes", "Showrooms"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "10-Year Hardware & Frame Warranty"
  },
  {
    id: "03",
    slug: "upvc-windows-doors",
    number: "03",
    title: "uPVC Windows & Doors",
    shortDesc: "Multi-chambered energy-efficient uPVC systems delivering superior thermal insulation, soundproofing, and zero-maintenance durability against harsh weather.",
    heroTagline: "Quiet Comfort. High Energy Efficiency.",
    overview: "Manufactured using lead-free, UV-stabilized German formulation uPVC compound, our casement, sliding, and tilt-and-turn windows offer extraordinary acoustic damping and thermal performance. Galvanized steel reinforcement cores inside the chambers ensure structural integrity, resisting rust, rot, termites, and saline coastal air for decades.",
    heroImage: "/images/upvc-windows-doors.jpg",
    gallery: [
      "/images/upvc-windows-doors.jpg",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Lead-Free Eco-Friendly Profile", desc: "100% recyclable, UV-stabilized compound designed for intense tropical sun." },
      { title: "Multi-Chamber Insulation", desc: "5-6 internal air chambers trap heat and reduce air conditioning electricity costs up to 30%." },
      { title: "Galvanized Steel Core", desc: "High-grade 1.5mm zinc-coated steel reinforcement inside every sash and frame." },
      { title: "Fusion-Welded Corners", desc: "Seamless corner joints welded at 240°C for zero water penetration." }
    ],
    specifications: [
      { label: "Chamber Count", value: "3, 5 & 6 Chamber High-Spec Profiles" },
      { label: "Reinforcement", value: "Hot-Dipped Galvanized Steel (GI)" },
      { label: "Sound Insulation", value: "Up to 40 dB Acoustic Damping" },
      { label: "Hardware", value: "Roto / Siegenia German Mechanisms" }
    ],
    availableColors: [
      { name: "Pristine White", hex: "#FFFFFF", desc: "High-gloss UV stabilized white" },
      { name: "Golden Oak Laminate", hex: "#8B5A2B", desc: "Rich German foil woodgrain" },
      { name: "Dark Walnut", hex: "#3B271A", desc: "Deep espresso timber texture" },
      { name: "Anthracite Grey Foil", hex: "#373E48", desc: "Textured architectural slate" }
    ],
    applications: ["Residential Apartments", "Villas & Bunglows", "Hospitals & Clinics", "Educational Institutes", "Hotels"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "15-Year UV & Discoloration Guarantee"
  },
  {
    id: "04",
    slug: "glass-railings",
    number: "04",
    title: "Glass Railings",
    shortDesc: "Architectural frameless toughened glass railing systems with concealed aluminium base shoes, spigots, and stainless steel handrails for unobstructed views.",
    heroTagline: "Pure Transparency. Structural Mastery.",
    overview: "Our glass balustrade systems create an illusion of weightless transparency while meeting the highest international safety standards. Built using 12mm–17.52mm SentryGlas (SGP) or PVB toughened laminated glass and heavy-duty structural aluminium floor channels with dry-glaze clamping wedge technology, these railings are ideal for staircases, duplexes, balconies, and infinity pools.",
    heroImage: "/images/glass-railing.jpg",
    gallery: [
      "/images/glass-railing.jpg",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Continuous Bottom Channel", desc: "Heavy-extruded structural aluminium shoe recessed into floor for completely frameless look." },
      { title: "SGP Laminated Glass", desc: "Structural interlayer that remains rigid and upright even in the unlikely event of breakage." },
      { title: "Marine Grade SS 316 Fittings", desc: "Anti-corrosion stainless steel spigots, standoffs, and slim top-cap handrails." },
      { title: "Integrated LED Lighting", desc: "Concealed LED channel groove for dramatic downward architectural illumination." }
    ],
    specifications: [
      { label: "Glass Thickness", value: "12mm Toughened / 13.52mm - 17.52mm SGP Laminated" },
      { label: "Base Channel", value: "T6 High Tensile Aluminium Shoe (Anodized / Cladded)" },
      { label: "Fixing Options", value: "Top Mount, Side / Fascia Mount, Flush Embedded" },
      { label: "Handrail Options", value: "Frameless / Slim U-Channel / Round / Square SS 316" }
    ],
    availableColors: [
      { name: "Clear Glass", hex: "#E6F0F2", desc: "Ultra-clear low-iron glass" },
      { name: "Euro Bronze Tint", hex: "#7E674F", desc: "Subtle warm bronze tint" },
      { name: "Charcoal Grey Tint", hex: "#4A4D52", desc: "Refined architectural smoke tint" },
      { name: "Frosted Glass", hex: "#D6DCE0", desc: "Satin acid-etched privacy finish" }
    ],
    applications: ["Balconies & Terraces", "Internal & External Staircases", "Swimming Pool Fencing", "Malls & Atriums", "Penthouse Decks"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "10-Year Structural Integrity Guarantee"
  },
  {
    id: "05",
    slug: "invisible-grills",
    number: "05",
    title: "Invisible Grills",
    shortDesc: "High-tensile Marine Grade 316 stainless steel cable safety grills providing impenetrable fall protection without sacrificing panoramic daylight and airflow.",
    heroTagline: "Uncompromised Safety. Uninterrupted Views.",
    overview: "Upgrade your balcony and window safety without feeling caged. Our invisible grill systems use 2.0mm to 3.0mm high-tensile 316 Marine Grade stainless steel cables coated with transparent nylon/Teflon. Spaced at 2 to 4 inches with heavy aluminium anchoring tracks, they withstand tension exceeding 400kg per cable, preventing accidental falls while keeping birds away and preserving pristine panoramic vistas.",
    heroImage: "/images/invisible-grills.jpg",
    gallery: [
      "/images/invisible-grills.jpg",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "High-Tensile 316 SS Wire", desc: "Marine-grade rust-proof cables with nylon coating against salt air and UV degradation." },
      { title: "400+ kg Tensile Strength", desc: "Certified load capacity preventing accidental child or pet falls." },
      { title: "Anti-Rust Aluminium Track", desc: "Anodized powder-coated base and top profile with tamper-proof screw caps." },
      { title: "Emergency Cut Option", desc: "Can be severed with wire cutters during fire evacuation emergencies." }
    ],
    specifications: [
      { label: "Cable Core", value: "AISI 316 Grade Stainless Steel 7x7 Multi-Strand" },
      { label: "Cable Diameter", value: "2.5mm / 3.0mm with Transparent Shield" },
      { label: "Gap Spacing", value: "2 Inch, 3 Inch or 4 Inch Pitch" },
      { label: "Tension Rigidity", value: "Hydraulically Tensioned to 1400N" }
    ],
    availableColors: [
      { name: "Invisible Translucent", hex: "#DCDFE4", desc: "Standard clear protective coating" },
      { name: "Charcoal Black Track", hex: "#1C1D1F", desc: "Matte black mounting casing" },
      { name: "Warm White Track", hex: "#F3F4F6", desc: "Pure white mounting casing" }
    ],
    applications: ["High-Rise Balconies", "Window Openings", "Stairwell Voids", "Terraces", "School & Commercial Atriums"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "5-Year Rust & Tensile Warranty"
  },
  {
    id: "06",
    slug: "glass-roofing",
    number: "06",
    title: "Glass Roofing & Skylights",
    shortDesc: "Engineered architectural glass pergolas, canopies, and atrium skylights featuring solar-control laminated glass and structural steel/aluminium framing.",
    heroTagline: "Drench Your Spaces in Pure Sunlight.",
    overview: "Bring open skies into courtyards, entrance porches, terraces, and interior atriums. Our glass roofing solutions are custom engineered with structural aluminium/mild-steel trusses and Low-E solar-reflective laminated glass. Designed to reject solar infrared heat while filling interiors with natural ambient light, complete with concealed gutter drainage systems.",
    heroImage: "/images/glass-roofing.jpg",
    gallery: [
      "/images/glass-roofing.jpg",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Solar Control Low-E Glass", desc: "Blocks up to 78% solar heat while transmitting pleasant glare-free natural light." },
      { title: "Structural Laminated Glass", desc: "Double layer toughened glass with PVB/SGP interlayer ensures zero overhead hazard." },
      { title: "Concealed Rainwater Gutters", desc: "Integrated aluminium perimeter drainage channels prevent water pooling." },
      { title: "Custom Geometric Framing", desc: "Pitched, curved, pyramid, lean-to, and flat geometric layouts." }
    ],
    specifications: [
      { label: "Glass Spec", value: "11.52mm to 21.52mm Laminated Heat Strengthened Glass" },
      { label: "Substructure", value: "Heavy-Gauge Structural Aluminium / Epoxy-Coated MS Tubes" },
      { label: "Sealant", value: "Dow Corning 995 Structural Silicone Glazing" },
      { label: "Slope Requirement", value: "Minimum 5°–15° for natural self-cleaning runoff" }
    ],
    availableColors: [
      { name: "Clear Low-E", hex: "#D6E5E8", desc: "Clear solar control" },
      { name: "Euro Bronze Tint", hex: "#7E674F", desc: "Warm bronze canopy tint" },
      { name: "Ocean Blue Tint", hex: "#4A6E7D", desc: "Cool sky blue tint" },
      { name: "Ceramic Frit Printed", hex: "#C2C7CE", desc: "Dot matrix solar shading pattern" }
    ],
    applications: ["Villa Entrance Porches", "Courtyard Atriums", "Rooftop Glass Rooms", "Gazebos & Pergolas", "Commercial Skylights"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "10-Year Water Leakage & Structural Warranty"
  },
  {
    id: "07",
    slug: "glass-partitions",
    number: "07",
    title: "Saint-Gobain Glass Partitions",
    brandPartner: "Saint-Gobain",
    catalogName: "Saint-Gobain SGG Stadip Silence & Masterglass Partitions",
    shortDesc: "Official Saint-Gobain architectural glass partition systems: SGG Stadip Silence acoustic glass, SGG Diamant extra-clear, fluted reeded Masterglass, and lacquered Planilaque dividers.",
    heroTagline: "Open Architecture. Acoustic Serenity by Saint-Gobain.",
    overview: "Crafted exclusively with genuine Saint-Gobain architectural glass, our bespoke partition systems redefine luxury interior boundaries. Incorporating Saint-Gobain SGG Stadip Silence acoustic laminated glass, SGG Diamant low-iron extra clear glass, and artistic SGG Masterglass reeded textures, these systems achieve up to 48 dB acoustic privacy for corporate boardrooms and luxury residences.",
    heroImage: "/images/glass-partitions.jpg",
    gallery: [
      "/images/glass-partitions.jpg",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Saint-Gobain SGG Stadip Silence", desc: "Special acoustic PVB interlayer achieving up to 48 dB sound isolation for ultimate confidentiality." },
      { title: "SGG Masterglass Fluted & Reeded", desc: "Sophisticated linear glass diffusion providing translucent visual privacy and architectural shadows." },
      { title: "SGG Diamant Ultra-Clear Low Iron", desc: "Zero green edge tint with 99% crystal clarity for frameless executive suites." },
      { title: "Saint-Gobain Planilaque Evolution", desc: "Lacquered colored back-painted glass panels for feature partitions and writing walls." }
    ],
    specifications: [
      { label: "Glass Manufacturer", value: "Saint-Gobain India Certified" },
      { label: "Acoustic Glass", value: "Saint-Gobain SGG Stadip Silence 10.76mm / 12.76mm" },
      { label: "Textured & Fluted", value: "Saint-Gobain SGG Masterglass / Master-Ray / Master-Shine" },
      { label: "Frame Profile", value: "Slimline 25mm Anodized Aluminium / Dry-Joint Frameless" },
      { label: "Acoustic Rating", value: "Rw 38 dB to 48 dB Sound Reduction" }
    ],
    availableColors: [
      { name: "SGG Diamant Ultra-Clear", hex: "#F2F7F9", desc: "Pure crystal low-iron Saint-Gobain glass" },
      { name: "SGG Masterglass Reeded", hex: "#D6DFE2", desc: "Iconic Saint-Gobain vertical fluted texture" },
      { name: "Anodized Matte Black Frame", hex: "#1A1A1A", desc: "Signature slim architectural matte black trim" },
      { name: "Brushed Brass Gold", hex: "#9E824C", desc: "Luxury satin gold brass perimeter profile" }
    ],
    applications: ["Executive Boardrooms", "Office Cabins", "Master Suite Walk-in Dividers", "Shower Cubicles", "Kitchen Separation Walls"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "10-Year Saint-Gobain Glazing & Hardware Warranty"
  },
  {
    id: "08",
    slug: "acp-cladding",
    number: "08",
    title: "Aluminium Composite Panels / ACP",
    brandPartner: "Alstone",
    catalogName: "Alstone Architectural ACP & Louvers Catalog",
    shortDesc: "Official Alstone ACP panels for weatherproof building facades, CNC parametric column cladding, canopies, and architectural louvers.",
    heroTagline: "Durable Modernity. Bold Facades by Alstone.",
    overview: "In authorized partnership with Alstone, we engineer and fabricate monumental exterior building facades, column claddings, and entrance canopies. Using fire-retardant (Alstone Class A2 / Class B1 FR Mineral Core) composite panels with PPG / Kynar 500 70% PVDF resin coatings, Alstone panels deliver flawless planar flatness, superior thermal insulation, and exceptional weather resistance.",
    heroImage: "/images/alstone-acp-facade.jpg",
    gallery: [
      "/images/alstone-acp-facade.jpg",
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Official Alstone Certified Panels", desc: "Virgin alloy sheets with certified Class A2 / Class B1 non-combustible mineral cores." },
      { title: "PPG / Kynar 500 PVDF Finish", desc: "Resistant to UV discoloration, extreme pollution, and tropical acid rain for 15+ years." },
      { title: "Parametric CNC Grooving", desc: "Precision CNC folding lines and 3D geometric parametric faceted cladding." },
      { title: "Alstone Wood & Metallic Series", desc: "Rich metallic sheens, authentic timber grains, and natural imperial stone finishes." }
    ],
    specifications: [
      { label: "Brand Partner", value: "Alstone Architectural ACP" },
      { label: "Panel Thickness", value: "3mm, 4mm, 6mm Exterior Heavy-Duty Grade" },
      { label: "Aluminium Skin", value: "0.25mm to 0.50mm AA3003/AA5005 Marine Grade Alloy" },
      { label: "Fire Classification", value: "Alstone Class A2 Non-Combustible / Class B1 Flame Retardant" },
      { label: "Coating", value: "70% Kynar 500 PVDF Dual & Triple Coat" }
    ],
    availableColors: [
      { name: "Alstone Metallic Silver", hex: "#C5CAD0", desc: "Classic architectural satin silver" },
      { name: "Alstone Champagne Gold", hex: "#B8A389", desc: "Luxury warm gold metallic finish" },
      { name: "Alstone Anthracite Grey", hex: "#3A3E45", desc: "Deep monolithic charcoal graphite" },
      { name: "Alstone Burma Teak Wood", hex: "#7A4D27", desc: "High-definition natural timber grain" },
      { name: "Alstone Imperial Marble", hex: "#DCD8D2", desc: "Realistic architectural stone texture" }
    ],
    applications: ["Commercial Building Facades", "Automobile Showrooms", "Petrol Pumps & Retail Outlets", "Canopy Soffit Cladding", "Corporate Headquarters"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "15-Year Alstone Comprehensive Warranty"
  },
  {
    id: "09",
    slug: "spc-flooring",
    number: "09",
    title: "SPC Wooden Flooring",
    shortDesc: "100% waterproof Stone Plastic Composite luxury vinyl flooring planks with authentic embossed-in-register wood textures, IXPE acoustic underlay, and click-lock installation.",
    heroTagline: "Authentic Timber Warmth. Zero Water Worries.",
    overview: "Engineered from limestone powder and virgin polymer stabilizers, our SPC (Stone Polymer Composite) flooring brings the authentic tactile warmth of European oak, walnut, and teak planks without the vulnerabilities of natural wood. Completely impervious to water spills, termite infestation, and seasonal expansion, with an attached IXPE acoustic pad for soft, quiet footing.",
    heroImage: "/images/spc-flooring.jpg",
    gallery: [
      "/images/spc-flooring.jpg",
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "100% Waterproof Rigid Core", desc: "Zero swelling or warping even during direct water immersion." },
      { title: "Embossed-in-Register (EIR)", desc: "Synchronized surface texture matching the visual grain pattern for authentic timber feel." },
      { title: "0.5mm Heavy Wear Layer", desc: "Diamond-grade ceramic bead UV coating resistant to high foot traffic and pet claws." },
      { title: "Unilin Click-Lock System", desc: "Glue-less interlocking installation directly over existing tiles without damage." },
      { title: "Integrated IXPE Acoustic Pad", desc: "Pre-attached 1.5mm acoustic foam absorbing footsteps and floor impact sounds." }
    ],
    specifications: [
      { label: "Overall Thickness", value: "5.0mm / 6.5mm (including 1.5mm IXPE pad)" },
      { label: "Wear Layer", value: "0.50mm (Commercial Class 33 Rating)" },
      { label: "Plank Dimension", value: "180mm x 1220mm (Herringbone 100mm x 600mm)" },
      { label: "Water & Termite Proof", value: "100% Lifetime Guarantee" }
    ],
    availableColors: [
      { name: "Nordic Brown", hex: "#7D5D42", desc: "Warm Scandinavian oak tone" },
      { name: "Country White", hex: "#E8E2D7", desc: "Airy whitewashed coastal wood" },
      { name: "Almond Brown", hex: "#9E7B5C", desc: "Gentle natural honey almond" },
      { name: "Deep Brown", hex: "#4A3222", desc: "Rich espresso antique timber" },
      { name: "Light Oak", hex: "#C8A97E", desc: "Subtle golden daylight oak" },
      { name: "Silver Grey", hex: "#9B9FA5", desc: "Modern architectural muted grey" },
      { name: "Western Oak", hex: "#8A6648", desc: "Warm rustic grain with authentic knots" },
      { name: "Walnut Brown", hex: "#543C28", desc: "Classic luxurious American walnut" },
      { name: "Golden Teak", hex: "#B87F3B", desc: "Rich traditional royal teak" },
      { name: "Smoky Brown", hex: "#635348", desc: "Contemporary muted grey-brown" },
      { name: "Black Cedar", hex: "#292624", desc: "Moody Japanese charred cedar aesthetic" },
      { name: "Red Cherry", hex: "#7E3A2B", desc: "Lustrous cherry timber with reddish warmth" },
      { name: "White Beech", hex: "#D6C7B2", desc: "Soft blonde European beech" },
      { name: "Rosewood", hex: "#592723", desc: "Exotic deep grain rosewood" },
      { name: "Ebony", hex: "#1C1B1A", desc: "Ultra-dark high contrast architectural plank" },
      { name: "Apple Wood", hex: "#A8724D", desc: "Warm amber fruitwood grain" }
    ],
    applications: ["Luxury Residences", "Commercial Offices", "Boutique Retail", "Hotel Suites", "Kitchens & Dining Areas"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "25-Year Residential / 10-Year Commercial Warranty"
  },
  {
    id: "10",
    slug: "silk-liquid-wallpaper",
    number: "10",
    title: "Zustina Silk Liquid Wallpaper",
    brandPartner: "Zustina",
    catalogName: "Zustina Eco Silk Plaster & Liquid Wallpaper Catalog",
    shortDesc: "Official Zustina Silk Plaster eco-luxury liquid wallpaper with natural silk fibers, cellulose, and decorative mineral glitter for seamless sensory walls.",
    heroTagline: "Sensory Walls. Eco-Luxury Finishes by Zustina.",
    overview: "As authorized partners of Zustina, we bring the revolutionary Zustina Silk Liquid Wallpaper (Silk Plaster) to modern residential and hospitality interiors. Formulated with 100% natural silk and textile fibers, cellulose, and mineral flakes, Zustina liquid wallpaper applies seamlessly without any joints, peeling corners, or pattern mismatches, creating velvety, breathable walls that dampen echoes and regulate thermal humidity.",
    heroImage: "/images/zustina-silk-wallpaper.jpg",
    gallery: [
      "/images/zustina-silk-wallpaper.jpg",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Zustina Seamless Monolithic Coat", desc: "Zero visible seams, peeling edges, or glue bubbles on flat, curved, or vaulted walls." },
      { title: "Natural Acoustic & Thermal Damping", desc: "Fibrous textile matrix absorbs flutter echoes and retains ambient room warmth." },
      { title: "100% Eco-Friendly & Zero VOC", desc: "Hypoallergenic, odorless, breathable, and anti-static natural silk formulation." },
      { title: "Easy Spot Repairable", desc: "Any damaged or scratched area can simply be sprayed with water and smoothed with a trowel." }
    ],
    specifications: [
      { label: "Brand Partner", value: "Zustina Eco Silk Plaster" },
      { label: "Composition", value: "Natural Silk Fibers, Cotton, Cellulose & Mineral Shimmer" },
      { label: "Application Thickness", value: "1.5mm – 2.0mm Single Seamless Coat" },
      { label: "Acoustic Absorption", value: "NRC 0.30 Sound Absorption" },
      { label: "Safety Rating", value: "Fire Retardant Class B, Zero Toxic VOC" }
    ],
    availableColors: [
      { name: "Zustina Opal Champagne", hex: "#E8DFD3", desc: "Soft silk shimmer beige with gold flakes" },
      { name: "Zustina Smoky Quartz", hex: "#6E6864", desc: "Velvety textured warm slate grey" },
      { name: "Zustina Rose Gold Lustre", hex: "#C79C8E", desc: "Subtle metallic blush with copper mineral" },
      { name: "Zustina Pearl White", hex: "#F7F5F0", desc: "Pure silk crystal mineral glow" },
      { name: "Zustina Royal Azure", hex: "#4A6E82", desc: "Deep sapphire silk textured plaster" }
    ],
    applications: ["Master Suite Accent Walls", "Home Cinema Theatres", "Living Room TV Backgrounds", "Luxury Hotel Suites", "Dining Room Ceilings"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "7-Year Zustina Material Guarantee"
  },
  {
    id: "11",
    slug: "vox-3d-wall-ceiling-hidden-doors",
    number: "11",
    title: "VOX 3D Wall Panels, Ceilings & Hidden Doors",
    brandPartner: "VOX",
    catalogName: "VOX Linerio Slats, Infratop Ceilings & Hidden Door Systems",
    shortDesc: "Official VOX Linerio acoustic 3D wall slat panels, VOX Infratop ceiling soffits, and integrated invisible flush hidden doors with concealed 3D hinges.",
    heroTagline: "Architectural Lines. Secret Openings by VOX.",
    overview: "In authorized partnership with VOX, we design and install premium VOX Linerio 3D acoustic wall slat panels, VOX Infratop ceiling soffit systems, and seamless hidden doors. The hidden door system flush-integrates within the continuous VOX wooden slat wall cladding using heavy-duty concealed 3D adjustable pivot hinges and magnetic latches, creating an unbroken monolithic architectural plane with invisible room entries.",
    heroImage: "/images/vox-hidden-doors-panels.jpg",
    gallery: [
      "/images/vox-hidden-doors-panels.jpg",
      "/images/designer-wardrobe-mirror.jpg",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "VOX Linerio 3D Slat Profiles", desc: "S-Line, M-Line, and L-Line lightweight polystyrene acoustic wall slats." },
      { title: "Flush Invisible Hidden Doors", desc: "Doors disappear completely into the slat pattern with concealed European 3D hinges." },
      { title: "VOX Infratop Ceiling Soffits", desc: "Perforated ventilation ceiling panels with authentic wood grain for indoor & outdoor soffits." },
      { title: "100% Moisture Proof & Recyclable", desc: "Termite-proof, zero swelling, and easy to clean with integrated LED groove channels." }
    ],
    specifications: [
      { label: "Brand Partner", value: "VOX Profiles & Ceilings" },
      { label: "Wall Slat Series", value: "VOX Linerio (S-Line 12mm, M-Line 21mm, L-Line 30mm)" },
      { label: "Ceiling System", value: "VOX Infratop Soffit with Concealed Fasteners" },
      { label: "Hidden Door Hardware", value: "Concealed 3D Pivot Hinges + Magnetic Silent Latches" },
      { label: "Fire & Water Resistance", value: "Class B-s2,d0 / 100% Waterproof" }
    ],
    availableColors: [
      { name: "VOX Natural Oak", hex: "#B88A58", desc: "Warm authentic Scandinavian oak" },
      { name: "VOX Mocca Wood", hex: "#6E4E37", desc: "Rich roasted coffee timber grain" },
      { name: "VOX Chocolate Dark", hex: "#422E1F", desc: "Deep aristocratic espresso walnut" },
      { name: "VOX Anthracite", hex: "#2C3038", desc: "Modern architectural matte slate" },
      { name: "VOX White Ash", hex: "#EAE6DE", desc: "Luminous contemporary blonde wood" }
    ],
    applications: ["Concealed Master Dressing Entrances", "Hallway Feature Walls", "Outdoor Balcony & Porch Ceilings", "Home Theatres", "Luxury Commercial Foyers"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "10-Year VOX System Guarantee"
  },
  {
    id: "12",
    slug: "designer-wardrobes",
    number: "12",
    title: "Designer Wardrobes",
    shortDesc: "Bespoke glass and aluminium profile walk-in closets, tinted fluted sliding wardrobe shutters, integrated warm LED illumination, and leather interior organization.",
    heroTagline: "Haute Couture for Your Living Spaces.",
    overview: "Craft your dream dressing suite with our bespoke wardrobe systems. Featuring ultra-slim Italian aluminium frame shutters, tinted bronze or reeded tempered glass doors, integrated magnetic proximity sensor LED lighting, and modular accessories including velvet jewelry trays, watch winders, and pull-out trouser racks.",
    heroImage: "/images/designer-wardrobe-mirror.jpg",
    gallery: [
      "/images/designer-wardrobe-mirror.jpg",
      "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Tinted & Fluted Glass Shutters", desc: "Bronze, grey or ribbed glass providing semi-translucent haute couture aesthetics." },
      { title: "Concealed 180° Pivot Hinges", desc: "Flush invisible hinges engineered for whisper-quiet closing." },
      { title: "Sensor-Activated LED Profiles", desc: "Embedded vertical channel lighting illuminates garments automatically upon door opening." },
      { title: "Custom Internal Organizers", desc: "Ergonomic modular storage configurations tailored to individual wardrobe collections." }
    ],
    specifications: [
      { label: "Profile Material", value: "Anodized Architectural Aluminium (Fluted / Flat)" },
      { label: "Glass Shutter", value: "5mm Toughened Tinted / Reeded / Lacquered Glass" },
      { label: "Internal Carcase", value: "Marine Grade HDHMR / Veneer / Leatherette" },
      { label: "Lighting", value: "24V High-CRI 90+ Warm White 3000K LED Channels" }
    ],
    availableColors: [
      { name: "Bronze Glass & Frame", hex: "#614E3C", desc: "Warm tinted bronze glass with brushed bronze frame" },
      { name: "Smoked Grey Glass & Black", hex: "#2E3033", desc: "Dark tinted glass with matte black frame" },
      { name: "Fluted Reeded Glass", hex: "#C4C9CC", desc: "Textured ribbed glass with champagne trim" }
    ],
    applications: ["Master Bedroom Walk-in Closets", "Penthouse Dressing Suites", "Luxury Villas", "Boutique Showrooms"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "10-Year Hardware & Frame Warranty"
  },
  {
    id: "13",
    slug: "designer-mirrors",
    number: "13",
    title: "Designer Mirrors",
    shortDesc: "Architectural LED backlit mirrors, smart anti-fog touch sensors, CNC beveled edges, organic asymmetrical silhouettes, and tinted bronze statement mirrors.",
    heroTagline: "Reflecting Perfection. Illuminating Beauty.",
    overview: "Elevate bathrooms, vanities, entry foyers, and living spaces with our customized architectural mirrors. Fabricated with Saint-Gobain copper-free and lead-free ultra-clear mirror glass, with precision CNC water-jet cut organic contours, integrated defogger demister pads, ambient backlighting, and three-tone touch sensor dimming.",
    heroImage: "/images/designer-wardrobe-mirror.jpg",
    gallery: [
      "/images/designer-wardrobe-mirror.jpg",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    features: [
      { title: "Ultra-Clear Copper-Free Glass", desc: "Highest reflectivity index with zero green-edge tint or black-edge corrosion." },
      { title: "Smart Touch Sensor Controls", desc: "Touch icon for power, 3-tone color temperature change (Warm/Natural/Cool), and dimming." },
      { title: "Integrated Anti-Fog Demister", desc: "Heated pad prevents mirror fogging during steaming hot showers." },
      { title: "Organic & Custom Shapes", desc: "CNC cut pill, arch, pebble, capsule, and geometric silhouettes." }
    ],
    specifications: [
      { label: "Glass Quality", value: "5mm/6mm Saint-Gobain Miralite Pure Ultra-Clear" },
      { label: "Illumination", value: "CRI > 95+ Waterproof IP65 LED Strip" },
      { label: "Frame Finish", value: "Frameless Polished Edge / Brushed Brass / Matte Black" },
      { label: "Electronics", value: "CE / RoHS Certified Power Supply & Touch Module" }
    ],
    availableColors: [
      { name: "Ultra-Clear Silver", hex: "#EEF2F5", desc: "Pure high-definition crystal reflection" },
      { name: "Euro Bronze Tinted", hex: "#7E674F", desc: "Rich mood decorative bronze mirror" },
      { name: "Charcoal Grey Mirror", hex: "#3A3D42", desc: "Contemporary dramatic smoke mirror" },
      { name: "Antique Gold Foil", hex: "#9E824C", desc: "Vintage distressed decorative mirror" }
    ],
    applications: ["Luxury Bathrooms", "Vanity Dressing Rooms", "Entrance Foyers", "Dining Area Accent Walls", "Salons & Spas"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "5-Year Silvering & Electronics Warranty"
  },
  {
    id: "14",
    slug: "custom-architectural-solutions",
    number: "14",
    title: "Customized Glass & Aluminium Work",
    shortDesc: "End-to-end bespoke engineering for monumental glass facades, spider glazing, kinetic louvres, spiral glass stairs, and challenging architectural visions.",
    heroTagline: "You Envision. We Engineer.",
    overview: "When standard catalogue items cannot fulfill your architectural ambition, Gagangiri Glass House provides custom bespoke design and fabrication. Working hand-in-hand with leading architects, interior designers, and structural consultants, we calculate structural wind load engineering, create 3D CAD shop drawings, and craft custom extruded aluminium profiles and curved glass facades.",
    heroImage: "/images/hero-facade.jpg",
    gallery: [
      "/images/hero-facade.jpg",
      "/images/glass-roofing.jpg",
      "/images/sliding-folding-doors.jpg"
    ],
    features: [
      { title: "Structural Engineering & Calculations", desc: "FEA stress analysis, windload modeling, and seismic compliance." },
      { title: "Curved & Bent Glass Systems", desc: "Custom radius toughened curved glass for cylindrical facades and spiral stairways." },
      { title: "Spider Point-Fixed Glazing", desc: "Stainless steel articulators and glass fin structural backbones." },
      { title: "Bespoke Aluminium Die Extrusion", desc: "Tailored profile geometries custom-extruded for distinctive project requirements." }
    ],
    specifications: [
      { label: "Engineering Deliverables", value: "3D BIM Models, Structural Calculations, Shop Drawings" },
      { label: "Glass Fabrication", value: "CNC Edging, Waterjet Cutting, SGP Lamination, Curved Toughening" },
      { label: "Metal Alloys", value: "Aluminium 6063/6061-T6, SS 316, Brass, Corten Steel" },
      { label: "Turnkey Execution", value: "Site Measurement, Fabrication, Rigging & Certified Installation" }
    ],
    availableColors: [
      { name: "Custom Architectural Match", hex: "#8A9099", desc: "RAL / Pantone custom powder coat matching" },
      { name: "Anodized Champagne", hex: "#9E886D", desc: "Anodized premium architectural bronze" },
      { name: "Mirror Polished SS", hex: "#E2E5E8", desc: "Marine-grade 316 stainless steel finish" }
    ],
    applications: ["Architectural Villa Statements", "Commercial Headquarters", "Flagship Brand Showrooms", "Museums & Cultural Centers"],
    estimatedStartingPrice: "Custom Quote on Request",
    warranty: "Turnkey Project Guarantee with Periodic Maintenance Support"
  }
];
