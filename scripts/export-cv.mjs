#!/usr/bin/env node
/**
 * Renders the CV page to an A4 PDF and writes a JSON Resume file.
 *
 *   npm run build        → builds the site, then runs this
 *   npm run export:cv    → just this (needs an existing dist/)
 *
 * Output: dist/Jiaqi_Zhao_CV.pdf, dist/resume.json  (+ copies in ./exports)
 * Uses your installed Chrome/Chromium. Set CHROME_PATH if it isn't found.
 */
import { existsSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { preview } from 'vite';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const outDir = resolve(root, 'exports');

const candidates = [
  process.env.CHROME_PATH,
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));

if (!existsSync(dist)) {
  console.error('[export-cv] dist/ not found — run `npm run build:site` first.');
  process.exit(1);
}
if (!chrome) {
  console.warn('[export-cv] No Chrome/Chromium found (set CHROME_PATH). Skipping PDF — you can still use "Save as PDF" on /cv.html.');
  process.exit(0);
}

const { default: puppeteer } = await import('puppeteer-core');
const server = await preview({ root, preview: { port: 4179, strictPort: false, open: false }, logLevel: 'warn' });
const base = server.resolvedUrls?.local?.[0] ?? 'http://localhost:4179/';

// Chromium refuses to start if its temp socket path is too long (deep TMPDIRs)
const env = { ...process.env };
if (process.platform !== 'win32' && (env.TMPDIR ?? '').length > 40) env.TMPDIR = '/tmp';

let browser;
try {
  browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'], env });
} catch (err) {
  console.warn(`[export-cv] Could not start Chrome (${err.message.split('\n')[0]}). Skipping PDF — use "Save as PDF" on /cv.html instead.`);
  await new Promise((r) => server.httpServer.close(r));
  process.exit(0);
}
try {
  const page = await browser.newPage();
  await page.goto(new URL('cv.html', base).href, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  const name = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim() ?? 'CV');
  const file = `${name.replace(/\s+/g, '_')}_CV.pdf`;
  const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
  const resume = await page.evaluate(() => window.__resume);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(dist, file), pdf);
  writeFileSync(resolve(dist, 'resume.json'), JSON.stringify(resume, null, 2));
  copyFileSync(resolve(dist, file), resolve(outDir, file));
  copyFileSync(resolve(dist, 'resume.json'), resolve(outDir, 'resume.json'));
  console.log(`[export-cv] wrote dist/${file}, dist/resume.json (copies in exports/)`);
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
}
