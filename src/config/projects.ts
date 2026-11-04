import { Project } from "@/types/projects";

export const projects: Project[] = [
  {
    id: "1",
    title: "Backyard Renovation",
    category: "Landscape Installation",
    location: "Cary, NC",
    description:
      "Complete backyard transformation including new sod, garden beds, and a stone patio area for outdoor entertaining.",
    scope: "Full backyard renovation with grading, sod installation, mulched beds, and hardscape patio.",
    images: ["/images/projects/project-01/main.jpg"],
    beforeAfter: {
      before: "/images/projects/project-01/before.jpg",
      after: "/images/projects/project-01/after.jpg",
    },
    featured: true,
  },
  {
    id: "2",
    title: "Front Yard Curb Appeal",
    category: "Garden Beds",
    location: "Raleigh, NC",
    description:
      "Updated front yard with fresh mulch, foundation plantings, and a defined walkway border.",
    scope: "Bed re-edging, mulch installation, shrub planting, and walkway border definition.",
    images: ["/images/projects/project-02/main.jpg"],
    featured: true,
  },
  {
    id: "3",
    title: "Seasonal Color Installation",
    category: "Planting",
    location: "Durham, NC",
    description:
      "Vibrant seasonal color beds installed at the entry and along the driveway for year-round visual interest.",
    scope: "Annual and perennial selection, bed preparation, and seasonal planting rotation.",
    images: ["/images/projects/project-03/main.jpg"],
    featured: true,
  },
  {
    id: "4",
    title: "Lawn Restoration",
    category: "Lawn Care",
    location: "Apex, NC",
    description:
      "Overseeded and fertilized a thin, patchy Bermuda lawn back to full, healthy coverage over two seasons.",
    scope: "Aeration, overseeding, fertilization program, and weed control.",
    images: ["/images/projects/project-04/main.jpg"],
    beforeAfter: {
      before: "/images/projects/project-04/before.jpg",
      after: "/images/projects/project-04/after.jpg",
    },
    featured: false,
  },
  {
    id: "5",
    title: "Privacy Hedge Planting",
    category: "Planting",
    location: "Morrisville, NC",
    description:
      "Installed a row of mature Leyland cypress along the property line for immediate privacy screening.",
    scope: "Tree selection, trenching, planting, and initial watering setup.",
    images: ["/images/projects/project-05/main.jpg"],
    featured: false,
  },
  {
    id: "6",
    title: "Mulch Refresh & Bed Cleanup",
    category: "Garden Beds",
    location: "Holly Springs, NC",
    description:
      "Spring cleanup and fresh pine mulch across all garden beds for a clean, maintained appearance.",
    scope: "Weed removal, bed edging, and 3-inch pine mulch installation.",
    images: ["/images/projects/project-06/main.jpg"],
    featured: false,
  },
  {
    id: "7",
    title: "Weekly Lawn Maintenance",
    category: "Lawn Maintenance",
    location: "Wake Forest, NC",
    description:
      "Ongoing weekly mowing and edging service maintaining a pristine Zoysia lawn throughout the growing season.",
    scope: "Weekly mowing, edging, trimming, and blowing.",
    images: ["/images/projects/project-07/main.jpg"],
    featured: false,
  },
  {
    id: "8",
    title: "Side Yard Transformation",
    category: "Landscape Installation",
    location: "Chapel Hill, NC",
    description:
      "Converted an unused side yard into a shaded garden retreat with native plantings and a gravel path.",
    scope: "Grading, gravel path installation, native shade plantings, and mulch.",
    images: ["/images/projects/project-08/main.jpg"],
    featured: false,
  },
  {
    id: "9",
    title: "Fall Cleanup & Winterization",
    category: "Lawn Care",
    location: "Garner, NC",
    description:
      "Comprehensive fall leaf removal, bed cleanup, and winterization to protect the landscape through the cold months.",
    scope: "Leaf removal, debris clearing, bed mulching, and irrigation winterization.",
    images: ["/images/projects/project-09/main.jpg"],
    featured: false,
  },
];

export const projectCategories = [
  "All",
  "Lawn Maintenance",
  "Lawn Care",
  "Garden Beds",
  "Planting",
  "Landscape Installation",
];
