// Render individual test frames:  node scripts/still.mjs --frames 40,120,180,270 [--quality preview|final] [--scale 0.5] [--out render/stills] [--smoke 0|1]
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import { ROOT, EDGE, GL, arg, freeMB, fmt } from './common.mjs';

const frames = String(arg('frames', '40')).split(',').map(Number);
const quality = arg('quality', 'preview');
const renderScale = Number(arg('scale', quality === 'final' ? 1 : 0.5));
const out = path.resolve(ROOT, arg('out', 'render/stills'));
const smoke = String(arg('smoke', '0')) === '1';
fs.mkdirSync(out, { recursive: true });

console.log(`[still] free RAM ${freeMB()} MB | gl=${GL} quality=${quality} canvasScale=${renderScale}`);
const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/remotion-compositor/index.js'), publicDir: path.join(ROOT, 'assets') });
console.log(`[still] bundled in ${fmt((Date.now() - t0) / 1000)}`);
const chromiumOptions = { gl: GL };
const browser = await openBrowser('chrome', { browserExecutable: EDGE, chromiumOptions, chromeMode: 'chrome-for-testing' });
const captions = String(arg('captions', '1')) === '1';
const inputProps = { quality, renderScale, smoke, captions };
const composition = await selectComposition({ serveUrl, id: 'Demo', inputProps, puppeteerInstance: browser });
for (const f of frames) {
  const t = Date.now();
  await renderStill({ composition, serveUrl, frame: f, inputProps, output: path.join(out, `still_${String(f).padStart(3, '0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 92, puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 600000, logLevel: 'warn' });
  console.log(`[still] frame ${f} done in ${fmt((Date.now() - t) / 1000)} | free RAM ${freeMB()} MB`);
}
await browser.close({ silent: true });
console.log('[still] all done');
