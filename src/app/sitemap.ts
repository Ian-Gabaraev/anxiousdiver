import type { MetadataRoute } from 'next';
import { getAllPosts, TOPICS, type Topic } from '@/lib/posts';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const populated = new Set(posts.map((post) => post.topic));
  // Build time does not tell us when a landing page last changed.
  const staticUrls: MetadataRoute.Sitemap = [
    { url: `${site.url}/`,         changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${site.url}/posts/`,   changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${site.url}/upcoming/`, changeFrequency: 'weekly',  priority: 0.5 },
    { url: `${site.url}/about/`,   changeFrequency: 'monthly', priority: 0.6 },
  ];
  const topicUrls: MetadataRoute.Sitemap = (Object.keys(TOPICS) as Topic[]).filter((t) => populated.has(t)).map((t) => ({
    url: `${site.url}/topics/${t}/`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));
  const postUrls: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${site.url}/posts/${p.slug}/`,
    lastModified: p.updated ?? p.date,
    changeFrequency: 'yearly',
    priority: 0.8,
  }));
  return [...staticUrls, ...topicUrls, ...postUrls];
}

