export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "identifying-hazardous-trees-macomb-county",
    title: "How to Identify High-Risk & Hazardous Trees on Your Property",
    excerpt: "Warning signs of internal rot, leaning trunks, root decay, and storm hazards that require professional evaluation in Macomb County.",
    date: "October 14, 2024",
    readTime: "5 min read",
    category: "Tree Care",
    image: "/images/projects/placeholder-tree-1.jpg",
    content: [
      "Michigan winter storms and heavy wind events put compromised trees under extreme structural stress.",
      "Key hazard indicators include large dead branches in the upper canopy, co-dominant stems with deep bark inclusion cracks, and fungal growth (bracket mushrooms) around the trunk base.",
      "If a leaning or diseased tree is within striking distance of your home, garage, or driveway, have Unique Tree Experts perform a safety inspection before seasonal storm damage occurs.",
      "Sectional rigging and crane removals allow hazardous trees to be extracted safely without disturbing surrounding landscape or structures."
    ],
  },
  {
    slug: "commercial-snow-ice-management-prep",
    title: "Winter Snow & Ice Management Prep for Commercial Properties",
    excerpt: "Key strategies for keeping parking lots, commercial drive lanes, and walkways safe and accessible all winter long in Shelby Twp.",
    date: "November 20, 2024",
    readTime: "4 min read",
    category: "Snow Management",
    image: "/images/projects/placeholder-snow-1.jpg",
    content: [
      "Reliable winter storm response requires dedicated on-call dispatch and pre-treating commercial surfaces before freezing rain or heavy snowfall begins.",
      "Establishing clear trigger depths (such as 1-inch or 2-inch accumulation) and mapping out snow storage areas prevents blocked sightlines and icy runoff during freeze-thaw cycles.",
      "Unique Lawn Care LLC provides 24/7 winter storm dispatch and salt applications for businesses across Shelby Township and Washington Township."
    ],
  },
  {
    slug: "spring-landscaping-hardscaping-planning",
    title: "Planning Custom Paver Patios & Retaining Walls in Michigan",
    excerpt: "Proper excavation, base compaction, and drainage considerations for building durable hardscaping in Michigan clay and freeze-thaw conditions.",
    date: "January 15, 2025",
    readTime: "6 min read",
    category: "Landscaping",
    image: "/images/projects/placeholder-landscape-1.jpg",
    content: [
      "Michigan freeze-thaw cycles test the durability of every patio and retaining wall.",
      "Durable hardscaping starts with proper excavation and a minimum 6-to-8 inch crushed stone base compacted in lifts to prevent settling.",
      "Integrating proper slope, subsurface drainage pipes, and polymeric sand ensures your outdoor living space looks pristine for decades."
    ],
  },
];