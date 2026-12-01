export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  client: string;
  category: string;
  year: string;
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  image: string;
  imageAlt: string;
  aspect: "tall" | "wide" | "square";
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  artifacts: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const CLIENT_LOGOS = [
  "AETHER AUDIO",
  "SOLARIS LABS",
  "NORD CERAMICS",
  "KINETA AI",
  "VERDANT CAPITAL",
  "MONOLITH PRESS",
  "OBSIDIAN CLOUD",
  "FORMA ARCHITECTS",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "brand-architecture",
    number: "01",
    title: "Brand Architecture & Identity",
    subtitle: "Systems built for cultural permanence",
    description:
      "We distill complex company narratives into unmistakable visual languages, typographic systems, and tactile brand worlds that command category authority.",
    capabilities: [
      "Visual Identity Systems",
      "Art Direction & Photography",
      "Custom Typography",
      "Brand Guidelines & Governance",
    ],
    image: "/images/service-brand.jpg",
    imageAlt: "Embossed luxury brand stationery and copper foil details on travertine stone",
  },
  {
    id: "digital-products",
    number: "02",
    title: "Digital Products & Flagship Web",
    subtitle: "Interactive experiences with editorial rigor",
    description:
      "From high-converting flagship websites to complex SaaS interfaces, we engineer responsive digital products where motion, speed, and clarity converge.",
    capabilities: [
      "Flagship Marketing Sites",
      "Design Systems & Tokens",
      "WebGL & GSAP Motion",
      "Next.js & Headless Architecture",
    ],
    image: "/images/service-digital.jpg",
    imageAlt: "Frameless matte glass display showing a dark-mode editorial grid interface",
  },
  {
    id: "creative-direction",
    number: "03",
    title: "Campaigns & Motion Systems",
    subtitle: "Kinetic storytelling across every touchpoint",
    description:
      "We partner with ambitious marketing teams as an embedded creative studio—delivering launch films, 3D product renders, and modular campaign kits at speed.",
    capabilities: [
      "Product Launch Campaigns",
      "3D & Motion Design",
      "Editorial Content Systems",
      "Conversion-Focused Creative",
    ],
    image: "/images/hero-sculpture.jpg",
    imageAlt: "Architectural obsidian stone and brushed titanium sculptural monoliths",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aether-spatial-audio",
    name: "Aether Spatial",
    client: "Aether Acoustics",
    category: "Brand & Flagship Web",
    year: "2026",
    shortDescription:
      "Reimagining the digital flagship and industrial design language for a spatial audio pioneer.",
    fullDescription:
      "Aether Acoustics approached Valence to craft a category-defining brand identity and interactive flagship launch experience for their Reference One spatial speaker.",
    challenge:
      "Translate acoustic precision and anodized aluminum craftsmanship into a web experience that feels physical, immediate, and effortlessly navigable.",
    outcome:
      "We engineered an editorial scroll narrative paired with interactive soundstage visualizations, driving a 3.4x increase in pre-order reservations within 14 days.",
    metrics: [
      { label: "Pre-order Conversion", value: "+240%" },
      { label: "Avg. Session Duration", value: "4m 18s" },
      { label: "Lighthouse Performance", value: "99/100" },
    ],
    deliverables: [
      "Brand Positioning",
      "Art Direction",
      "Interactive Flagship",
      "Design System",
    ],
    image: "/images/hero-sculpture.jpg",
    imageAlt: "Matte-black anodized aluminum spatial audio speaker on a concrete plinth",
    aspect: "tall",
  },
  {
    slug: "solaris-architectural-labs",
    name: "Solaris Pavilion",
    client: "Solaris Energy",
    category: "Digital Experience & 3D",
    year: "2026",
    shortDescription:
      "An architectural digital monograph showcasing zero-carbon modular living spaces.",
    fullDescription:
      "Solaris builds net-positive architectural pavilions. They needed a digital presence that felt less like a utility startup and more like a museum monograph.",
    challenge:
      "Communicate complex solar-glass engineering to luxury residential architects without overwhelming the visual serenity of the structures.",
    outcome:
      "A sunlit, typographically driven web experience with real-time daylighting simulations and bespoke editorial photography.",
    metrics: [
      { label: "Architect Inquiries", value: "+185%" },
      { label: "Press Features", value: "24" },
      { label: "Bounce Rate", value: "19%" },
    ],
    deliverables: [
      "Digital Strategy",
      "Editorial Web Design",
      "Motion Direction",
      "Next.js Build",
    ],
    image: "/images/service-digital.jpg",
    imageAlt: "Sunlit minimalist brutalist architectural pavilion with travertine concrete",
    aspect: "wide",
  },
  {
    slug: "nord-ceramic-atelier",
    name: "Nord Atelier",
    client: "Nord Objects",
    category: "E-Commerce & Identity",
    year: "2025",
    shortDescription:
      "Tactile commerce and editorial storytelling for a Copenhagen-based ceramic studio.",
    fullDescription:
      "Nord Objects produces limited-run architectural ceramics. We crafted a quiet, museum-grade digital flagship that honors raw materiality.",
    challenge:
      "Balance high-volume seasonal drops with an unhurried, gallery-like browsing experience on both desktop and mobile.",
    outcome:
      "A custom headless storefront with fluid page transitions, macro texture galleries, and sub-second checkout.",
    metrics: [
      { label: "Drop Sell-Out Time", value: "18 mins" },
      { label: "Mobile Revenue Share", value: "68%" },
      { label: "Repeat Collectors", value: "44%" },
    ],
    deliverables: [
      "Visual Identity",
      "Headless Commerce",
      "Packaging System",
      "Art Direction",
    ],
    image: "/images/service-brand.jpg",
    imageAlt: "Sculptural matte ceramic vessels and raw linen on a dark walnut table",
    aspect: "square",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Immersion & Strategy",
    duration: "Weeks 1–2",
    description:
      "We audit your category, interview leadership, and define the sharp strategic positioning that separates you from every competitor.",
    artifacts: ["Category Audit", "Brand Positioning", "Creative Brief"],
  },
  {
    step: "02",
    title: "Art Direction & Systems",
    duration: "Weeks 3–5",
    description:
      "We establish the visual grammar—typography, color, motion principles, and bespoke imagery—before a single production screen is locked.",
    artifacts: ["Visual Language", "Motion Prototypes", "Design Tokens"],
  },
  {
    step: "03",
    title: "Precision Engineering",
    duration: "Weeks 6–9",
    description:
      "Our designers and creative technologists build side-by-side in Next.js, GSAP, and WebGL, obsessing over 60fps fluidity and accessibility.",
    artifacts: ["Production Codebase", "CMS Integration", "Performance QA"],
  },
  {
    step: "04",
    title: "Launch & Evolution",
    duration: "Ongoing",
    description:
      "We ship cleanly, monitor real-world telemetry, and stay embedded as your dedicated creative partner for future campaigns.",
    artifacts: ["Launch Support", "Design Governance", "Campaign Sprints"],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Valence didn't just redesign our website—they fundamentally elevated how the market perceives our entire hardware line. Our pre-orders tripled overnight.",
    author: "Elena Rostova",
    role: "VP of Brand & Marketing",
    company: "Aether Acoustics",
  },
  {
    quote:
      "Rarely do you find a studio where editorial taste and front-end engineering operate at the exact same altitude. Every interaction feels intentional.",
    author: "Marcus Vance",
    role: "Co-Founder & CEO",
    company: "Solaris Energy",
  },
  {
    quote:
      "They stripped away years of clutter and gave us a digital flagship that feels like walking into our Copenhagen gallery.",
    author: "Freja Lindqvist",
    role: "Creative Director",
    company: "Nord Objects",
  },
];
