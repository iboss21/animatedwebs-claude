#!/usr/bin/env node
// motionshot: screenshots a page at scroll checkpoints on a desktop and a phone and writes a report of what is wrong.
// Part of the AnimatedWebs plugin for Claude Code. Needs Playwright once per project:
//   npm i -D playwright && npx playwright install chromium
// Usage:
//   node motionshot.mjs <file.html | http(s)://url> [--out shots] [--wait 900] [--chrome /path/to/chrome]
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const target = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1]?.startsWith('--') !== true);
if (!target) { console.error('usage: node motionshot.mjs <file.html | url> [--out shots] [--wait 900]'); process.exit(2); }

const out = resolve(opt('out', 'shots'));
const wait = Number(opt('wait', 900));
const url = /^https?:\/\//.test(target) ? target : pathToFileURL(resolve(target)).href;
mkdirSync(out, { recursive: true });

let chromium;
try { ({ chromium } = await import('playwright')); }
catch { try { ({ chromium } = await import('playwright-core')); } catch { console.error('Playwright is missing: npm i -D playwright && npx playwright install chromium'); process.exit(2); } }

const VIEWPORTS = [
  { name: 'desktop', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: 'phone', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];
const CHECKPOINTS = [0, 0.25, 0.5, 0.75, 1];
const CDN = /(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|esm\.sh|ga\.jspm\.io|cdn\.skypack\.dev)$/;

const browser = await chromium.launch({
  executablePath: opt('chrome', process.env.CHROME_PATH) || undefined,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const report = { url, at: new Date().toISOString(), runs: [] };

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext(vp);
  const page = await ctx.newPage();
  const run = { viewport: vp.name, consoleErrors: [], pageErrors: [], failedRequests: [], hotlinked: [], shots: [], problems: [] };
  page.on('console', (m) => m.type() === 'error' && run.consoleErrors.push(m.text().slice(0, 240)));
  page.on('pageerror', (e) => run.pageErrors.push(String(e.message).slice(0, 240)));
  page.on('requestfailed', (r) => run.failedRequests.push(`${r.failure()?.errorText ?? 'failed'} ${r.url().slice(0, 160)}`));
  page.on('response', (r) => {
    if (r.status() >= 400) run.failedRequests.push(`${r.status()} ${r.url().slice(0, 160)}`);
    try {
      const host = new URL(r.url()).host, pageHost = new URL(url).host;
      const type = r.request().resourceType();
      if (host && host !== pageHost && ['image', 'media', 'font'].includes(type) && !CDN.test(host)) run.hotlinked.push(r.url().slice(0, 160));
    } catch { /* data: and blob: urls */ }
  });

  await page.goto(url, { waitUntil: 'load', timeout: 60000 }).catch((e) => run.pageErrors.push(`navigation: ${e.message.slice(0, 160)}`));
  await page.waitForTimeout(1500);

  const info = await page.evaluate(async () => {
    await document.fonts.ready;
    const fams = new Set();
    for (const el of document.querySelectorAll('h1,h2,h3,p,a,button,body')) {
      const f = getComputedStyle(el).fontFamily.split(',')[0].trim().replace(/["']/g, '');
      if (f && !/^(system-ui|sans-serif|serif|monospace|-apple-system|inherit|ui-)/i.test(f)) fams.add(f);
    }
    // A family counts as loaded when any of its faces loaded (pages often load only the weights they use).
    const loaded = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')));
    const declared = new Set([...document.fonts].map((f) => f.family.replace(/["']/g, '')));
    const missing = [...fams].filter((f) => declared.has(f) ? !loaded.has(f) : !document.fonts.check(`16px "${f}"`));
    return {
      scrollHeight: document.documentElement.scrollHeight,
      innerHeight,
      sideways: document.documentElement.scrollWidth > innerWidth + 1,
      sidewaysBy: document.documentElement.scrollWidth - innerWidth,
      missingFonts: missing,
      reducedMotionCSS: [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((r) => /prefers-reduced-motion/.test(r.cssText)); } catch { return false; } }) || /prefers-reduced-motion/.test(document.documentElement.innerHTML),
      canvases: document.querySelectorAll('canvas').length,
    };
  });
  run.info = info;

  const max = Math.max(0, info.scrollHeight - info.innerHeight);
  let prevHash = null, prevAt = null;
  for (const at of CHECKPOINTS) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(max * at));
    await page.waitForTimeout(wait);
    const file = `${vp.name}-${String(Math.round(at * 100)).padStart(3, '0')}.png`;
    const buf = await page.screenshot({ path: `${out}/${file}` });
    const hash = createHash('sha1').update(buf).digest('hex');
    run.shots.push({ at, file });
    if (prevHash && hash === prevHash && max > 0) run.problems.push(`Nothing changed on screen between ${Math.round(prevAt * 100)}% and ${Math.round(at * 100)}% scroll: a pinned stage may have stopped moving, or the page is blank there.`);
    prevHash = hash; prevAt = at;
  }

  if (run.pageErrors.length) run.problems.push(`${run.pageErrors.length} uncaught script error(s).`);
  if (run.consoleErrors.length) run.problems.push(`${run.consoleErrors.length} console error(s).`);
  if (run.failedRequests.length) run.problems.push(`${run.failedRequests.length} failed request(s).`);
  if (info.sideways) run.problems.push(`The page scrolls sideways by ${info.sidewaysBy}px.`);
  if (info.missingFonts.length) run.problems.push(`Fonts not loaded, falling back: ${info.missingFonts.join(', ')}.`);
  if (run.hotlinked.length) run.problems.push(`${run.hotlinked.length} image, video or font file(s) hotlinked from another site: download them into the project.`);
  if (!info.reducedMotionCSS) run.problems.push('No prefers-reduced-motion handling found.');
  if (max === 0 && vp.name === 'desktop') run.problems.push('The page does not scroll on a desktop: checkpoints are all the first screen.');
  report.runs.push(run);
  await ctx.close();
}
await browser.close();

writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 2));
const lines = [`# motionshot report`, ``, `${url}`, ``];
for (const r of report.runs) {
  lines.push(`## ${r.viewport}`, '', r.problems.length ? r.problems.map((p) => `- ${p}`).join('\n') : '- No problems found.', '');
  for (const k of ['pageErrors', 'consoleErrors', 'failedRequests', 'hotlinked']) if (r[k].length) lines.push(`${k}:`, ...r[k].slice(0, 10).map((x) => `  - ${x}`), '');
  lines.push(`Screenshots: ${r.shots.map((s) => s.file).join(', ')}`, '');
}
writeFileSync(`${out}/report.md`, lines.join('\n'));
const total = report.runs.reduce((n, r) => n + r.problems.length, 0);
console.log(lines.join('\n'));
process.exit(total ? 1 : 0);
