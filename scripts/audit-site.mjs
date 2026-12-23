import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');

function walk(dir, ext) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, ext));
    } else if (!ext || entry.name.endsWith(ext)) {
      results.push(full);
    }
  }
  return results;
}

function effectiveCharCount(mdContent) {
  const withoutFrontmatter = mdContent.replace(/^---[\s\S]*?---/, '');
  const withoutCode = withoutFrontmatter.replace(/```[\s\S]*?```/g, '');
  const withoutTables = withoutCode.replace(/^\|.*\|$/gm, '');
  const withoutLinks = withoutTables.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const cleaned = withoutLinks.replace(/[#>*`_\-\[\]\(\)!|]/g, '').replace(/\s+/g, '');
  return cleaned.length;
}

function parseFrontmatter(mdContent) {
  const match = mdContent.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (m) {
      fm[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
    }
  }
  return fm;
}

const report = {
  timestamp: new Date().toISOString(),
  pages: { totalHtml: 0, missingTitle: [], missingDesc: [], missingH1: [], duplicateTitles: [], duplicateDescs: [], missingCanonical: [], missingOg: [], missingJsonLd: [], missingAlt: [], missingViewport: [] },
  articles: { total: 0, totalEffectiveChars: 0, byType: { pillar: 0, 'deep-guide': 0, 'qa-article': 0 }, underTarget: [], duplicateSlugs: [], duplicateTitles: [], details: [] },
  keywords: { total: 0, missingTargets: [] },
  brands: { count: 0, packagesCount: 0 },
  internalLinks: { checked: 0, broken: [] },
  sponsoredLinks: { checked: 0, invalidRel: [] },
  pagefind: { ready: fs.existsSync(path.join(DIST, 'pagefind', 'pagefind.js')) },
  sitemap: { ready: fs.existsSync(path.join(DIST, 'sitemap-index.xml')) },
  rss: { ready: fs.existsSync(path.join(DIST, 'rss.xml')) },
  indexNow: { ready: fs.existsSync(path.join(DIST, 'a9f4c2e8b7d1403692e5f8a1c3d7b4e2.txt')) },
  mobileCss: { hasViewport: true, hasOverflowClip: false, hasReducedMotion: false, hasTableWrap: false },
};

// 1. Audit articles
const articleFiles = walk(ARTICLES_DIR, '.md');
report.articles.total = articleFiles.length;
const seenArticleSlugs = new Set();
const seenArticleTitles = new Set();

const thresholds = { pillar: 7800, 'deep-guide': 4800, 'qa-article': 4800 };

for (const file of articleFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const fm = parseFrontmatter(content);
  const chars = effectiveCharCount(content);
  report.articles.totalEffectiveChars += chars;
  const type = fm.articleType || 'qa-article';
  if (report.articles.byType[type] !== undefined) report.articles.byType[type]++;

  if (seenArticleSlugs.has(fm.slug)) report.articles.duplicateSlugs.push(fm.slug);
  seenArticleSlugs.add(fm.slug);

  if (seenArticleTitles.has(fm.title)) report.articles.duplicateTitles.push(fm.title);
  seenArticleTitles.add(fm.title);

  const minChars = thresholds[type] ?? 2800;
  if (chars < minChars) {
    report.articles.underTarget.push({ file: path.relative(ROOT, file), type, chars, minChars });
  }
  report.articles.details.push({
    file: path.relative(ROOT, file),
    section: fm.section,
    slug: fm.slug,
    type,
    chars,
  });
}

// 2. Audit built HTML pages
const htmlFiles = walk(DIST, '.html');
report.pages.totalHtml = htmlFiles.length;
const titleMap = new Map();
const descMap = new Map();

for (const file of htmlFiles) {
  const rel = '/' + path.relative(DIST, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const ogMatch = html.match(/<meta\s+property="og:title"/i);
  const jsonLdMatch = html.match(/application\/ld\+json/i);
  const viewportMatch = html.match(/<meta\s+name="viewport"/i);

  if (!titleMatch || !titleMatch[1].trim()) report.pages.missingTitle.push(rel);
  else {
    const t = titleMatch[1].trim();
    if (titleMap.has(t)) report.pages.duplicateTitles.push({ title: t, pages: [titleMap.get(t), rel] });
    else titleMap.set(t, rel);
  }

  if (!descMatch || !descMatch[1].trim()) report.pages.missingDesc.push(rel);
  else {
    const d = descMatch[1].trim();
    if (descMap.has(d)) report.pages.duplicateDescs.push({ desc: d.slice(0, 40), pages: [descMap.get(d), rel] });
    else descMap.set(d, rel);
  }

  if (h1Matches.length !== 1) report.pages.missingH1.push({ page: rel, h1Count: h1Matches.length });
  if (!canonicalMatch) report.pages.missingCanonical.push(rel);
  if (!ogMatch) report.pages.missingOg.push(rel);
  if (!jsonLdMatch) report.pages.missingJsonLd.push(rel);
  if (!viewportMatch) {
    report.pages.missingViewport.push(rel);
    report.mobileCss.hasViewport = false;
  }

  // Image alt check
  for (const imgTag of html.match(/<img\b[^>]*>/gi) || []) {
    if (!/\balt="[^"]+"/i.test(imgTag)) {
      report.pages.missingAlt.push({ page: rel, tag: imgTag.slice(0, 80) });
    }
  }

  // Internal link check
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/gi)) {
    const target = m[1];
    if (target.startsWith('/pagefind/') || target.startsWith('/images/') || target === '/favicon.svg' || target === '/rss.xml' || target === '/sitemap-index.xml') {
      continue;
    }
    report.internalLinks.checked++;
    const asDir = path.join(DIST, target, 'index.html');
    const asFile = path.join(DIST, target);
    if (!fs.existsSync(asDir) && !fs.existsSync(asFile)) {
      report.internalLinks.broken.push({ from: rel, to: target });
    }
  }

  // Sponsored links check
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
    const tag = m[0];
    report.sponsoredLinks.checked++;
    if (!/rel="[^"]*nofollow[^"]*sponsored[^"]*noopener[^"]*"/i.test(tag)) {
      report.sponsoredLinks.invalidRel.push({ page: rel, tag: tag.slice(0, 100) });
    }
  }
}

