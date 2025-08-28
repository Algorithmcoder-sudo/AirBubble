// Mock data for Mahavir Traders - Air Bubble Rolls Premium Website

export const companyInfo = {
  name: "Mahavir Traders",
  tagline: "Premium Packaging Redefined",
  description: "Where luxury meets functionality. Experience the finest packaging solutions crafted with precision and designed for excellence.",
  establishedYear: "2010"
};

export const heroData = {
  title: "Premium Packaging",
  subtitle: "Redefined",
  description: "Where luxury meets functionality. Experience the finest packaging solutions crafted with precision and designed for excellence.",
  ctaButtons: [
    { text: "Explore Collection", type: "primary" },
    { text: "Watch Story", type: "secondary" }
  ]
};

export const productCategories = [
  {
    id: 1,
    name: "Air Bubble Rolls",
    type: "air-bubble",
    description: "Premium protection with crystal clarity and superior cushioning for delicate items.",
    productCount: 8,
    backgroundImage: "https://images.unsplash.com/photo-1589322448752-5c05f2e9ca21?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxidWJibGUlMjB3cmFwfGVufDB8fHx8MTc1NjQwNTA4NXww&ixlib=rb-4.1.0&q=85",
    videoUrl: "https://player.vimeo.com/video/384244433?h=c8b4b8e1e8",
    thumbnailUrl: "https://images.unsplash.com/photo-1629076087430-5cb6dd40b447?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxidWJibGUlMjB3cmFwfGVufDB8fHx8MTc1NjQwNTA4NXww&ixlib=rb-4.1.0&q=85",
    features: ["Anti-static protection", "Multiple bubble sizes", "Crystal clear visibility", "Superior cushioning"],
    specifications: {
      material: "Premium LDPE",
      bubbleSize: "10mm - 25mm",
      thickness: "150 microns",
      width: "1000mm - 1500mm"
    }
  },
  {
    id: 2,
    name: "Stretch Films",
    type: "stretch",
    description: "Industrial-grade stretch films offering exceptional cling and tensile strength.",
    productCount: 6,
    backgroundImage: "https://images.unsplash.com/photo-1704118549314-087de0c1c908?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBwYWNrYWdpbmd8ZW58MHx8fHwxNzU2NDA1MDc2fDA&ixlib=rb-4.1.0&q=85",
    videoUrl: "https://player.vimeo.com/video/235215203?h=d4ca8e7d7c",
    thumbnailUrl: "https://images.unsplash.com/photo-1659167221626-d327b9760e99?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHxidWJibGUlMjB3cmFwfGVufDB8fHx8MTc1NjQwNTA4NXww&ixlib=rb-4.1.0&q=85",
    features: ["High tensile strength", "Superior cling", "Machine grade quality", "Tear resistant"],
    specifications: {
      material: "Premium LLDPE",
      thickness: "15-25 microns",
      stretch: "Up to 300%",
      width: "450mm - 500mm"
    }
  },
  {
    id: 3,
    name: "Corrugated Solutions",
    type: "corrugated",
    description: "Premium corrugated packaging solutions for maximum protection and durability.",
    productCount: 10,
    backgroundImage: "https://images.unsplash.com/photo-1704118548809-c2b50386cd7f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBwYWNrYWdpbmd8ZW58MHx8fHwxNzU2NDA1MDc2fDA&ixlib=rb-4.1.0&q=85",
    videoUrl: "https://player.vimeo.com/video/151801280?h=e6f8a4b2c1",
    thumbnailUrl: "https://images.unsplash.com/photo-1709090844277-f737b3d6ffcf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwYWNrYWdpbmd8ZW58MHx8fHwxNzU2NDA1MDc2fDA&ixlib=rb-4.1.0&q=85",
    features: ["Single & double wall", "Custom sizes", "Eco-friendly", "High compression strength"],
    specifications: {
      material: "Virgin kraft paper",
      wallType: "Single/Double",
      ectStrength: "32-44 ECT",
      sizes: "Custom dimensions"
    }
  }
];

