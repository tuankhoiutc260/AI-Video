import React from 'react';
import { Composition } from 'remotion';
import { VIDEO } from '../../config/scene.config.js';
import { Demo } from './Demo.jsx';

// All timing comes from config/scene.config.js. inputProps: quality 'preview'|'final', renderScale (canvas resolution factor), smoke (use Babylon overlay).
export const Root = () => (
  <Composition
    id="Demo"
    component={Demo}
    width={VIDEO.width}
    height={VIDEO.height}
    fps={VIDEO.fps}
    durationInFrames={VIDEO.durationInFrames}
    defaultProps={{ quality: 'final', renderScale: 1, smoke: true, captions: true }}
  />
);
