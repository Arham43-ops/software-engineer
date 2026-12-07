import type { MetadataRoute } from 'next';
import { portfolioData } from '@/data/portfolio';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.stacklore.tech').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes: MetadataRoute.Sitemap = [
        { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1 },
        { url: `${siteUrl}/projects`, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${siteUrl}/experience`, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${siteUrl}/skills`, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${siteUrl}/achievements`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${siteUrl}/contact`, changeFrequency: 'yearly', priority: 0.6 },
        { url: `${siteUrl}/blog`, changeFrequency: 'weekly', priority: 0.7 },
        { url: `${siteUrl}/gallery`, changeFrequency: 'monthly', priority: 0.5 },
        { url: `${siteUrl}/resume`, changeFrequency: 'monthly', priority: 0.7 },
    ];

    const projectRoutes: MetadataRoute.Sitemap = portfolioData.projects.map((project) => ({
        url: `${siteUrl}/projects/${project.slug}`,
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    const blogRoutes: MetadataRoute.Sitemap = portfolioData.blogs.map((post) => ({
        url: `${siteUrl}/blog/${post.slug}`,
        changeFrequency: 'monthly',
        priority: 0.6,
    }));

    return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
