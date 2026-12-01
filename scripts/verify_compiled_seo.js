const fs = require('fs');
const path = require('path');

function walkHtml(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) walkHtml(full, fileList);
    else if (f.endsWith('.html')) fileList.push(full);
  }
  return fileList;
}

const appDir = path.join(__dirname, '../.next/server/app');
const htmlFiles = walkHtml(appDir).filter(f => !f.includes('_not-found'));

const titles = new Map();
const descs = new Map();
const validPaths = new Set(['/']);
htmlFiles.forEach(f => {
  const rel = path.relative(appDir, f).replace(/\\/g, '/').replace(/\.html$/, '');
  if (rel === 'index') validPaths.add('/');
  else validPaths.add(`/${rel}/`);
});

let errors = [];

htmlFiles.forEach(file => {
  const rel = path.relative(appDir, file).replace(/\\/g, '/');
  const expectedPath = rel === 'index.html' ? '/' : `/${rel.replace(/\.html$/, '')}/`;
  const expectedCanonical = `https://www.concretecontractordunwoody.site${expectedPath}`;
  const html = fs.readFileSync(file, 'utf8');

  // 1. Title & Description uniqueness
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
  const canonMatch = html.match(/<link rel="canonical" href="([^"]*)"/i);

  const title = titleMatch ? titleMatch[1] : '';
  const desc = descMatch ? descMatch[1] : '';
  const canon = canonMatch ? canonMatch[1] : '';

  if (!title) errors.push(`[MISSING TITLE] ${expectedPath}`);
  if (titles.has(title)) errors.push(`[DUP TITLE] "${title}" on ${titles.get(title)} & ${expectedPath}`);
  titles.set(title, expectedPath);

  if (!desc) errors.push(`[MISSING DESC] ${expectedPath}`);
  if (descs.has(desc)) errors.push(`[DUP DESC] "${desc}" on ${descs.get(desc)} & ${expectedPath}`);
  descs.set(desc, expectedPath);

  // 2. Self-referencing canonical
  if (canon !== expectedCanonical) {
    errors.push(`[CANONICAL MISMATCH] ${expectedPath}: expected ${expectedCanonical}, got ${canon}`);
  }

  // 3. Noindex check
  if (/noindex/i.test(html)) {
    errors.push(`[NOINDEX FOUND] ${expectedPath}`);
  }

  // 4. H1 count
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1s.length !== 1) {
    errors.push(`[H1 COUNT=${h1s.length}] ${expectedPath}`);
  }

  // 5. Image alt check (non-decorative images must have non-empty alt; decorative svg watermarks have alt="")
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]);
  imgs.forEach(imgTag => {
    if (!/\balt=/i.test(imgTag)) {
      errors.push(`[IMG MISSING ALT ATTR] ${expectedPath}: ${imgTag}`);
    } else if (/alt=""/i.test(imgTag) && !imgTag.includes('.svg')) {
      errors.push(`[CONTENT IMG EMPTY ALT] ${expectedPath}: ${imgTag}`);
    }
  });

  // 6. Internal link check
  const hrefs = [...html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/gi)].map(m => m[1]);
  hrefs.forEach(href => {
    if (!validPaths.has(href)) {
      errors.push(`[BROKEN/NON-CANONICAL INTERNAL LINK] ${expectedPath} -> ${href}`);
    }
  });

  // 7. JSON-LD schema validation
  const ldScripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  if (ldScripts.length === 0) {
    errors.push(`[NO JSON-LD] ${expectedPath}`);
  }
  ldScripts.forEach(raw => {
    try {
      const parsed = JSON.parse(raw);
      if (raw.includes('aggregateRating') || raw.includes('"Review"')) {
        errors.push(`[FAKE RATING IN SCHEMA] ${expectedPath}`);
      }
    } catch (e) {
      errors.push(`[INVALID JSON-LD] ${expectedPath}: ${e.message}`);
    }
  });
});

console.log(`Verified ${htmlFiles.length} compiled pages.`);
console.log(`Unique Titles: ${titles.size}/${htmlFiles.length}`);
console.log(`Unique Descriptions: ${descs.size}/${htmlFiles.length}`);
console.log(`Errors found: ${errors.length}`);
if (errors.length > 0) {
  errors.forEach(e => console.log('  ERROR:', e));
  process.exit(1);
} else {
  console.log('ALL PRE-DEPLOY SEO CHECKS PASSED 100%!');
}
