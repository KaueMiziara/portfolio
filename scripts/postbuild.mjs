import { readFileSync, renameSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';

const output = 'dist/portfolio/browser';

renameSync(`${output}/404/index.html`, `${output}/404.html`);
rmdirSync(`${output}/404`);
rmSync(`${output}/index.csr.html`);

const { routes } = JSON.parse(readFileSync('dist/portfolio/prerendered-routes.json', 'utf8'));
const urls = Object.keys(routes)
  .filter((route) => route !== '/404')
  .map((route) => readFileSync(`${output}${route}/index.html`, 'utf8'))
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
