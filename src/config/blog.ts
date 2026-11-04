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
    slug: "when-to-aerate-and-overseed-in-raleigh-durham",
    title: "When to Aerate and Overseed Tall Fescue Lawns in Raleigh-Durham",
    excerpt: "Timing is everything when it comes to cool-season turf in Central North Carolina. Here is the ideal window for core aeration and overseeding.",
    date: "September 10, 2024",
    readTime: "4 min read",
    category: "Lawn Care",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    content: [
      "In the Triangle area, Tall Fescue is the most popular grass for residential lawns. However, NC summers bring intense heat, humidity, and drought stress that thin out Fescue turf.",
      "The prime window for core aeration and overseeding in Raleigh, Durham, and Chapel Hill is late August through mid-October. Soil temperatures remain warm enough for high germination rates, while cooling air temperatures prevent seedling burnout.",
      "Core aeration relieves soil compaction common in North Carolina red clay, allowing air, water, and fertilizer to penetrate deep into the root zone.",
      "Pairing core aeration with high-quality Fescue seed and a starter fertilizer ensures a thick, dark green lawn ready to thrive by spring."
    ]
  },
  {
    slug: "hardwood-mulch-vs-pine-straw-for-triangle-gardens",
    title: "Hardwood Mulch vs. Pine Straw: Which is Best for NC Clay Soil?",
    excerpt: "Comparing durability, weed suppression, soil acidity impact, and appearance for Triangle garden beds.",
    date: "October 22, 2024",
    readTime: "5 min read",
    category: "Garden Beds",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Choosing between double-shredded hardwood mulch and longleaf pine straw is one of the most common decisions Triangle homeowners face each spring.",
      "Triple-shredded dark hardwood mulch offers exceptional moisture retention and stays in place on sloped yards during heavy summer downpours.",
      "Pine straw provides a natural, rustic look that pairs well with native pines and azaleas while lowering soil pH slightly over time.",
      "For foundation beds and shrub borders, a 3-inch layer of dark hardwood mulch provides the cleanest look and superior weed suppression."
    ]
  },
  {
    slug: "spring-landscaping-checklist-raleigh-nc",
    title: "The Ultimate Spring Landscaping Checklist for Triangle Homeowners",
    excerpt: "Get your yard ready for warm weather with this step-by-step seasonal prep guide.",
    date: "February 15, 2025",
    readTime: "6 min read",
    category: "Seasonal Tips",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Spring comes early in Central NC. Preparing your landscape in late February and early March sets the stage for healthy growth all year.",
      "Apply pre-emergent weed control before soil temperatures consistently hit 55°F to stop crabgrass before it starts.",
      "Inspect irrigation heads, trim back dead perennial foliage, and apply fresh mulch before spring weeds emerge."
    ]
  }
];