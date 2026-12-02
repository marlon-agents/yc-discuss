import data from '../data/startups.json';
const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
const SITE = 'https://marlonferreira1800-hue.github.io';
export const dynamic = 'force-static';
export default function sitemap() {
  const BASE = `${SITE}${B}`;
  return [
    { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/startups/`, changeFrequency: 'daily', priority: 0.8 },
    ...data.map((s) => ({ url: `${BASE}/startups/${s.slug}/`, changeFrequency: 'weekly', priority: 0.6 })),
  ];
}
