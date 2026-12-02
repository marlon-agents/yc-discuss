// Imports YC startups from the unofficial yc-oss API (https://github.com/yc-oss/api)
// Scope: batches from 2026 onward only.
import { writeFileSync, mkdirSync } from 'node:fs';

const BASE = 'https://yc-oss.github.io/api';
const meta = await (await fetch(`${BASE}/meta.json`)).json();
const batchNames = Object.keys(meta.batches ?? {}).filter((b) => {
  const m = b.match(/(\d{4})$/);
  return m && Number(m[1]) >= 2026;
});
const slugify = (b) => b.toLowerCase().replace(/\s+/g, '-');

const out = [];
for (const b of batchNames) {
  const res = await fetch(`${BASE}/batches/${slugify(b)}.json`);
  if (!res.ok) continue;
  for (const c of await res.json()) {
    out.push({
      slug: c.slug, name: c.name, oneLiner: c.one_liner, description: c.long_description,
      logo: c.small_logo_thumb_url, website: c.website, location: c.all_locations,
      teamSize: c.team_size, industry: c.industry, tags: c.tags, batch: c.batch,
      hiring: c.isHiring, stage: c.stage, ycUrl: c.url,
    });
  }
}
out.sort((a, b) => a.name.localeCompare(b.name));
mkdirSync('data', { recursive: true });
writeFileSync('data/startups.json', JSON.stringify(out));
console.log(`Imported ${out.length} startups from ${batchNames.length} batches`);
