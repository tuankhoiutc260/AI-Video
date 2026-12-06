// Full render, sequential and light on RAM:  node scripts/render.mjs [--quality final|preview] [--scale 1] [--smoke 1] [--frames 0-299]
//   progress -> render/progress.json (read it for a live view), frames -> render/frames, video -> output/DEMO_10S.mp4
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { renderFrames, selectComposition, openBrowser, makeCancelSignal } from '@remotion/renderer';
import { ROOT, EDGE, GL, arg, freeMB, fmt } from './common.mjs';
import { encode } from './encode.mjs';
import { PATHS, VIDEO } from '../config/scene.config.js';
import { kiemDuyet } from './phe-duyet.mjs';

const quality = arg('quality', 'final');
const renderScale = Number(arg('scale', 1));
const smoke = String(arg('smoke', '1')) === '1';
// Approval gate: HA-05N (character) + HA-05C (scene) must be approved and up to date. --bo-qua-duyet 1 skips it (the report must then say so).
if (String(arg('bo-qua-duyet', '0')) !== '1') {
  const p = kiemDuyet();
  if (p.length) { console.error('[render] blocked by approval gate:'); p.forEach((x) => console.error('  ' + x)); process.exit(3); }
} else console.warn('[render] WARNING: approval gate skipped');
const range = String(arg('frames', `0-${VIDEO.durationInFrames - 1}`)).split('-').map(Number);
const framesDir = path.resolve(ROOT, arg('out', PATHS.frames));
const progressFile = path.join(ROOT, 'render/progress.json');
fs.rmSync(framesDir, { recursive: true, force: true });
fs.mkdirSync(path.dirname(progressFile), { recursive: true });

if (freeMB() < 2000) console.warn(`[render] WARNING: only ${freeMB()} MB RAM free - close other apps for safety`);
const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/remotion-compositor/index.js'), publicDir: path.join(ROOT, 'assets') });
const chromiumOptions = { gl: GL };
const browser = await openBrowser('chrome', { browserExecutable: EDGE, chromiumOptions, chromeMode: 'chrome-for-testing' });
const captions = String(arg('captions', '1')) === '1';
const inputProps = { quality, renderScale, smoke, captions };
const composition = await selectComposition({ serveUrl, id: 'Demo', inputProps, puppeteerInstance: browser });
const { cancelSignal, cancel } = makeCancelSignal();
const guard = setInterval(() => { if (freeMB() < 350) { console.error(`[render] free RAM ${freeMB()} MB - aborting to protect the machine (re-run to start again)`); cancel(); } }, 5000);
const total = range[1] - range[0] + 1, tStart = Date.now();
let last = 0;
const onDone = (renderedFrames) => {
  if (renderedFrames === last) return; last = renderedFrames;
  const el = (Date.now() - tStart) / 1000, eta = (el / Math.max(1, renderedFrames)) * (total - renderedFrames);
  fs.writeFileSync(progressFile, JSON.stringify({ stage: 'render', renderedFrames, total, percent: +(100 * renderedFrames / total).toFixed(1), elapsed: fmt(el), eta: fmt(eta), freeRAM_MB: freeMB(), time: new Date().toISOString() }));
  if (renderedFrames % 10 === 0 || renderedFrames === total) console.log(`[render] ${renderedFrames}/${total} (${(100 * renderedFrames / total).toFixed(0)}%) | elapsed ${fmt(el)} | ETA ${fmt(eta)} | free RAM ${freeMB()} MB`);
};
await renderFrames({
  composition, serveUrl, inputProps, puppeteerInstance: browser, chromiumOptions, concurrency: 1,
  outputDir: framesDir, imageFormat: 'jpeg', jpegQuality: 95, frameRange: range,
  timeoutInMilliseconds: 600000, cancelSignal, logLevel: 'warn', onStart: () => {},
  onFrameUpdate: (renderedFrames) => onDone(renderedFrames),
});
clearInterval(guard); await browser.close({ silent: true });
console.log(`[render] frames done in ${fmt((Date.now() - t0) / 1000)}`);
fs.writeFileSync(progressFile, JSON.stringify({ stage: 'encode', percent: 100, time: new Date().toISOString() }));
if (range[0] === 0 && range[1] === VIDEO.durationInFrames - 1) encode(framesDir, PATHS.output);
fs.writeFileSync(progressFile, JSON.stringify({ stage: 'done', percent: 100, time: new Date().toISOString() }));
