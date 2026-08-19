export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: "Residential" | "Commercial" | "Façade" | "Glass" | "Aluminium" | "Interior";
  location: string;
  year: string;
  servicesUsed: string[];
  area: string;
  description: string;
  heroImage: string;
  images: string[];
  architect: string;
  featured: boolean;
  specs: { label: string; value: string }[];
}

export const projectsData: ProjectItem[] = [
  {
    id: "proj-01",
    title: "The Cascade Glass Villa",
    slug: "cascade-glass-villa",
    category: "Residential",
    location: "Alibaug & Mumbai Coast",
    year: "2025",
    servicesUsed: ["Aluminium Windows & Doors", "Sliding & Folding Systems", "Glass Railings", "SPC Wooden Flooring"],
    area: "8,500 sq.ft",
    description: "A monumental ocean-facing luxury residence featuring 4-meter tall slimline sliding aluminium glass systems, frameless glass cantilever balcony balustrades, and herringbone Nordic Brown SPC flooring.",
    heroImage: "/images/hero-facade.jpg",
    images: [
      "/images/hero-facade.jpg",
      "/images/sliding-folding-doors.jpg",
      "/images/glass-railing.jpg",
      "/images/spc-flooring.jpg"
    ],
    architect: "Studio Vistara Architects",
    featured: true,
    specs: [
      { label: "Glass System", value: "Sunban Low-E 28mm DGU Acoustic Glass" },
      { label: "Aluminium Profile", value: "Slimline 20mm Sightline 6063-T6 Black Anodized" },
      { label: "Balustrade Spec", value: "17.52mm SGP Laminated Frameless Shoe Base" },
      { label: "Flooring", value: "6.5mm Nordic Brown SPC Plank with IXPE" }
    ]
  },
  {
    id: "proj-02",
    title: "The Pavilion Penthouse",
    slug: "pavilion-penthouse",
    category: "Glass",
    location: "Worli, South Mumbai",
    year: "2025",
    servicesUsed: ["Glass Railings", "Invisible Grills", "Designer Mirrors", "Designer Wardrobes"],
    area: "5,200 sq.ft",
    description: "Panoramic 42nd-floor sky residence fitted with high-tensile 316 Marine Grade invisible grills, 360-degree frameless glass terrace railings, and bespoke tinted bronze walk-in wardrobe suites.",
    heroImage: "/images/glass-railing.jpg",
    images: [
      "/images/glass-railing.jpg",
      "/images/invisible-grills.jpg",
      "/images/designer-wardrobe-mirror.jpg"
    ],
    architect: "Atelier Morphosis",
    featured: true,
    specs: [
      { label: "Safety Grill", value: "3.0mm 316 SS Nylon Coated Wire (2 Inch Spacing)" },
      { label: "Railing Glass", value: "15mm Low-Iron Extra Clear Toughened" },
      { label: "Wardrobe Framing", value: "Fluted Bronze Profile with Integrated LED 3000K" }
    ]
  },
  {
    id: "proj-03",
    title: "Zenith Corporate Headquarters",
    slug: "zenith-corporate-hq",
    category: "Commercial",
    location: "BKC (Bandra Kurla Complex)",
    year: "2024",
    servicesUsed: ["Glass Partitions", "ACP / Aluminium Composite Panels", "Aluminium Windows & Doors"],
    area: "24,000 sq.ft",
    description: "A state-of-the-art financial corporate office featuring acoustic double-glazed glass partitions with fluted privacy panels, metallic silver ACP exterior canopies, and automated sliding glass doors.",
    heroImage: "/images/glass-partitions.jpg",
    images: [
      "/images/glass-partitions.jpg",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80"
    ],
    architect: "Genesis Urban Planners",
    featured: true,
    specs: [
      { label: "Acoustic Rating", value: "Rw 44 dB Sound Isolation Glass Partitions" },
      { label: "ACP Skin", value: "4mm PVDF Fire-Retardant Class A2 Silver Metallic" },
      { label: "Doors", value: "Concealed Overhead Hydraulic Closer Glass Systems" }
    ]
  },
  {
    id: "proj-04",
    title: "Skyline Atrium Villa",
    slug: "skyline-atrium-villa",
    category: "Façade",
    location: "Lonavala Hills",
    year: "2025",
    servicesUsed: ["Glass Roofing", "Sliding & Folding Systems", "Customized Glass & Aluminium Work"],
    area: "6,800 sq.ft",
    description: "Contemporary hill villa featuring a 600 sq.ft geometric structural glass pyramid skylight atrium, motorized bi-fold patio doors, and custom thermal-break façade mullions.",
    heroImage: "/images/glass-roofing.jpg",
    images: [
      "/images/glass-roofing.jpg",
      "/images/sliding-folding-doors.jpg",
      "/images/hero-facade.jpg"
    ],
    architect: "Studio Earthscape",
    featured: true,
    specs: [
      { label: "Roof Glass", value: "19.52mm Solar-Control Low-E Laminated Safety Glass" },
      { label: "Structural Truss", value: "Heavy 6061-T6 Powder Coated Aluminium Space Frame" },
      { label: "Waterproofing", value: "Dow Corning 995 High Performance Structural Silicone" }
    ]
  },
  {
    id: "proj-05",
    title: "The Glass Haven Estate",
    slug: "glass-haven-estate",
    category: "Aluminium",
    location: "Pune Golf Links",
    year: "2024",
    servicesUsed: ["Aluminium Windows & Doors", "Sliding & Folding Systems", "Silk Liquid Wallpaper"],
    area: "7,200 sq.ft",
    description: "An expansive architectural manor highlighting large-span heavy-duty lift & slide aluminium patio doors with Italian walnut wood-grain finish and seamless seamless silk plaster feature walls.",
    heroImage: "/images/sliding-folding-doors.jpg",
    images: [
      "/images/sliding-folding-doors.jpg",
      "/images/spc-flooring.jpg",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80"
    ],
    architect: "Ar. Rajesh Somani & Associates",
    featured: false,
    specs: [
      { label: "Door Profile", value: "Lift-and-Slide 120mm Triple Track with Sublimated Walnut" },
      { label: "Glass Type", value: "24mm Double Glazed Toughened Argon Gas" },
      { label: "Wall Coating", value: "Silk Plaster Natural Cellulose Opal Champagne" }
    ]
  },
  {
    id: "proj-06",
    title: "Aura Haute Dressing Suite",
    slug: "aura-haute-dressing-suite",
    category: "Interior",
    location: "Juhu, Mumbai",
    year: "2025",
    servicesUsed: ["Designer Wardrobes", "Designer Mirrors", "SPC Wooden Flooring"],
    area: "1,800 sq.ft Master Suite",
    description: "Ultra-luxury walk-in closet featuring floor-to-ceiling smoked bronze glass aluminium shutters, integrated sensor LED light channels, custom illuminated anti-fog mirrors, and deep Walnut Brown SPC flooring.",
    heroImage: "/images/designer-wardrobe-mirror.jpg",
    images: [
      "/images/designer-wardrobe-mirror.jpg",
      "/images/spc-flooring.jpg"
    ],
    architect: "Studio Maison Interiors",
    featured: true,
    specs: [
      { label: "Wardrobe Glass", value: "5mm Fluted Euro Bronze Toughened Glass" },
      { label: "Mirror", value: "Saint-Gobain 6mm Ultra Clear with 3-Tone Touch Dimmer" },
      { label: "Flooring", value: "6.5mm Walnut Brown SPC with IXPE Underlay" }
    ]
  },
  {
    id: "proj-07",
    title: "Elysium Commercial Plaza",
    slug: "elysium-commercial-plaza",
    category: "Façade",
    location: "Thane West",
    year: "2024",
    servicesUsed: ["ACP / Aluminium Composite Panels", "Aluminium Windows & Doors", "Glass Partitions"],
    area: "35,000 sq.ft",
    description: "Complete exterior façade modernization using Class A2 fire-retardant anthracite grey and champagne gold ACP cladding, complemented by monolithic spider-glazed commercial entrance lobbies.",
    heroImage: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80",
      "/images/glass-partitions.jpg"
    ],
    architect: "Urban Form Consultants",
    featured: false,
    specs: [
      { label: "Cladding", value: "4mm PVDF 70% Kynar 500 Anthracite Grey" },
      { label: "Structural Glazing", value: "Point-Fixed 12mm Toughened Spider Glazing" }
    ]
  },
  {
    id: "proj-08",
    title: "Sea Mist Coastal Residence",
    slug: "sea-mist-coastal-residence",
    category: "Residential",
    location: "Khandala, Maharashtra",
    year: "2025",
    servicesUsed: ["uPVC Windows & Doors", "Glass Railings", "SPC Wooden Flooring"],
    area: "4,600 sq.ft",
    description: "Weatherproof high-altitude villa featuring German multi-chambered uPVC casement windows, hurricane-tested frameless glass balustrades, and Country White waterproof SPC flooring throughout.",
    heroImage: "/images/spc-flooring.jpg",
    images: [
      "/images/spc-flooring.jpg",
      "/images/glass-railing.jpg"
    ],
    architect: "Studio Terra Architecture",
    featured: false,
    specs: [
      { label: "Windows", value: "German Multi-Chamber uPVC with Double EPDM Gaskets" },
      { label: "Balustrades", value: "13.52mm Toughened PVB Glass with SS 316 Handrail" },
      { label: "Flooring", value: "Country White 5.0mm SPC Planks" }
    ]
  }
];
