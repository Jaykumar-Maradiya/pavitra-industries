import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// 1. Determine SITE_URL from process.env or .env file
let siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const envPath = path.join(rootDir, '.env');

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/^\s*NEXT_PUBLIC_SITE_URL\s*=\s*([^\r\n#]+)/m);
  if (match) {
    siteUrl = match[1].trim().replace(/^["']|["']$/g, '');
  }
}

if (!siteUrl) {
  siteUrl = 'https://pavitra-industries-flax.vercel.app';
}

siteUrl = siteUrl.replace(/\/+$/, '');
console.log(`[SYNC-SITEMAPS] Synchronizing XML sitemaps and robots.txt with base URL: ${siteUrl}`);

// 2. Update public/robots.txt
const robotsPath = path.join(rootDir, 'public', 'robots.txt');
if (fs.existsSync(robotsPath)) {
  let robotsContent = fs.readFileSync(robotsPath, 'utf8');
  robotsContent = robotsContent.replace(
    /# Website:\s*https?:\/\/[^\r\n]+/g,
    `# Website: ${siteUrl}`
  );
  robotsContent = robotsContent.replace(
    /Sitemap:\s*https?:\/\/[^\r\n\/]+\/sitemap\.xml/g,
    `Sitemap: ${siteUrl}/sitemap.xml`
  );
  robotsContent = robotsContent.replace(
    /Sitemap:\s*https?:\/\/[^\r\n\/]+\/blog-sitemap\.xml/g,
    `Sitemap: ${siteUrl}/blog-sitemap.xml`
  );
  fs.writeFileSync(robotsPath, robotsContent, 'utf8');
  console.log('  ✓ Updated public/robots.txt');
}

// 3. Update public/sitemap.xml
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  sitemapContent = sitemapContent.replace(
    /<loc>https?:\/\/[^\/<>]+(\/[^<>]*)?<\/loc>/g,
    (match, p1) => `<loc>${siteUrl}${p1 || '/'}</loc>`
  );
  fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
  console.log('  ✓ Updated public/sitemap.xml');
}

// 4. Update public/blog-sitemap.xml and public/blog-sitmap.xml alias
const blogSitemapPath = path.join(rootDir, 'public', 'blog-sitemap.xml');
const blogSitmapPath = path.join(rootDir, 'public', 'blog-sitmap.xml');
if (fs.existsSync(blogSitemapPath)) {
  let blogSitemapContent = fs.readFileSync(blogSitemapPath, 'utf8');
  blogSitemapContent = blogSitemapContent.replace(
    /<loc>https?:\/\/[^\/<>]+(\/[^<>]*)?<\/loc>/g,
    (match, p1) => `<loc>${siteUrl}${p1 || '/'}</loc>`
  );
  fs.writeFileSync(blogSitemapPath, blogSitemapContent, 'utf8');
  fs.writeFileSync(blogSitmapPath, blogSitemapContent, 'utf8');
  console.log('  ✓ Updated public/blog-sitemap.xml and alias public/blog-sitmap.xml');
}

console.log('[SYNC-SITEMAPS] Synchronization complete.');
