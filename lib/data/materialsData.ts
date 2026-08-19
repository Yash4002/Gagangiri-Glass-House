export interface SPCSwatch {
  id: string;
  name: string;
  category: "Oak & Teak" | "Rustic & Warm" | "Modern & Dark" | "Light & Neutral";
  hex: string;
  gradient: string;
  grainStyle: string;
  description: string;
  tone: "Light" | "Medium" | "Dark" | "Warm" | "Cool";
  bestFor: string;
  roomTint: string;
  roomOverlayColor: string;
}

export const spcSwatches: SPCSwatch[] = [
  {
    id: "nordic-brown",
    name: "Nordic Brown",
    category: "Oak & Teak",
    hex: "#7D5D42",
    gradient: "linear-gradient(135deg, #7D5D42 0%, #684C35 50%, #8A674A 100%)",
    grainStyle: "Fine linear Scandinavian oak grain with subtle matte sheen",
    description: "A balanced, warm Scandinavian oak tone that introduces natural earthy warmth without overpowering minimalist interiors.",
    tone: "Medium",
    bestFor: "Open-concept living rooms and modern Scandinavian villas",
    roomTint: "rgba(125, 93, 66, 0.4)",
    roomOverlayColor: "#7D5D42"
  },
  {
    id: "country-white",
    name: "Country White",
    category: "Light & Neutral",
    hex: "#E8E2D7",
    gradient: "linear-gradient(135deg, #F0EAE0 0%, #E8E2D7 50%, #D8D0C3 100%)",
    grainStyle: "Soft whitewashed brushed pine texture with subtle beige undertones",
    description: "Airy, luminous whitewashed timber finish that reflects daylight and visually expands compact luxury apartments.",
    tone: "Light",
    bestFor: "Sunlit bedrooms, coastal penthouses, and chic modern studios",
    roomTint: "rgba(232, 226, 215, 0.45)",
    roomOverlayColor: "#E8E2D7"
  },
  {
    id: "almond-brown",
    name: "Almond Brown",
    category: "Rustic & Warm",
    hex: "#9E7B5C",
    gradient: "linear-gradient(135deg, #A88667 0%, #9E7B5C 50%, #8A684B 100%)",
    grainStyle: "Velvety honey-almond grain with soft warm gradients",
    description: "Gentle natural honey almond tones creating an inviting, comforting atmosphere for contemporary residential spaces.",
    tone: "Warm",
    bestFor: "Master suites, family lounges, and private library rooms",
    roomTint: "rgba(158, 123, 92, 0.4)",
    roomOverlayColor: "#9E7B5C"
  },
  {
    id: "deep-brown",
    name: "Deep Brown",
    category: "Modern & Dark",
    hex: "#4A3222",
    gradient: "linear-gradient(135deg, #573C2A 0%, #4A3222 50%, #3B2618 100%)",
    grainStyle: "Rich antique smoked walnut grain with deep dimensional contrast",
    description: "A commanding deep espresso timber texture that anchors luxurious furniture and gold/brass metallic accents.",
    tone: "Dark",
    bestFor: "Executive offices, formal dining rooms, and moody luxury bedrooms",
    roomTint: "rgba(74, 50, 34, 0.5)",
    roomOverlayColor: "#4A3222"
  },
  {
    id: "light-oak",
    name: "Light Oak",
    category: "Light & Neutral",
    hex: "#C8A97E",
    gradient: "linear-gradient(135deg, #D4B78D 0%, #C8A97E 50%, #B8976C 100%)",
    grainStyle: "Classic European blonde oak with subtle natural knotting",
    description: "Timeless golden daylight oak that pairs effortlessly with warm off-white walls and architectural glass systems.",
    tone: "Light",
    bestFor: "Minimalist homes, Japandi interiors, and art gallery spaces",
    roomTint: "rgba(200, 169, 126, 0.4)",
    roomOverlayColor: "#C8A97E"
  },
  {
    id: "silver-grey",
    name: "Silver Grey",
    category: "Modern & Dark",
    hex: "#9B9FA5",
    gradient: "linear-gradient(135deg, #A8ACB2 0%, #9B9FA5 50%, #878B91 100%)",
    grainStyle: "Architectural weathered grey ash grain with cool slate highlights",
    description: "Contemporary cool-tone timber plank engineered to complement black aluminium framing and monolithic concrete walls.",
    tone: "Cool",
    bestFor: "High-tech offices, urban lofts, and architectural terraces",
    roomTint: "rgba(155, 159, 165, 0.4)",
    roomOverlayColor: "#9B9FA5"
  },
  {
    id: "western-oak",
    name: "Western Oak",
    category: "Oak & Teak",
    hex: "#8A6648",
    gradient: "linear-gradient(135deg, #967152 0%, #8A6648 50%, #7A573B 100%)",
    grainStyle: "Rustic American white oak with natural heartwood character",
    description: "Rich textural oak featuring authentic saw marks and micro-bevel edges for a genuine timber floor experience.",
    tone: "Medium",
    bestFor: "Boutique cafes, clubhouse lounges, and rustic-luxe villas",
    roomTint: "rgba(138, 102, 72, 0.4)",
    roomOverlayColor: "#8A6648"
  },
  {
    id: "walnut-brown",
    name: "Walnut Brown",
    category: "Rustic & Warm",
    hex: "#543C28",
    gradient: "linear-gradient(135deg, #614630 0%, #543C28 50%, #432E1D 100%)",
    grainStyle: "Opulent flowing American walnut cathedral grain",
    description: "Aristocratic dark walnut that adds instant prestige and warmth to high-end architectural developments.",
    tone: "Dark",
    bestFor: "Penthouses, cigar lounges, conference rooms, and master suites",
    roomTint: "rgba(84, 60, 40, 0.48)",
    roomOverlayColor: "#543C28"
  },
  {
    id: "golden-teak",
    name: "Golden Teak",
    category: "Oak & Teak",
    hex: "#B87F3B",
    gradient: "linear-gradient(135deg, #C78E48 0%, #B87F3B 50%, #A46E2E 100%)",
    grainStyle: "Lustrous golden Burma teak grain with natural amber luster",
    description: "The gold standard of Indian and tropical timber heritage, providing rich amber warmth and royal sophistication.",
    tone: "Warm",
    bestFor: "Traditional-meets-modern villas, puja rooms, and grand living halls",
    roomTint: "rgba(184, 127, 59, 0.4)",
    roomOverlayColor: "#B87F3B"
  },
  {
    id: "smoky-brown",
    name: "Smoky Brown",
    category: "Modern & Dark",
    hex: "#635348",
    gradient: "linear-gradient(135deg, #706054 0%, #635348 50%, #524339 100%)",
    grainStyle: "Smoked fumed oak with muted grey-brown undertones",
    description: "Understated and sophisticated, this smoked shade creates a subdued backdrop that elevates designer furniture.",
    tone: "Medium",
    bestFor: "Contemporary luxury bedrooms and boutique retail stores",
    roomTint: "rgba(99, 83, 72, 0.45)",
    roomOverlayColor: "#635348"
  },
  {
    id: "black-cedar",
    name: "Black Cedar",
    category: "Modern & Dark",
    hex: "#292624",
    gradient: "linear-gradient(135deg, #383431 0%, #292624 50%, #1A1816 100%)",
    grainStyle: "Charred Shou Sugi Ban Japanese cedar texture",
    description: "Dramatic blackened timber plank with tactile grain grooves, embodying ultra-modern monolithic luxury.",
    tone: "Dark",
    bestFor: "High-contrast architectural spaces, home cinemas, and modern art galleries",
    roomTint: "rgba(41, 38, 36, 0.55)",
    roomOverlayColor: "#292624"
  },
  {
    id: "red-cherry",
    name: "Red Cherry",
    category: "Rustic & Warm",
    hex: "#7E3A2B",
    gradient: "linear-gradient(135deg, #8E4433 0%, #7E3A2B 50%, #6B2E21 100%)",
    grainStyle: "Lustrous cherry timber with rich reddish-auburn grain",
    description: "Deep auburn cherry wood that infuses energy, traditional warmth, and rich character into spaces.",
    tone: "Warm",
    bestFor: "Heritage-inspired residences, dining halls, and study libraries",
    roomTint: "rgba(126, 58, 43, 0.45)",
    roomOverlayColor: "#7E3A2B"
  },
  {
    id: "white-beech",
    name: "White Beech",
    category: "Light & Neutral",
    hex: "#D6C7B2",
    gradient: "linear-gradient(135deg, #E2D5C2 0%, #D6C7B2 50%, #C7B6A0 100%)",
    grainStyle: "Subtle blonde European beech with fine even pores",
    description: "Delicate, clean, and gentle blonde wood plank that softens harsh shadows and promotes tranquility.",
    tone: "Light",
    bestFor: "Spa retreats, wellness centers, modern nurseries, and open kitchens",
    roomTint: "rgba(214, 199, 178, 0.4)",
    roomOverlayColor: "#D6C7B2"
  },
  {
    id: "rosewood",
    name: "Rosewood",
    category: "Rustic & Warm",
    hex: "#592723",
    gradient: "linear-gradient(135deg, #6A312C 0%, #592723 50%, #461C19 100%)",
    grainStyle: "Exotic variegated dark rosewood grain with black ribbon streaks",
    description: "A rare and exotic dark timber finish known for dramatic grain ripples and unmatched timeless luxury.",
    tone: "Dark",
    bestFor: "Presidential suites, luxury boardrooms, and trophy residences",
    roomTint: "rgba(89, 39, 35, 0.5)",
    roomOverlayColor: "#592723"
  },
  {
    id: "ebony",
    name: "Ebony",
    category: "Modern & Dark",
    hex: "#1C1B1A",
    gradient: "linear-gradient(135deg, #2A2928 0%, #1C1B1A 50%, #100F0E 100%)",
    grainStyle: "Dense African ebony with ultra-fine satin sheen",
    description: "The ultimate dark floor finish — deep obsidian black with subtle wood pores for striking monochromatic architecture.",
    tone: "Dark",
    bestFor: "Monochromatic luxury penthouses, designer showrooms, and fashion boutiques",
    roomTint: "rgba(28, 27, 26, 0.6)",
    roomOverlayColor: "#1C1B1A"
  },
  {
    id: "apple-wood",
    name: "Apple Wood",
    category: "Rustic & Warm",
    hex: "#A8724D",
    gradient: "linear-gradient(135deg, #B77F58 0%, #A8724D 50%, #94613E 100%)",
    grainStyle: "Warm fruitwood timber with soft undulating amber rings",
    description: "A pleasant, welcoming golden-amber grain that fills residential interiors with sunshine and organic vitality.",
    tone: "Warm",
    bestFor: "Family breakfast lounges, sunrooms, and garden-facing master bedrooms",
    roomTint: "rgba(168, 114, 77, 0.4)",
    roomOverlayColor: "#A8724D"
  }
];

