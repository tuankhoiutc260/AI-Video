import { Config } from '@remotion/cli/config';

// Resource-friendly defaults for an i7-8565U laptop: one tab, JPEG frames, no GPU assumptions beyond WebGL.
Config.setPublicDir('assets');
Config.setConcurrency(1);
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
Config.setBrowserExecutable('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe');
Config.setChromiumOpenGlRenderer(process.env.GL || 'angle');
Config.setDelayRenderTimeoutInMilliseconds(600000);
