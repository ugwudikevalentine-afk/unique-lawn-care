export interface ServiceItem {
  id: string;
  title: string;
  name?: string;
  divisionBadge?: string;
  tagline: string;
  shortDescription?: string;
  description: string;
  priority: number;
  isFeatured: boolean;
  seasons: ("all" | "spring-summer" | "fall-winter")[];
  features: string[];
  ctaLabel: string;
  image?: string;
}

export const servicesConfig: {
  services: ServiceItem[];
  additionalServicesNote: string;
} = {
  services: [
    {
      id: "tree-removal",
      title: "Tree Removal & High-Risk Tree Services",
      name: "Tree Removal & High-Risk Tree Services",
      divisionBadge: "Unique Tree Experts",
      tagline: "Precision cutting, crane work, and tight-space high-risk removals.",
      shortDescription: "Specialized hazardous tree cutting, 24/7 storm damage clearing, and precision felling.",
      description: "Operated by our dedicated division, Unique Tree Experts. We specialize in complex, high-risk tree removals near structures, precision felling, storm damage clearance, and stump grinding with professional rigging equipment.",
      priority: 1,
      isFeatured: true,
      seasons: ["all", "fall-winter", "spring-summer"],
      features: [
        "High-Risk & Hazardous Tree Removal",
        "Large Canopy Precision Rigging",
        "Storm Damage Cleanup & 24/7 Emergency Service",
        "Stump Grinding & Root Clearing",
        "Deadwood Pruning & Canopy Thinning",
      ],
      ctaLabel: "Request Tree Removal Quote",
      image: "/images/services/tree-removal.jpg",
    },
    {
      id: "landscaping-hardscaping",
      title: "Landscaping & Custom Hardscaping",
      name: "Landscaping & Custom Hardscaping",
      tagline: "Premium outdoor transformations, retaining walls, and custom stone installations.",
      shortDescription: "Paver patios, structural retaining walls, bed installation, and complete property transformations.",
      description: "Elevate your property with custom landscape design, paver patios, stone retaining walls, grading, and fresh bed redesigns engineered for durability and curb appeal across Macomb County.",
      priority: 2,
      isFeatured: true,
      seasons: ["all", "spring-summer", "fall-winter"],
      features: [
        "Paver Patios, Walkways & Steps",
        "Structural Retaining Walls & Stone Edging",
        "Landscape Renovation & Bed Installation",
        "Shrub & Tree Planting",
        "Drainage Solutions & Sod Installation",
      ],
      ctaLabel: "Get a Landscaping Estimate",
      image: "/images/services/landscaping.jpg",
    },
    {
      id: "snow-ice-management",
      title: "Commercial & Residential Snow & Ice Management",
      name: "Commercial & Residential Snow & Ice Management",
      tagline: "Reliable, on-call clearing and salting during harsh Michigan winters.",
      shortDescription: "Rapid snow plowing, dedicated salting, and 24/7 on-call dispatch throughout Shelby Twp.",
      description: "Keep driveways, private roads, and commercial lots clear and safe. We provide rapid snow plowing, dedicated salting, and 24/7 on-call dispatch throughout Shelby Twp and surrounding townships.",
      priority: 3,
      isFeatured: true,
      seasons: ["fall-winter"],
      features: [
        "Commercial & Residential Lot Plowing",
        "Salting & Ice Prevention Treatments",
        "24/7 On-Call Emergency Storm Dispatch",
        "Sidewalk & Walkway Clearing",
        "Seasonal & Per-Push Service Agreements",
      ],
      ctaLabel: "Request Snow Service",
      image: "/images/services/snow-removal.jpg",
    },
    {
      id: "lawn-care",
      title: "Lawn Care & Maintenance",
      name: "Lawn Care & Maintenance",
      tagline: "Dedicated seasonal maintenance for our valued landscaping clients.",
      shortDescription: "Scheduled mowing, sharp edge trimming, spring & fall property cleanups.",
      description: "Consistent, clean lawn maintenance, edging, aeration, and seasonal cleanup packages for residential and commercial properties.",
      priority: 4,
      isFeatured: false,
      seasons: ["spring-summer"],
      features: [
        "Scheduled Mowing & Sharp Edge Trimming",
        "Spring & Fall Property Cleanups",
        "Core Aeration & Overseeding",
        "Mulch Replenishment & Bed Weeding",
      ],
      ctaLabel: "Schedule Maintenance",
      image: "/images/services/lawn-care.jpg",
    },
  ],
  additionalServicesNote: "Also available upon request: Custom Deck Building and Pool Maintenance Services.",
};

// Re-export for component compatibility
export const services = servicesConfig.services;