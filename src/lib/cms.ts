import { services } from '@/config/services';
import { projects } from '@/config/projects';
import { blogPosts, BlogPost } from '@/config/blog';
import { Service } from '@/types/services';
import { Project } from '@/types/projects';
import { client, urlFor } from '@/sanity/lib/client';

export async function getServices(): Promise<Service[]> {
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'demo-project-id') {
    try {
      const query = `*[_type == "service"]{
        id,
        title,
        shortDescription,
        fullDescription,
        icon,
        image,
        features
      }`;
      const data = await client.fetch(query);
      if (data && data.length > 0) {
        return data.map((item: any) => ({
          ...item,
          image: item.image ? urlFor(item.image).url() : services[0].image,
        }));
      }
    } catch (error) {
      console.warn('Sanity fetch fallback: using local services data.', error);
    }
  }
  return services;
}

export async function getProjects(): Promise<Project[]> {
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'demo-project-id') {
    try {
      const query = `*[_type == "project"]{
        id,
        title,
        "slug": slug.current,
        category,
        location,
        description,
        mainImage,
        gallery,
        completionDate
      }`;
      const data = await client.fetch(query);
      if (data && data.length > 0) {
        return data.map((item: any) => ({
          id: item.id || item.slug,
          title: item.title,
          category: item.category,
          location: item.location || 'Raleigh, NC',
          description: item.description,
          images: item.mainImage
            ? [urlFor(item.mainImage).url(), ...(item.gallery ? item.gallery.map((g: any) => urlFor(g).url()) : [])]
            : projects[0].images,
          features: [],
          year: item.completionDate || '2024',
        }));
      }
    } catch (error) {
      console.warn('Sanity fetch fallback: using local projects data.', error);
    }
  }
  return projects;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'demo-project-id') {
    try {
      const query = `*[_type == "post"] | order(publishedAt desc){
        title,
        "slug": slug.current,
        excerpt,
        coverImage,
        publishedAt,
        readTime,
        content
      }`;
      const data = await client.fetch(query);
      if (data && data.length > 0) {
        return data.map((item: any) => ({
          slug: item.slug,
          title: item.title,
          excerpt: item.excerpt,
          image: item.coverImage ? urlFor(item.coverImage).url() : blogPosts[0].image,
          publishedAt: item.publishedAt ? item.publishedAt.split('T')[0] : '2025-01-01',
          readTime: item.readTime || '5 min read',
          content: item.content || [],
        }));
      }
    } catch (error) {
      console.warn('Sanity fetch fallback: using local blog posts.', error);
    }
  }
  return blogPosts;
}