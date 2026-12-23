import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://2027jichangtuijian.homes';
const HOST = '2027jichangtuijian.homes';
const KEY = process.env.INDEXNOW_KEY || 'a9f4c2e8b7d1403692e5f8a1c3d7b4e2';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;

const distDir = path.resolve('dist');
const sitemapFile = path.join(distDir, 'sitemap-0.xml');

if (!fs.existsSync(sitemapFile)) {
  console.error('Missing dist/sitemap-0.xml. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapFile, 'utf8');
const urlList = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

if (process.argv.includes('--dry-run') || !process.argv.includes('--submit')) {
  console.log(`IndexNow dry-run ready: ${urlList.length} URLs found.`);
  console.log(`Key location: ${KEY_LOCATION}`);
  console.log('Pass `--submit` when you are authorized to notify api.indexnow.org.');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow HTTP ${res.status} (${urlList.length} URLs submitted)`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
