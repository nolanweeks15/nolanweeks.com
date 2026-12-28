// Prints the resume page to resume/nolan-weeks-resume.pdf and makes the link preview picture.
// Needs Playwright with Chromium. Run after tools/build.mjs: node tools/pdf.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = createServer(async (q, s) => {
  let p = normalize(decodeURIComponent(q.url.split('?')[0]));
  if (p.endsWith('/')) p += 'index.html';
  try { s.setHeader('content-type', types[extname(p)] || 'application/octet-stream'); s.end(await readFile(join(root, p))); }
  catch { s.statusCode = 404; s.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => server.once('listening', ok));
const base = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(base + 'resume/', { waitUntil: 'networkidle' });
await page.pdf({ path: join(root, 'resume/nolan-weeks-resume.pdf'), format: 'Letter', printBackground: true, preferCSSPageSize: true });
await page.goto(base + 'tools/preview.html', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(root, 'img/preview.png') });
await browser.close();
server.close();
console.log('Made the PDF and the preview picture');