export const interactiveElements = {
  bubbleWrap: {
    bubbleCount: 40,
    rows: 5,
    cols: 8,
    revealContent: [
      "Premium Protection", "Crystal Clear", "Anti-Static", "Lightweight",
      "Recyclable", "Moisture Resistant", "Flexible", "Cost Effective",
      "Multi-Layer", "Tear Resistant", "UV Stable", "Food Grade",
      "Cushioning", "Shock Absorbing", "Temperature Stable", "Chemical Resistant",
      "Puncture Resistant", "Stretch Resistant", "Long Lasting", "Versatile",
      "Easy to Use", "Space Efficient", "Eco-Friendly", "Reliable",
      "High Quality", "Durable", "Safe", "Tested",
      "Certified", "Premium Grade", "Professional", "Industrial",
      "Commercial", "Retail Ready", "Export Quality", "Made in India",
      "ISO Certified", "Quality Assured", "Trusted", "Excellence"
    ]
  },
  stretchFilm: {
    maxStretch: 300,
    transparency: 95,
    clingStrength: "High",
    revealSpecs: {
      thickness: "15-25 microns",
      material: "Premium LLDPE",
      stretch: "Up to 300%",
      cling: "Superior adhesion"
    }
  },
  corrugatedBox: {
    openingStages: ["lid_lift", "contents_reveal", "specs_display"],
    contents: [
      { name: "Air Bubble Rolls", color: "blue" },
      { name: "Stretch Films", color: "green" },
      { name: "Tapes & Adhesives", color: "red" }
    ],
    specifications: [
      { name: "Single Wall", description: "3mm thickness, lightweight yet strong" },
      { name: "Double Wall", description: "6mm thickness, maximum protection" },
      { name: "Triple Wall", description: "15mm thickness, heavy-duty applications" }
    ]
  }
};

export const luxuryFeatures = {
  animations: {
    fadeInUp: { duration: 0.8, ease: "power3.out" },
    scaleUp: { duration: 0.6, ease: "back.out(1.7)" },
    slideLeft: { duration: 1.0, ease: "power2.inOut" }
  },
  sounds: {
    bubblePop: "/sounds/luxury-bubble-pop.mp3",
    tapePeel: "/sounds/tape-peel-premium.mp3",
    boxOpen: "/sounds/cardboard-luxury.mp3",
    stretchFilm: "/sounds/stretch-premium.mp3",
    uiClick: "/sounds/ui-click-elegant.mp3"
  },
  colors: {
    deepBlack: "#0a0a0a",
    charcoal: "#1a1a1a",
    darkGray: "#2d2d2d",
    champagneGold: "#d4af37",
    warmGold: "#f4d03f",
    platinum: "#e8e8e8"
  }
};

export const navigationData = {
  logo: "Mahavir Traders",
  menuItems: [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products", hasSubmenu: true },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ],
  productSubmenu: [
    { name: "Air Bubble Rolls", path: "/air-bubble-rolls" },
    { name: "Stretch Films", path: "/stretch-rolls" },
    { name: "Corrugated Solutions", path: "/corrugated-boxes" },
    { name: "Cello Tapes", path: "/cello-tape" },
    { name: "Paper Bags", path: "/paper-bags" }
  ]
};

export const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Express Logistics Pvt Ltd",
    rating: 5,
    review: "Exceptional quality packaging materials. The air bubble rolls provide superior protection for our delicate electronics shipments."
  },
  {
    name: "Priya Sharma",
    company: "E-commerce Excellence",
    rating: 5,
    review: "Mahavir Traders has transformed our packaging standards. Their stretch films are incredibly reliable and cost-effective."
  },
  {
    name: "Amit Patel",
    company: "Industrial Solutions Inc",
    rating: 5,
    review: "Professional service and premium quality products. The corrugated boxes exceed our expectations every time."
  }
];

export const contactInfo = {
  phone: "+91 98765 43210",
  email: "info@mahavirtraders.com",
  address: "Industrial Estate, Packaging Hub, Mumbai - 400001",
  businessHours: "Mon-Sat: 9:00 AM - 6:00 PM"
};