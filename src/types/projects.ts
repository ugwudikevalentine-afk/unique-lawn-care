export interface Project {
  id: string;
  title: string;
  category: "Tree Removal" | "Landscaping & Hardscaping" | "Snow & Ice Management";
  location: string;
  description: string;
  scope: string;
  images: string[];
  featured: boolean;
  divisionBadge?: string;
}
