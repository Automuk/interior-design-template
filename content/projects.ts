/**
 * Central Project Portfolio Content Layer
 * ---------------------------------------
 * SAMPLE PLACEHOLDER CONTENT:
 * All projects below are clearly identified sample entries illustrating the
 * editorial structure, asymmetric proportions, and reusable project template.
 * Replace with real, verified studio projects, photography, and supplied facts.
 */

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  aspect: "landscape" | "portrait" | "wide" | "square";
  layout?: "full" | "left-wide" | "right-wide" | "pair";
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  /** Marks clearly that this entry is sample/placeholder data */
  isSample: boolean;
  title: string;
  location: string;
  year: string;
  category: string;
  featured: boolean;
  /** Controls asymmetric rhythm in Featured Projects & listing grid */
  gridRatio: "wide" | "portrait" | "landscape";
  heroImage: {
    src: string;
    alt: string;
  };
  thumbnail: {
    src: string;
    alt: string;
  };
  intro: string;
  concept: string[];
  /** Optional facts — only rendered when supplied */
  facts?: ProjectFact[];
  materials: string[];
  gallery: ProjectImage[];
}

export const projects: Project[] = [
  {
    slug: "the-residence-in-stone",
    isSample: true,
    title: "The Residence in Stone",
    location: "Sample Location — Mediterranean Coast",
    year: "2025",
    category: "Private Residence",
    featured: true,
    gridRatio: "wide",
    heroImage: {
      src: "/images/project-stone-hero.jpg",
      alt: "Minimalist living and dining pavilion framed by monolithic travertine columns and oak ceiling beams overlooking an olive courtyard",
    },
    thumbnail: {
      src: "/images/project-stone-hero.jpg",
      alt: "Monolithic travertine columns and oak beams inside The Residence in Stone",
    },
    intro:
      "Conceived as a sequence of quiet mineral rooms opening onto a sheltered courtyard, this residence balances monolithic travertine mass with filtered coastal daylight.",
    concept: [
      "The architectural intervention removes visual noise between indoor living quarters and the surrounding garden. Full-height bronze glazing slides neatly into limewashed stone piers, allowing warm air and olive-tree shadows to move across honed travertine floors.",
      "Within the kitchen and bathing sanctuaries, solid stone blocks are carved rather than clad—revealing continuous natural veining and calm, tactile edges softened by smoked European oak millwork.",
    ],
    facts: [
      { label: "Property Type", value: "Sample — Courtyard Villa" },
      { label: "Scope", value: "Interior Architecture & Custom Joinery" },
      { label: "Status", value: "Sample Placeholder Entry" },
    ],
    materials: [
      "Honed Roman Travertine",
      "Smoked European Oak",
      "Hand-Trowelled Lime Plaster",
      "Unlacquered Brushed Brass",
      "Raw Belgian Linen",
    ],
    gallery: [
      {
        src: "/images/project-stone-2.jpg",
        alt: "Monolithic honed travertine kitchen island paired with vertical-grain smoked oak cabinetry under soft clerestory light",
        caption: "Kitchen sanctuary — carved travertine island and vertical smoked oak.",
        aspect: "portrait",
        layout: "left-wide",
      },
      {
        src: "/images/project-stone-3.jpg",
        alt: "Serene limestone bathroom featuring a carved monolithic stone basin, brushed bronze wall taps, and pale oak stool",
        caption: "Primary bath — honed limestone volume and unlacquered bronze.",
        aspect: "landscape",
        layout: "right-wide",
      },
      {
        src: "/images/hero-residence.jpg",
        alt: "Main living pavilion bathed in late afternoon sunlight across stone flooring and linen seating",
        caption: "Living pavilion — late afternoon light across limewash and travertine.",
        aspect: "wide",
        layout: "full",
      },
    ],
  },
  {
    slug: "the-art-of-stillness",
    isSample: true,
    title: "The Art of Stillness",
    location: "Sample Location — Urban Sanctuary",
    year: "2025",
    category: "Penthouse Interior",
    featured: true,
    gridRatio: "portrait",
    heroImage: {
      src: "/images/project-stillness-hero.jpg",
      alt: "Quiet minimalist lounge anchored by a monolithic limestone hearth, tactile bouclé armchair, and sheer linen drapery",
    },
    thumbnail: {
      src: "/images/project-stillness-hero.jpg",
      alt: "Minimalist limestone fireplace and linen lounge in The Art of Stillness",
    },
    intro:
      "Set high above a dense city street, this apartment is composed as an acoustic and visual refuge built from pale limestone, mineral plaster, and soft woven textiles.",
    concept: [
      "To quiet the urban exterior, all perimeter walls were finished in breathable clay plaster and veiled behind floor-to-ceiling sheer Belgian linen that turns harsh afternoon glare into an even, painterly glow.",
      "A single carved limestone hearth anchors the living room, while the sleeping suite transitions into pale quarter-sawn oak panelling and low upholstered forms that invite immediate rest.",
    ],
    facts: [
      { label: "Property Type", value: "Sample — Penthouse Residence" },
      { label: "Scope", value: "Full-Service Design & Bespoke Furnishings" },
      { label: "Status", value: "Sample Placeholder Entry" },
    ],
    materials: [
      "Honed French Limestone",
      "Quarter-Sawn Pale Oak",
      "Mineral Clay Plaster",
      "Heavyweight Belgian Linen",
      "Wool Bouclé",
    ],
    gallery: [
      {
        src: "/images/project-stillness-2.jpg",
        alt: "Calm primary bedroom suite with pale oak wall panelling, low ecru linen platform bed, and alabaster bedside lighting",
        caption: "Primary suite — pale oak wall panelling and filtered daylight.",
        aspect: "landscape",
        layout: "full",
      },
      {
        src: "/images/philosophy-detail.jpg",
        alt: "Quiet architectural vignette with raw white oak bench and ceramic vessel on a limestone plinth",
        caption: "Threshold study — raw oak and limestone stillness.",
        aspect: "portrait",
        layout: "left-wide",
      },
    ],
  },
  {
    slug: "a-study-in-warmth",
    isSample: true,
    title: "A Study in Warmth",
    location: "Sample Location — Heritage Townhouse",
    year: "2024",
    category: "Townhouse Renovation",
    featured: true,
    gridRatio: "landscape",
    heroImage: {
      src: "/images/project-warmth-hero.jpg",
      alt: "Intimate residential dining room with fluted walnut wall panelling, clay plaster, and solid timber dining table in golden sunlight",
    },
    thumbnail: {
      src: "/images/project-warmth-hero.jpg",
      alt: "Walnut dining room and timber craftsmanship in A Study in Warmth",
    },
    intro:
      "A sensitive reimagining of a historic residence, layering rich American walnut panelling, earthen plaster, and quiet timber furniture to honour intimate evening light.",
    concept: [
      "Rather than brightening every corner into uniform white, this project embraces deeper tonal warmth. Richly grained walnut joinery absorbs glare and establishes a grounded rhythm from the dining salon into an adjoining reading alcove.",
      "Every brass sconce, saddle-leather chair, and stone shelf was selected or crafted to soften gracefully with daily use.",
    ],
    facts: [
      { label: "Property Type", value: "Sample — Heritage Townhouse" },
      { label: "Scope", value: "Spatial Replanning & Interior Architecture" },
      { label: "Status", value: "Sample Placeholder Entry" },
    ],
    materials: [
      "Oiled American Walnut",
      "Earthen Clay Plaster",
      "Saddle-Stitched Leather",
      "Aged Unlacquered Brass",
      "Honed Limestone",
    ],
    gallery: [
      {
        src: "/images/project-warmth-2.jpg",
        alt: "Residential reading alcove with bespoke fluted walnut shelving, limestone ledge, and oak-and-leather lounge chair",
        caption: "Library alcove — fluted walnut shelving and saddle leather.",
        aspect: "portrait",
        layout: "right-wide",
      },
      {
        src: "/images/studio-atelier.jpg",
        alt: "Architectural material composition of walnut, travertine, linen, and brass hardware",
        caption: "Material palette — timber, stone, and patinated metal.",
        aspect: "landscape",
        layout: "left-wide",
      },
    ],
  },
  {
    slug: "the-limestone-courtyard",
    isSample: true,
    title: "The Limestone Courtyard",
    location: "Sample Location — Country Estate",
    year: "2024",
    category: "Architectural Interiors",
    featured: true,
    gridRatio: "portrait",
    heroImage: {
      src: "/images/project-courtyard-hero.jpg",
      alt: "Sun-drenched gallery corridor with travertine colonnade, warm plaster arches, and raw European oak console table",
    },
    thumbnail: {
      src: "/images/project-courtyard-hero.jpg",
      alt: "Travertine colonnade and plaster arches in The Limestone Courtyard",
    },
    intro:
      "Defined by rhythmic plaster arches and a sun-washed colonnade, this residence choreographs slow transitions between sheltered gallery halls and open courtyard sky.",
    concept: [
      "Circulation corridors are treated not as residual passages, but as contemplative architectural rooms. Dappled daylight marks the passage of hours across pale stone paving and unadorned lime-plaster vaults.",
      "Minimalist European oak consoles and discreet bronze hardware punctuate the threshold without interrupting the quiet geometry of the arches.",
    ],
    facts: [
      { label: "Property Type", value: "Sample — Courtyard Residence" },
      { label: "Scope", value: "Interior Architecture & Styling" },
      { label: "Status", value: "Sample Placeholder Entry" },
    ],
    materials: [
      "Bush-Hammered Limestone",
      "Limewashed Plaster Vaults",
      "Raw European Oak",
      "Dark Patinated Bronze",
    ],
    gallery: [
      {
        src: "/images/statement-banner.jpg",
        alt: "Deep limewashed plaster doorway framing a sunlit minimalist stone courtyard",
        caption: "Courtyard threshold — framing exterior light and reflection.",
        aspect: "wide",
        layout: "full",
      },
      {
        src: "/images/project-stone-3.jpg",
        alt: "Minimalist limestone bath suite bathed in quiet natural daylight",
        caption: "Guest bath — quiet stone continuity.",
        aspect: "landscape",
        layout: "left-wide",
      },
    ],
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous =
    projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
