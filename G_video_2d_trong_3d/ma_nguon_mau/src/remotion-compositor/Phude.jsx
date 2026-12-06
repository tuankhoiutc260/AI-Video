import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CAPTIONS, VIDEO } from '../../config/scene.config.js';

// Caption style from the channel analysis (C12/D02): white, thick black outline, light shadow, centred, vertical centre at ~70% height,
// 1-2 words per group, one fixed style for the whole video (no keyword colouring). Pixel sizes are test settings (UNVERIFIED).
export const CAPTION_STYLE = { fontSize: 118, stroke: 16, centerY: 0.70 };

export const Phude = () => {
  const f = useCurrentFrame();
  const c = CAPTIONS.find((x) => f >= x.from && f <= x.to);
  if (!c) return null;
  const s = CAPTION_STYLE, pop = Math.min(1, (f - c.from + 1) / 3);          // 3-frame pop-in, the style itself never changes
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: VIDEO.height * s.centerY, transform: `translateY(-50%) scale(${0.9 + 0.1 * pop})`, textAlign: 'center', padding: '0 60px' }}>
        <span style={{ fontFamily: '"Arial Black", Impact, "Segoe UI Black", sans-serif', fontWeight: 900, fontSize: s.fontSize, lineHeight: 1.05, color: '#fff', WebkitTextStroke: `${s.stroke}px #000`, paintOrder: 'stroke fill', textShadow: '0 8px 14px rgba(0,0,0,0.45)', letterSpacing: 1 }}>{c.text}</span>
      </div>
    </AbsoluteFill>
  );
};
