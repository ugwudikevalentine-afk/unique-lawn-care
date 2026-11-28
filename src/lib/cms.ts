import { servicesConfig, ServiceItem } from "@/config/services";
import { projectsConfig } from "@/config/projects";
import { blogPosts, BlogPost } from "@/config/blog";
import { Project } from "@/types/projects";

// Sanity CMS is intentionally dormant per client configuration (Static Config Mode).
// All functions safely return static configuration data without external network calls.

export async function getServices(): Promise<ServiceItem[]> {
  return servicesConfig.services;
}

export async function getProjects(): Promise<Project[]> {
  return projectsConfig;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return blogPosts;
}
