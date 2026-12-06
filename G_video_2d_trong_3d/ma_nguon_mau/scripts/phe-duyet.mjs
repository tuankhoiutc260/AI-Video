// Approval gate for HA-05N (character) and HA-05C (scene). See 00_nen_tang/04_giao_thuc_phe_duyet.md.
//   node scripts/phe-duyet.mjs kiem                                   -> status, exit 1 if a required approval is missing/stale
//   node scripts/phe-duyet.mjs ghi HA-05N approved --nguoi "<ten>" --ghi-chu "<ly do>"   (only AFTER the user approved in chat)
// An approval is bound to a hash: change the character PNGs / the scene entry / the timeline and it becomes stale.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { SCENES } from '../config/canh.js';
import { SCENE } from '../config/scene.config.js';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'config', 'phe_duyet.json');
const DECISIONS = ['approved', 'approved_with_exception'];
const sha = (parts) => { const h = crypto.createHash('sha256'); for (const p of parts) h.update(p); return h.digest('hex').slice(0, 16); };
const readIf = (f) => (fs.existsSync(f) ? fs.readFileSync(f) : Buffer.from(''));

export function hashes() {
  const dir = path.join(ROOT, 'assets', 'characters');
  const pngs = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort() : [];
  const scenes = path.join(ROOT, 'src', 'three-engine');
  const builder = SCENE.id === 'ga_tau' ? ['loco.js', 'station.js'].map((f) => path.join(scenes, f)) : [path.join(scenes, 'scenes', `${SCENE.id}.js`)];
  return {
    'HA-05N': pngs.length ? sha(pngs.flatMap((f) => [f, readIf(path.join(dir, f))])) : null,
    'HA-05C': sha([JSON.stringify(SCENES[SCENE.id] ?? {}), readIf(path.join(ROOT, 'config', 'timeline.active.js')), ...builder.map(readIf)]),
  };
}
const load = () => (fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {});

export function kiemDuyet() {
  const cur = hashes(), rec = load(), problems = [];
  for (const id of ['HA-05N', 'HA-05C']) {
    if (cur[id] === null) { problems.push(`${id}: no character PNGs in assets/characters`); continue; }
    const r = rec[id];
    if (!r) problems.push(`${id}: not approved yet`);
    else if (!DECISIONS.includes(r.decision)) problems.push(`${id}: decision is "${r.decision}"`);
    else if (r.hash !== cur[id]) problems.push(`${id}: STALE (content changed since approval on ${r.time}); ask the user to approve again`);
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, id, decision] = process.argv.slice(2);
  const opt = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : ''; };
  if (cmd === 'ghi') {
    if (!['HA-05N', 'HA-05C'].includes(id) || !['approved', 'approved_with_exception', 'changes_requested', 'rejected'].includes(decision)) { console.error('usage: ghi HA-05N|HA-05C approved|approved_with_exception|changes_requested|rejected --nguoi <ten> --ghi-chu <text>'); process.exit(2); }
    if (!opt('nguoi')) { console.error('--nguoi is required: record who approved (the user, in chat). The AI must never approve by itself.'); process.exit(2); }
    if (decision === 'approved_with_exception' && !opt('ghi-chu')) { console.error('approved_with_exception needs --ghi-chu (rule + reason)'); process.exit(2); }
    const rec = load(), h = hashes()[id];
    if (!h) { console.error('nothing to hash'); process.exit(2); }
    rec[id] = { decision, hash: h, by: opt('nguoi'), note: opt('ghi-chu'), time: new Date().toISOString() };
    fs.writeFileSync(FILE, JSON.stringify(rec, null, 1) + '\n'); console.log(`recorded ${id} ${decision}`);
  } else {
    const p = kiemDuyet(); console.log(p.length ? p.join('\n') : 'HA-05N and HA-05C approved and up to date'); process.exit(p.length ? 1 : 0);
  }
}