export interface BrandCatalogItem {
  id: string;
  brand: "Zustina" | "VOX" | "Alstone";
  title: string;
  category: string;
  code: string;
  hex: string;
  gradient?: string;
  description: string;
  highlight: string;
}

export const brandCatalogs = {
  zustina: [
    {
      id: "zustina-01",
      brand: "Zustina" as const,
      title: "Opal Champagne Silk",
      category: "Art Silk Plaster Series",
      code: "ZUS-SILK-01",
      hex: "#E8DFD3",
      gradient: "linear-gradient(135deg, #F5EDE3 0%, #E8DFD3 50%, #D4C7B8 100%)",
      description: "Luminous silk fibers blended with micro gold mineral mica flakes, creating a warm velvet sheen.",
      highlight: "100% Eco-Friendly • Zero VOC • Acoustic Damping"
    },
    {
      id: "zustina-02",
      brand: "Zustina" as const,
      title: "Smoky Quartz Silk",
      category: "Velvet Texture Series",
      code: "ZUS-SILK-08",
      hex: "#6E6864",
      gradient: "linear-gradient(135deg, #827C77 0%, #6E6864 50%, #57524E 100%)",
      description: "Sophisticated charcoal-tinted natural silk matrix for contemporary mood-lit living spaces and bedrooms.",
      highlight: "Seamless Monolithic Application • Anti-Static"
    },
    {
      id: "zustina-03",
      brand: "Zustina" as const,
      title: "Rose Gold Mineral Lustre",
      category: "Glamour Mineral Series",
      code: "ZUS-SILK-14",
      hex: "#C79C8E",
      gradient: "linear-gradient(135deg, #D9B0A3 0%, #C79C8E 50%, #B08273 100%)",
      description: "Natural cellulose with delicate metallic copper-rose shimmer, capturing gentle ambient illumination.",
      highlight: "Thermal Insulation • Spot-Repairable"
    },
    {
      id: "zustina-04",
      brand: "Zustina" as const,
      title: "Pearl Pure White",
      category: "Pure Fiber Series",
      code: "ZUS-SILK-21",
      hex: "#F7F5F0",
      gradient: "linear-gradient(135deg, #FFFFFF 0%, #F7F5F0 50%, #E8E5DD 100%)",
      description: "Clean radiant silk plaster with subtle crystalline mineral reflections, expanding interior daylight.",
      highlight: "Hypoallergenic • Breathable Wall Surface"
    }
  ],

  vox: [
    {
      id: "vox-01",
      brand: "VOX" as const,
      title: "VOX Linerio Natural Oak",
      category: "3D Acoustic Wall Slats",
      code: "VOX-LIN-NO",
      hex: "#B88A58",
      gradient: "linear-gradient(135deg, #C99C6A 0%, #B88A58 50%, #9E703E 100%)",
      description: "M-Line and L-Line 3D acoustic polystyrene vertical slats with ultra-realistic Scandinavian natural oak texture.",
      highlight: "Flush Hidden Door Integration • 100% Waterproof"
    },
    {
      id: "vox-02",
      brand: "VOX" as const,
      title: "VOX Linerio Mocca & Chocolate",
      category: "3D Acoustic Wall Slats",
      code: "VOX-LIN-MC",
      hex: "#422E1F",
      gradient: "linear-gradient(135deg, #593E2B 0%, #422E1F 50%, #2E1E13 100%)",
      description: "Deep roasted espresso slats designed to conceal bedroom dressing entries and home cinema acoustic walls.",
      highlight: "Concealed 3D Pivot Hinges • Magnetic Silent Latches"
    },
    {
      id: "vox-03",
      brand: "VOX" as const,
      title: "VOX Infratop Ceiling Soffit",
      category: "Ceiling & Soffit Systems",
      code: "VOX-INF-SOF",
      hex: "#8A684B",
      gradient: "linear-gradient(135deg, #9C7757 0%, #8A684B 50%, #735338 100%)",
      description: "Perforated ventilation ceiling panels with click-lock fastening for indoor living ceilings, balconies, and entry porches.",
      highlight: "Concealed Fasteners • Zero Maintenance"
    },
    {
      id: "vox-04",
      brand: "VOX" as const,
      title: "VOX Linerio Anthracite Slate",
      category: "3D Architectural Slats",
      code: "VOX-LIN-ANT",
      hex: "#2C3038",
      gradient: "linear-gradient(135deg, #3D424D 0%, #2C3038 50%, #1D2026 100%)",
      description: "Ultra-matte architectural graphite slats for monolithic TV backdrops and minimalist luxury executive offices.",
      highlight: "Lightweight Polystyrene • 100% Recyclable"
    }
  ],

  alstone: [
    {
      id: "alstone-01",
      brand: "Alstone" as const,
      title: "Alstone Metallic Silver",
      category: "Alstone Classic Series",
      code: "ALS-MET-101",
      hex: "#C5CAD0",
      gradient: "linear-gradient(135deg, #D4D9DF 0%, #C5CAD0 50%, #B0B5BB 100%)",
      description: "70% Kynar 500 PVDF coated architectural silver panels for commercial towers, car showrooms, and exterior facades.",
      highlight: "Alstone Class A2 FR Core • 15-Year Warranty"
    },
    {
      id: "alstone-02",
      brand: "Alstone" as const,
      title: "Alstone Champagne Gold",
      category: "Alstone Premium Metallic",
      code: "ALS-MET-204",
      hex: "#B8A389",
      gradient: "linear-gradient(135deg, #CBB79E 0%, #B8A389 50%, #A28D73 100%)",
      description: "Rich warm gold metallic luster engineered for luxury hotel facades, canopy soffits, and monumental entrance arches.",
      highlight: "PVDF 3-Coat System • Anti-Fading"
    },
    {
      id: "alstone-03",
      brand: "Alstone" as const,
      title: "Alstone Burma Teak Wood",
      category: "Alstone Wood & Timber Series",
      code: "ALS-WOD-305",
      hex: "#7A4D27",
      gradient: "linear-gradient(135deg, #8E5D32 0%, #7A4D27 50%, #633C1B 100%)",
      description: "High-definition natural timber grain sublimated onto fire-retardant aluminium composite panels.",
      highlight: "Termite & Weatherproof • Zero Warping"
    },
    {
      id: "alstone-04",
      brand: "Alstone" as const,
      title: "Alstone Imperial Marble",
      category: "Alstone Stone Series",
      code: "ALS-STN-412",
      hex: "#DCD8D2",
      gradient: "linear-gradient(135deg, #ECE8E2 0%, #DCD8D2 50%, #C8C3BC 100%)",
      description: "Architectural monolithic stone & marble ACP cladding without the excessive structural deadweight of natural slabs.",
      highlight: "Lightweight Cladding • Parametric CNC Folding"
    }
  ]
};

