// Writes sitemap.xml and robots.txt into dist/ and fills the %SITE_URL% placeholders in index.html.
// Set SITE_URL at build time, e.g.  SITE_URL=https://www.example.ca npm run build
import { readFileSync, writeFileSync } from 'node:fs'

const siteUrl = (process.env.SITE_URL || 'https://www.example.com').replace(/\/$/, '')
if (!process.env.SITE_URL) {
  console.warn('\n[seo] SITE_URL not set - using placeholder https://www.example.com. Set it before launch.\n')
}
const routes = ['/', '/about', '/menu', '/events']
const today = new Date().toISOString().slice(0, 10)

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${siteUrl}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
writeFileSync('dist/sitemap.xml', sitemap)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

const html = readFileSync('dist/index.html', 'utf8').replaceAll('%SITE_URL%', siteUrl)
writeFileSync('dist/index.html', html)
console.log(`[seo] wrote sitemap.xml, robots.txt and set canonical URLs for ${siteUrl}`)
