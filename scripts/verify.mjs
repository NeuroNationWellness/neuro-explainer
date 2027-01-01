import { chromium } from 'playwright';
import fs from 'fs';

const out = '/opt/cursor/artifacts';
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync('/tmp/neuro-shots', { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle', timeout: 90000 });
await page.waitForFunction(() => {
  const el = document.getElementById('load-status');
  return el && el.hidden;
}, { timeout: 90000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: '/tmp/neuro-shots/main_view.png' });
await page.screenshot({ path: `${out}/main_view.png` });

await page.click('[data-view="brain"]');
await page.waitForTimeout(600);
await page.screenshot({ path: '/tmp/neuro-shots/brain_view.png' });

await page.getByRole('button', { name: 'Why do my feet freeze in doorways?' }).click();
await page.waitForTimeout(1500);
await page.screenshot({ path: '/tmp/neuro-shots/scene_freeze.png' });

await page.click('#btn-record');
await page.check('input[name="bg"][value="dark"]');
await page.click('#record-form button[type="submit"]');
await page.waitForTimeout(1200);
await page.screenshot({ path: '/tmp/neuro-shots/recording_mode.png' });
await page.screenshot({ path: `${out}/recording_mode.png` });

const bodyText = await page.locator('body').innerText();
const banned = ['therapy', 'patient', 'cure', 'reverse', 'gentle'];
const hits = banned.filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(bodyText));
console.log(JSON.stringify({
  errors,
  hits,
  title: await page.locator('#record-title').textContent(),
  recording: await page.locator('body').evaluate((el) => el.classList.contains('recording')),
}, null, 2));
await browser.close();
if (errors.length || hits.length) process.exit(2);