export interface AluminiumFinish {
  name: string;
  code: string;
  hex: string;
  type: "Qualicoat Powder" | "Anodized Architectural" | "Wood Grain Sublimation";
  description: string;
  durability: string;
}

export const aluminiumFinishes: AluminiumFinish[] = [
  {
    name: "Matte Architectural Black",
    code: "RAL 9005",
    hex: "#1A1A1A",
    type: "Qualicoat Powder",
    description: "Ultra-matte architectural black with micro-textured powder coat, resisting fingerprints and UV fading.",
    durability: "Class 2 Superdurable (25+ Years)"
  },
  {
    name: "Anthracite Slate Grey",
    code: "RAL 7016",
    hex: "#383E42",
    type: "Qualicoat Powder",
    description: "Deep metallic slate grey designed to pair seamlessly with modern concrete and stone architecture.",
    durability: "Class 2 Superdurable (25+ Years)"
  },
  {
    name: "Pure Architectural White",
    code: "RAL 9016",
    hex: "#F5F5F7",
    type: "Qualicoat Powder",
    description: "Crisp, radiant white coating with anti-soil technology to prevent dust staining in tropical climates.",
    durability: "Class 1 Qualicoat (15+ Years)"
  },
  {
    name: "Champagne Bronze Anodized",
    code: "ANO 25",
    hex: "#8C7355",
    type: "Anodized Architectural",
    description: "Electrolytically deposited metallic bronze luster that will never peel, flake, or blister.",
    durability: "25 Micron Anodized (Lifetime)"
  },
  {
    name: "Italian Walnut Wood Grain",
    code: "SUBLI-W04",
    hex: "#4A3319",
    type: "Wood Grain Sublimation",
    description: "Vacuum heat-transferred polyurethane wood grain offering the aesthetic of timber with aluminium strength.",
    durability: "Decoral Certified (15+ Years)"
  },
  {
    name: "Natural Burma Teak",
    code: "SUBLI-T01",
    hex: "#6E4723",
    type: "Wood Grain Sublimation",
    description: "Warm golden teak timber pattern sublimated on aerospace aluminium, 100% termite and weather proof.",
    durability: "Decoral Certified (15+ Years)"
  }
];

