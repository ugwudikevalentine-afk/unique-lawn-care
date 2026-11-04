export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  scope: string;
  images: string[];
  beforeAfter?: {
    before: string;
    after: string;
  };
  featured: boolean;
}
