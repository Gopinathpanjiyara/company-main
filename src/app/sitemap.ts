import { MetadataRoute } from 'next';
import { getAllJobs } from '@/db/jobService';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://scarflow.com';
  
  // Static routes
  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ] as MetadataRoute.Sitemap;
  
  // Dynamic job routes
  try {
    const jobs = await getAllJobs();
    
    const jobRoutes = jobs.map((job) => ({
      url: `${baseUrl}/careers/job/${job.id}`,
      lastModified: job.updated_at ? new Date(job.updated_at) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    })) as MetadataRoute.Sitemap;
    
    return [...routes, ...jobRoutes];
  } catch (error) {
    console.error('Error generating sitemap for jobs:', error);
    return routes;
  }
} 