export interface GlassType {
  name: string;
  category: "Safety & Structural" | "Energy & Acoustic" | "Decorative & Privacy";
  features: string[];
  thicknesses: string;
  description: string;
}

export const glassTypes: GlassType[] = [
  {
    name: "Ultra-Clear Low-Iron Toughened Glass",
    category: "Safety & Structural",
    features: ["Zero green tint", "99% color fidelity", "5x stronger than annealed glass"],
    thicknesses: "8mm, 10mm, 12mm, 15mm, 19mm",
    description: "Premium crystal-clear glass with iron content reduced to less than 0.01%, eliminating green edge tint and delivering pure transparency for railings and facades."
  },
  {
    name: "SGP Structural Laminated Glass",
    category: "Safety & Structural",
    features: ["SentryGlas interlayer", "100x stiffer than standard PVB", "Post-breakage standing rigidity"],
    thicknesses: "13.52mm, 17.52mm, 21.52mm",
    description: "High-security structural glass engineered for cantilever glass railings, pool walls, and walk-on glass floors that remains upright even if both glass panes break."
  },
  {
    name: "Solar Control Double Glazed (DGU)",
    category: "Energy & Acoustic",
    features: ["Argon gas filled cavity", "Low-E coating rejects 78% infrared heat", "Sound damping up to 42 dB"],
    thicknesses: "24mm (6+12A+6), 28mm, 32mm",
    description: "Insulated glass units with Saint-Gobain Sunban solar control coatings that reduce indoor air conditioning power consumption by up to 35%."
  },
  {
    name: "Fluted & Reeded Architectural Glass",
    category: "Decorative & Privacy",
    features: ["Textured vertical ribs", "Diffuses light with dynamic linear shadows", "High-end interior aesthetic"],
    thicknesses: "6mm, 8mm, 10mm, 12mm",
    description: "Iconic linear textured glass beloved by interior architects for luxury shower enclosures, wardrobe shutters, and partition divider screens."
  },
  {
    name: "Smart Privacy Switchable (PDLC) Glass",
    category: "Decorative & Privacy",
    features: ["Instant on/off opacity in 0.02s", "Operated via remote / switch / smart home", "Acoustic PVB core"],
    thicknesses: "11.52mm, 13.52mm Laminated",
    description: "Liquid crystal polymer film laminated between glass layers that shifts from crystal clear to complete frosty white privacy at the flick of a switch."
  },
  {
    name: "Euro Bronze & Charcoal Tinted Glass",
    category: "Decorative & Privacy",
    features: ["Body-tinted solar shading", "Warm mood lighting effect", "Anti-glare reduction"],
    thicknesses: "8mm, 10mm, 12mm",
    description: "Rich architectural body tints providing sophisticated mood aesthetics and passive solar glare reduction for modern villas and wardrobe systems."
  }
];
