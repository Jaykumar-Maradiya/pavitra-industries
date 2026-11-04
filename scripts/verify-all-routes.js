import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'out');

// Recursively find all HTML files in `out` directory to get all generated routes
function getAllGeneratedRoutes(dir, base = '') {
  let routes = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      routes = routes.concat(getAllGeneratedRoutes(fullPath, `${base}/${entry.name}`));
    } else if (entry.name === 'index.html') {
      routes.push(base ? `${base}/` : '/');
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      const routeName = entry.name.replace(/\.html$/, '');
      routes.push(`${base}/${routeName}`);
    }
  }
  return routes;
}

const generatedRoutes = getAllGeneratedRoutes(outDir);

// Add static XML, TXT, and error test routes
const additionalRoutes = [
  '/sitemap.xml',
  '/blog-sitemap.xml',
  '/blog-sitmap.xml', // specifically requested user route
  '/robots.txt',
  '/non-existent-page-test-404/',
  '/blog/non-existent-blog-slug-404/'
];

const allRoutesToTest = Array.from(new Set([...generatedRoutes, ...additionalRoutes])).sort();

// Simple static server for `out` directory
function serveStatic(req, res) {
  let reqUrl = decodeURI(req.url.split('?')[0]);
  
  let filePath = path.join(outDir, reqUrl);
  
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath) && !path.extname(filePath)) {
    if (fs.existsSync(filePath + '.html')) {
      filePath = filePath + '.html';
    } else if (fs.existsSync(path.join(filePath, 'index.html'))) {
      filePath = path.join(filePath, 'index.html');
    }
  }

  if (fs.existsSync(filePath) && !fs.statSync(filePath).isDirectory()) {
    const ext = path.extname(filePath).toLowerCase();
    const contentTypes = {
      '.html': 'text/html; charset=utf-8',
      '.xml': 'application/xml; charset=utf-8',
      '.txt': 'text/plain; charset=utf-8',
      '.js': 'application/javascript',
      '.css': 'text/css',
      '.json': 'application/json',
      '.svg': 'image/svg+xml',
      '.png': 'image/png'
    };
    res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    // 404
    const notFoundPath = path.join(outDir, '404.html');
    if (fs.existsSync(notFoundPath)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(notFoundPath).pipe(res);
    } else {
      res.writeHead(404);
      res.end('Not Found');
    }
  }
}

async function runTests() {
  const PORT = 3099;
  const server = http.createServer(serveStatic);
  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`[VERIFY-ROUTES] Local verification server listening on http://localhost:${PORT}`);
  console.log(`[VERIFY-ROUTES] Total routes discovered in out/ + system endpoints: ${allRoutesToTest.length}\n`);

  let passed = 0;
  let failed = 0;
  const results = [];

  for (const route of allRoutesToTest) {
    const url = `http://localhost:${PORT}${route}`;
    try {
      const response = await fetch(url);
      const text = await response.text();
      const status = response.status;
      const is404Test = route.includes('-404');

      let ok = false;
      let notes = '';

      if (is404Test) {
        if (status === 404 && text.length > 50) {
          ok = true;
          notes = 'Clean 404 page served (expected)';
        } else {
          notes = `Expected 404, got ${status}`;
        }
      } else {
        if (status === 200 && text.length > 50) {
          ok = true;
          const titleMatch = text.match(/<title[^>]*>([^<]+)<\/title>/i);
          notes = titleMatch ? titleMatch[1].trim() : `${text.length} bytes`;
        } else {
          notes = `Status ${status}, size: ${text.length} bytes`;
        }
      }

      if (ok) {
        passed++;
        results.push({ route, status, ok: true, notes });
        console.log(`  ✓ [${status}] ${route.padEnd(65)} -> ${notes}`);
      } else {
        failed++;
        results.push({ route, status, ok: false, notes });
        console.error(`  ✕ [${status}] ${route.padEnd(65)} -> ${notes}`);
      }
    } catch (err) {
      failed++;
      results.push({ route, status: 'ERROR', ok: false, notes: err.message });
      console.error(`  ✕ [ERROR] ${route.padEnd(65)} -> ${err.message}`);
    }
  }

  server.close();
  console.log('\n----------------------------------------');
  console.log(`Total Routes Verified: ${allRoutesToTest.length}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  console.log('----------------------------------------');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
