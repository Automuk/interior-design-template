/**
 * Central Studio Configuration
 * ----------------------------
 * Placeholder identity: ATELIER / FORM
 * Replace studio details, real contact methods, social links, and SEO domain
 * here before launch. Leave optional contact fields as `null` / empty until
 * verified studio details are available—the UI automatically omits unconfigured links.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  description: string;
}

export interface SiteConfig {
  studioName: string;
  copyrightYear: string;
  shortDescription: string;
  tagline: string;
  /** Set real domain (e.g. "https://atelierform.example") when deploying */
  siteUrl: string | null;
  /** Real contact details only — leave null until supplied */
  contact: {
    email: string | null;
    phone: string | null;
    whatsappUrl: string | null;
    /** Optional studio city/region when supplied (no invented street addresses) */
    regionLabel: string | null;
  };
  socialLinks: SocialLink[];
  navigation: NavItem[];
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    ogImage: string;
  };
  /**
   * Form submission endpoint (e.g. Formspree, Resend API route, CRM webhook).
   * Keep `null` when no backend is connected so the form communicates an
   * honest integration state instead of faking a submission.
   */
  enquiryEndpoint: string | null;
}

export const siteConfig: SiteConfig = {
  studioName: "ATELIER / FORM",
  copyrightYear: "2026",
  shortDescription:
    "An architectural interior design studio composing quiet, tactile residences shaped around material honesty, natural light, and the art of living.",
  tagline: "Thoughtfully composed residences, shaped around the art of living.",
  siteUrl: null,
  contact: {
    email: null,
    phone: null,
    whatsappUrl: null,
    regionLabel: null,
  },
  socialLinks: [],
  navigation: [
    { label: "Projects", href: "/projects" },
    { label: "Studio", href: "/studio" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  seo: {
    defaultTitle: "ATELIER / FORM — Residential Interior Architecture",
    titleTemplate: "%s — ATELIER / FORM",
    defaultDescription:
      "Quiet luxury meets architectural editorial. Residential interior architecture, spatial planning, and bespoke materiality.",
    ogImage: "/images/hero-residence.jpg",
  },
  enquiryEndpoint: null,
};

export const homeContent = {
  hero: {
    headline: "Spaces that feel like home.",
    supportingLine:
      "Thoughtfully composed residences, shaped around the art of living.",
    scrollCue: "Scroll to explore",
    image: {
      src: "/images/hero-residence.jpg",
      alt: "Sunlit living pavilion with honed travertine flooring, limewashed plaster walls, and low-profile Belgian linen seating",
    },
  },
  philosophy: {
    headline: "We believe a space should tell a story without saying a word.",
    paragraphs: [
      "Every residence begins by listening—to the proportions of the architecture, the shifting angle of daylight, and the quiet rituals of the people who inhabit it.",
      "Rather than layering rooms with ornament, we strip back until only essential volume, honest natural materials, and calibrated stillness remain.",
    ],
    ctaLabel: "Discover our approach",
    ctaHref: "/studio",
    image: {
      src: "/images/philosophy-detail.jpg",
      alt: "Carved raw white oak bench beside a lime-plaster wall and ceramic vessel on a limestone plinth in raking morning light",
    },
  },
  featuredProjects: {
    heading: "Spaces, thoughtfully imagined.",
    intro:
      "A curated selection of residential commissions illustrating how stone, timber, and quiet proportion shape daily life.",
    ctaLabel: "View all projects",
    ctaHref: "/projects",
  },
  services: {
    heading: "From first sketch to final detail.",
    intro:
      "We partner with private homeowners, architects, and collectors across the full arc of a residence.",
    ctaLabel: "Explore services",
    ctaHref: "/services",
  },
  process: {
    heading: "Considered at every step.",
  },
  statement: {
    quote: "Luxury isn't what you add. It's what you choose to leave out.",
    image: {
      src: "/images/statement-banner.jpg",
      alt: "Minimalist limewashed plaster archway framing a calm sunlit stone courtyard",
    },
  },
  contactInvitation: {
    heading: "Let's create something meaningful.",
    body: "We take on a focused number of residential commissions each year to ensure deep attention to spatial craft and material resolution.",
    ctaLabel: "Start a project",
    ctaHref: "/contact",
  },
};

export const servicesList: ServiceItem[] = [
  {
    id: "residential-interior-design",
    number: "01",
    title: "Residential Interior Design",
    summary:
      "Complete spatial direction, material palettes, architectural finishes, and atmosphere for private homes.",
    detail:
      "From primary residences to quiet retreats, we shape interior architecture that honours the building's bones while elevating daily ritual through light, proportion, and natural surfaces.",
    deliverables: [
      "Spatial concept & interior architecture direction",
      "Material, stone, timber & finish specifications",
      "Lighting mood & architectural luminaire schedules",
      "Joinery, kitchen & bath architectural detailing",
    ],
  },
  {
    id: "full-service-design-execution",
    number: "02",
    title: "Full-Service Design & Execution",
    summary:
      "End-to-end stewardship from early schematic studies through site coordination and final handover.",
    detail:
      "We oversee every technical drawing, artisan tender, and on-site review alongside architects and master builders so the executed residence mirrors the precision of the original intent.",
    deliverables: [
      "Comprehensive interior architectural drawing sets",
      "Contractor & specialist craftsperson coordination",
      "Procurement management & quality inspections",
      "On-site artistic direction through installation",
    ],
  },
  {
    id: "bespoke-furniture-styling",
    number: "03",
    title: "Bespoke Furniture & Styling",
    summary:
      "Custom-commissioned pieces, collected objects, textiles, and sculptural compositions tailored to the room.",
    detail:
      "Working closely with cabinetmakers, stone fabricators, and textile weavers, we design custom furniture alongside curated vintage and contemporary works that anchor each space effortlessly.",
    deliverables: [
      "Custom millwork, dining tables & stone pieces",
      "Upholstery, drapery & tactile linen sourcing",
      "Curated art placement & object styling",
      "Final room dressing & atmospheric calibration",
    ],
  },
  {
    id: "renovation-spatial-planning",
    number: "04",
    title: "Renovation & Spatial Planning",
    summary:
      "Reimagining circulation, sightlines, and structural clarity within existing architectural envelopes.",
    detail:
      "We untangle fragmented floor plans to restore natural flow, borrow daylight deeper into the plan, and establish calm sightlines across heritage apartments and contemporary homes alike.",
    deliverables: [
      "As-built assessment & circulation reconfiguration",
      "Sightline, daylight & acoustic optimisation",
      "Structural partition & threshold studies",
      "Heritage sensitivity & contemporary insertion",
    ],
  },
  {
    id: "design-consultation",
    number: "05",
    title: "Design Consultation",
    summary:
      "Focused advisory sessions for pre-acquisition evaluations, material direction, or architectural review.",
    detail:
      "Designed for clients seeking experienced architectural perspective prior to purchasing a property, embarking on a renovation, or refining an existing interior palette.",
    deliverables: [
      "Pre-purchase spatial potential assessments",
      "Architectural floor-plan & flow critique",
      "Material & colour palette curation",
      "Feasibility & scope roadmapping",
    ],
  },
];

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    summary: "Understand the client, lifestyle and brief.",
    description:
      "We begin with deep listening—studying the site's light, architectural bones, cultural context, and the unhurried rhythm of how you live.",
  },
  {
    number: "02",
    title: "Conceptualise",
    summary: "Develop the design direction and spatial narrative.",
    description:
      "Spatial proportions, circulation, and a cohesive material language emerge through tactile sample boards, massing studies, and quiet visual references.",
  },
  {
    number: "03",
    title: "Design",
    summary: "Resolve materials, layouts, lighting and details.",
    description:
      "Every junction—from shadow gaps and stone mitres to concealed lighting and bespoke joinery—is drawn, sampled, and resolved with architectural rigour.",
  },
  {
    number: "04",
    title: "Realise",
    summary: "Coordinate execution and bring the vision to life.",
    description:
      "We shepherd fabrication, site reviews, and final placement of furnishings and objects until the residence settles into quiet permanence.",
  },
];

