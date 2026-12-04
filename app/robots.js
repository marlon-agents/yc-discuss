const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
const SITE = 'https://marlon-agents.github.io';
export const dynamic = 'force-static';
export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}${B}/sitemap.xml` };
}
