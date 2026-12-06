import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const EDGE = process.env.BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
export const GL = process.env.GL || 'angle';           // 'angle' = D3D11 GPU, 'swiftshader' = pure CPU (slow but TDR-proof)
export const arg = (name, def) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? def : (process.argv[i + 1] ?? true); };
export const freeMB = () => Math.round(os.freemem() / 1048576);
export const fmt = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return `${h ? h + 'h ' : ''}${m}m ${s % 60}s`; };
