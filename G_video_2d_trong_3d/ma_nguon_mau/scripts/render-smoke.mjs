// Babylon.js pass: renders the smoke/steam overlay as transparent PNGs into assets/smoke (picked up by Remotion).
//   node scripts/render-smoke.mjs [--frames 300] [--preroll 150]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { ROOT, EDGE, arg, freeMB, fmt } from './common.mjs';
import { VIDEO } from '../config/scene.config.js';

const total = Number(arg('frames', VIDEO.durationInFrames)), preroll = Number(arg('preroll', 150));
const out = path.join(ROOT, 'assets/smoke');
fs.mkdirSync(out, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end('nope'); }
  res.setHeader('Content-Type', MIME[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}).listen(0);
const port = server.address().port;

console.log(`[smoke] free RAM ${freeMB()} MB`);
const browser = await puppeteer.launch({ executablePath: EDGE, headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-first-run'] });
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920 });
page.on('console', (m) => { const t = m.text(); if (/error|warn/i.test(t)) console.log('[page]', t.slice(0, 200)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(`http://localhost:${port}/src/babylon-modules/smoke.html`);
await page.waitForFunction('window.smokeReady === true', { timeout: 60000 });
await page.evaluate((n) => window.preroll(n), preroll);
const t0 = Date.now();
for (let f = 0; f < total; f++) {
  const url = await page.evaluate((i) => window.renderSmokeFrame(i), f);
  fs.writeFileSync(path.join(out, `f_${String(f).padStart(4, '0')}.png`), Buffer.from(url.split(',')[1], 'base64'));
  if (f % 20 === 19 || f === total - 1) {
    const el = (Date.now() - t0) / 1000;
    console.log(`[smoke] ${f + 1}/${total} | elapsed ${fmt(el)} | ETA ${fmt((el / (f + 1)) * (total - f - 1))} | free RAM ${freeMB()} MB`);
  }
}
await browser.close(); server.close();
console.log('[smoke] done');
