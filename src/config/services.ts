import { Service } from "@/types/services";

export const services: Service[] = [
  {
    id: "1",
    name: "Lawn Maintenance",
    slug: "lawn-maintenance",
    shortDescription:
      "Weekly and bi-weekly mowing, edging, trimming, and blowing to keep your lawn looking its best.",
    fullDescription:
      "Our lawn maintenance service keeps your property looking sharp all season long. We follow a consistent schedule tailored to your grass type and the North Carolina growing season, adjusting mowing heights and frequency as conditions change. Every visit includes a clean finish — edges trimmed, walkways blown, and clippings managed so your yard looks cared-for the moment we leave.",
    features: [
      "Weekly or bi-weekly mowing schedules",
      "Precision edging along walkways and beds",
      "String trimming around trees, fences, and obstacles",
      "Grass clipping cleanup and blowing",
      "Seasonal mowing height adjustments",
    ],
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    icon: "Scissors",
  },
  {
    id: "2",
    name: "Lawn Care & Seasonal Cleanup",
    slug: "lawn-care",
    shortDescription:
      "Fertilization, aeration, overseeding, and thorough spring and fall cleanup to keep your lawn healthy year-round.",
    fullDescription:
      "Beyond mowing, your lawn needs targeted care to stay healthy and vibrant through the Triangle's hot summers and cool winters. Our lawn care programs address soil health, weed pressure, and seasonal transitions. Spring and fall cleanup services clear debris, leaves, and thatch so your lawn can breathe and recover between seasons.",
    features: [
      "Custom fertilization programs",
      "Core aeration for compacted soil",
      "Overseeding for thin or bare areas",
      "Spring and fall leaf removal",
      "Weed identification and control",
    ],
    image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=1200&q=80",
    icon: "Leaf",
  },
  {
    id: "3",
    name: "Mulching & Garden Beds",
    slug: "mulching-garden-beds",
    shortDescription:
      "Fresh mulch installation, clean bed edging, weed removal, and garden bed renovation.",
    fullDescription:
      "Well-maintained garden beds transform the look of your property and reduce long-term maintenance. We install premium hardwood and pine mulch, redefine bed edges for a crisp appearance, and remove invasive weeds before they take hold. Whether you need a seasonal mulch refresh or a complete bed renovation, we handle the details.",
    features: [
      "Premium hardwood and pine mulch installation",
      "Clean bed edging and definition",
      "Weed removal and prevention",
      "Bed reshaping and expansion",
      "Seasonal mulch refresh",
    ],
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
    icon: "Flower2",
  },
  {
    id: "4",
    name: "Planting & Softscaping",
    slug: "planting-softscaping",
    shortDescription:
      "Expert selection and installation of shrubs, trees, perennials, and seasonal color suited to the Triangle climate.",
    fullDescription:
      "The right plants make all the difference between a yard and a landscape. We select species that thrive in the Raleigh-Durham climate — Zone 7b/8a — considering sun exposure, soil conditions, and your maintenance preferences. From foundation plantings to perennial borders and seasonal color rotations, we install with care and set your plants up for long-term success.",
    features: [
      "Native and climate-adapted plant selection",
      "Shrub and tree installation",
      "Perennial and annual flower beds",
      "Seasonal color rotations",
      "Soil amendment and bed preparation",
    ],
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=1200&q=80",
    icon: "TreePine",
  },
  {
    id: "5",
    name: "Landscape Design & Installation",
    slug: "landscape-design",
    shortDescription:
      "Complete landscape renovation, outdoor living spaces, and custom hardscaping coordination for a total property transformation.",
    fullDescription:
      "Ready for a complete transformation? Our landscape design and installation service covers the full scope of residential outdoor projects. We work with you to develop a plan that fits your property, lifestyle, and budget, then execute it with attention to grading, drainage, plant placement, and hardscape integration.",
    features: [
      "Custom landscape design and planning",
      "Full property renovation",
      "Hardscaping coordination (patios, walkways, retaining walls)",
      "Outdoor living space creation",
      "Drainage and grading solutions",
    ],
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    icon: "PenTool",
  },
];