// 3. Keyword target audit
const kwSrc = fs.readFileSync(path.join(ROOT, 'src', 'data', 'keywords.ts'), 'utf8');
const kwTargets = Array.from(kwSrc.matchAll(/targetUrl:\s*'([^']+)'/g)).map((m) => m[1]);
report.keywords.total = kwTargets.length;
for (const url of kwTargets) {
  const targetHtml = url === '/' ? path.join(DIST, 'index.html') : path.join(DIST, url.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(targetHtml)) {
    report.keywords.missingTargets.push(url);
  }
}

// 4. Brand & package audit
const brandSrc = fs.readFileSync(path.join(ROOT, 'src', 'data', 'brands', 'index.ts'), 'utf8');
const brandIds = Array.from(brandSrc.matchAll(/id:\s*'([^']+)'/g)).map((m) => m[1]);
const pkgSrc = fs.readFileSync(path.join(ROOT, 'src', 'data', 'packages', 'index.ts'), 'utf8');
const pkgIds = Array.from(pkgSrc.matchAll(/id:\s*'([^']+)'/g)).map((m) => m[1]);
report.brands.count = brandIds.length;
report.brands.packagesCount = pkgIds.length;

// 5. CSS mobile check
const cssSrc = fs.readFileSync(path.join(ROOT, 'src', 'styles', 'global.css'), 'utf8');
report.mobileCss.hasOverflowClip = cssSrc.includes('overflow-x: clip');
report.mobileCss.hasReducedMotion = cssSrc.includes('prefers-reduced-motion');
report.mobileCss.hasTableWrap = cssSrc.includes('.table-wrap');

fs.writeFileSync(path.join(ROOT, 'audit-summary.json'), JSON.stringify(report, null, 2), 'utf8');

console.log('=== AIRPORT EXPERIENCE JOURNAL AUDIT SUMMARY ===');
console.log(`Built HTML pages: ${report.pages.totalHtml}`);
console.log(`Articles: ${report.articles.total} (Effective total chars: ${report.articles.totalEffectiveChars.toLocaleString('zh-CN')})`);
console.log(`By type:`, report.articles.byType);
console.log(`Under target word count: ${report.articles.underTarget.length}`);
console.log(`Keywords mapped: ${report.keywords.total} | Missing targets: ${report.keywords.missingTargets.length}`);
console.log(`Brands: ${report.brands.count} | Packages: ${report.brands.packagesCount}`);
console.log(`Internal links checked: ${report.internalLinks.checked} | Broken: ${report.internalLinks.broken.length}`);
console.log(`SEO issues -> missingTitle:${report.pages.missingTitle.length}, dupTitle:${report.pages.duplicateTitles.length}, missingDesc:${report.pages.missingDesc.length}, h1Issues:${report.pages.missingH1.length}, missingAlt:${report.pages.missingAlt.length}`);
console.log(`Pagefind: ${report.pagefind.ready} | Sitemap: ${report.sitemap.ready} | RSS: ${report.rss.ready} | IndexNow: ${report.indexNow.ready}`);

const hasCriticalError =
  report.pages.missingTitle.length > 0 ||
  report.pages.duplicateTitles.length > 0 ||
  report.pages.missingDesc.length > 0 ||
  report.pages.missingH1.length > 0 ||
  report.keywords.missingTargets.length > 0 ||
  report.internalLinks.broken.length > 0 ||
  !report.pagefind.ready ||
  !report.sitemap.ready;

if (hasCriticalError) {
  console.error('Audit found critical issues! Inspect audit-summary.json.');
  process.exit(1);
}
console.log('All critical SEO, link, keyword, Pagefind, and sitemap audits PASSED.');
