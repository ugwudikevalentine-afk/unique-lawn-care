export interface Project {
  id: string;
  title: string;
  category: "Tree Removal" | "Landscaping & Hardscaping" | "Maintenance & Drainage";
  location: string;
  description: string;
  scope: string;
  image: string;
  alt: string;
  divisionBadge?: string;
  featured?: boolean;
}

export type ProjectItem = Project;
