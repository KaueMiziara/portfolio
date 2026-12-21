import { createHash } from 'node:crypto';
import { readFileSync, renameSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';

const output = 'dist/portfolio/browser';

renameSync(`${output}/404/index.html`, `${output}/404.html`);
rmdirSync(`${output}/404`);
rmSync(`${output}/index.csr.html`);

const { routes } = JSON.parse(readFileSync('dist/portfolio/prerendered-routes.json', 'utf8'));
const pages = Object.keys(routes).map((route) =>
  readFileSync(route === '/404' ? `${output}/404.html` : `${output}${route}/index.html`, 'utf8'),
);

const urls = pages
  .map((html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1])
  .filter(Boolean);

if (!urls.length) throw new Error('No canonical urls found for the sitemap');

writeFileSync(
  `${output}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
);

const vercelConfig = readFileSync('vercel.json', 'utf8');
const missingHashes = new Set(
  pages
    .flatMap((html) => [...html.matchAll(/<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g)])
    .filter(([, attributes]) => !attributes.includes('json'))
    .map(([, , code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`)
    .filter((hash) => !vercelConfig.includes(hash)),
);

if (missingHashes.size) {
  throw new Error(
    `Inline scripts changed. Update script-src in vercel.json with: ${[...missingHashes].join(' ')}`,
  );
}