export const studioContent = {
  headline: "Architecture lived quietly.",
  intro:
    "ATELIER / FORM is an independent residential interior architecture practice dedicated to calm, tactile spaces that age with grace rather than chasing seasonal ornament.",
  atelierImage: {
    src: "/images/studio-atelier.jpg",
    alt: "Architectural studio table arranged with honed travertine, brushed limestone, walnut timber, and Belgian linen samples in soft morning light",
  },
  pillars: [
    {
      title: "Space & Proportion",
      body: "Before selecting a single finish, we study volume, threshold, and negative space. When a room's proportions and sightlines are resolved, furniture and objects sit lightly without clutter.",
    },
    {
      title: "Material Honesty",
      body: "We gravitate toward surfaces that deepen over decades: honed travertine, limewashed plaster, European oak, smoked walnut, raw linen, and unlacquered brass that carries the patina of touch.",
    },
    {
      title: "Daylight & Shadow",
      body: "Light is our primary architectural material. We shape openings, sheer drapery, and matte mineral walls to catch the shifting warmth of morning and afternoon sun.",
    },
    {
      title: "Lived Rhythm",
      body: "A home is never a museum. Every commission is calibrated to the practical routines, quiet gatherings, and personal rituals of the people who inhabit it.",
    },
  ],
  practiceNote:
    "Studio copy, leadership profiles, and regional studio locations shown across this site serve as structured placeholders ready to be populated with verified practice credentials.",
};
