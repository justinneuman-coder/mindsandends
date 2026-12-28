// Renders static/favicon.svg to the PNG icon sizes. Needs Playwright and Chrome; run only when the mark changes.
// NODE_PATH=<path to node_modules with playwright> node tools/icons.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const svg = readFileSync('static/favicon.svg', 'utf8');
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const size of [512, 180, 64, 32, 16]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await p.screenshot({ path: size >= 64 ? `static/img/icon-${size}.png` : `/tmp/shots/icon-${size}.png`, omitBackground: true });
  await p.close();
}
await b.close();
