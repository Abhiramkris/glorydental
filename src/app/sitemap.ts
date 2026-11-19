import { MetadataRoute } from 'next';
import { servicesData } from '@/data/services';
import { doctorsData } from '@/data/doctors';
import { blogPosts } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://glorydental.com';

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/technology',
    '/specialists',
    '/before-and-after',
    '/smile-gallery',
    '/pricing',
    '/smile-assessment',
    '/case-studies',
    '/testimonials',
    '/faqs',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms-conditions',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceRoutes = servicesData.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const doctorRoutes = doctorsData.map((d) => ({
    url: `${baseUrl}/specialists/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...doctorRoutes, ...blogRoutes];
}
