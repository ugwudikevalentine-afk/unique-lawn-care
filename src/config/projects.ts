import { Project } from "@/types/projects";

export const projectsConfig: Project[] = [
  {
    id: "tree-removal-shelby-twp",
    title: "Hazardous Oak Tree Removal Near Residence",
    category: "Tree Removal",
    location: "Shelby Township, MI",
    divisionBadge: "Unique Tree Experts",
    description: "High-risk large oak removal in a confined backyard setting with zero lawn or structural disturbance.",
    scope: "Precision sectional rigging, complete stump grinding, and site cleanup.",
    images: ["/images/projects/placeholder-tree-1.jpg"],
    featured: true,
  },
  {
    id: "paver-patio-washington-twp",
    title: "Custom Paver Patio & Retaining Wall",
    category: "Landscaping & Hardscaping",
    location: "Washington Township, MI",
    description: "Complete outdoor living area featuring tiered stone retaining walls and durable natural pavers.",
    scope: "Excavation, base compaction, retaining wall construction, and integrated bed plantings.",
    images: ["/images/projects/placeholder-landscape-1.jpg"],
    featured: true,
  },
  {
    id: "commercial-snow-rochester",
    title: "Commercial Lot Snow & Ice Clearing",
    category: "Snow & Ice Management",
    location: "Rochester Hills, MI",
    description: "Rapid on-call winter storm response, continuous lot plowing, and preventative salting.",
    scope: "Zero-tolerance ice management, truck plowing, and commercial walkway salting.",
    images: ["/images/projects/placeholder-snow-1.jpg"],
    featured: true,
  },
  {
    id: "emergency-storm-clearing",
    title: "Emergency Storm Damage Tree Removal",
    category: "Tree Removal",
    location: "Rochester, MI",
    divisionBadge: "Unique Tree Experts",
    description: "Emergency 24/7 crane and rigging service to safely extract a fallen branch from roofline.",
    scope: "Emergency limb extraction, safety pruning, and debris haul-away.",
    images: ["/images/projects/placeholder-tree-2.jpg"],
    featured: false,
  },
];

// Re-exports for component compatibility
export const projects = projectsConfig;
export const projectCategories = [
  "All",
  "Tree Removal",
  "Landscaping & Hardscaping",
  "Snow & Ice Management",
];