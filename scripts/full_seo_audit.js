const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const pages = JSON.parse(fs.readFileSync(path.join(__dirname, '../parsed_pages.json'), 'utf8'));

const validSlugs = new Set(['/', '/blog/']);
pages.forEach(p => {
  let s = p['URL Slug'].trim();
  if (!s.startsWith('/')) s = '/' + s;
  if (!s.endsWith('/')) s = s + '/';
  validSlugs.add(s);
});

console.log('=== 1. CONTENT, HEADINGS & LINK AUDIT ===');
let brokenInternal = [];
let redirectInternal = [];
let hardcodedWrongDomain = [];
let externalLinks = new Map();
let wordCounts = [];
let missingAnchorsInHtml = [];

pages.forEach(p => {
  const slug = p['URL Slug'];
  const html = p['Page Content (HTML)'] || '';
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text.split(' ').filter(Boolean).length;
  wordCounts.push({ slug, words });

  const h1s = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gi)].map(m => m[1]);
  const h2s = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)].map(m => m[1]);
  const h3s = [...html.matchAll(/<h3[^>]*>(.*?)<\/h3>/gi)].map(m => m[1]);

  if (h1s.length !== 1) console.log(`[H1 ISSUE] ${slug}: ${h1s.length} H1s`);
  if (h2s.length === 0) console.log(`[NO H2] ${slug}`);

  // Check heading order (e.g., H3 before H2)
  const allHeadings = [...html.matchAll(/<(h[1-6])[^>]*>(.*?)<\/\1>/gi)].map(m => ({ tag: m[1].toLowerCase(), text: m[2].replace(/<[^>]+>/g, '') }));
  for (let i = 1; i < allHeadings.length; i++) {
    const prev = parseInt(allHeadings[i - 1].tag[1], 10);
    const curr = parseInt(allHeadings[i].tag[1], 10);
    if (curr > prev + 1) {
      console.log(`[HEADING SKIP] ${slug}: ${allHeadings[i - 1].tag} -> ${allHeadings[i].tag} ("${allHeadings[i].text}")`);
    }
  }

  // Check links in HTML
  const linkRegex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi;
  let m;
  const foundHrefs = [];
  while ((m = linkRegex.exec(html)) !== null) {
    const href = m[1];
    const anchor = m[2].replace(/<[^>]+>/g, '');
    foundHrefs.push(href);

    if (href.includes('brookconcrete')) {
      hardcodedWrongDomain.push({ from: slug, href, anchor });
    }

    if (href.startsWith('/') || href.includes('concretecontractordunwoody.site') || href.includes('brookconcrete')) {
      let pathOnly = href.replace(/^https?:\/\/[^\/]+/, '');
      if (pathOnly === '') pathOnly = '/';
      if (!pathOnly.endsWith('/')) {
        redirectInternal.push({ from: slug, href, anchor });
      }
      const norm = pathOnly.endsWith('/') ? pathOnly : pathOnly + '/';
      if (!validSlugs.has(norm)) {
        brokenInternal.push({ from: slug, href, anchor });
      }
    } else if (href.startsWith('http')) {
      if (!externalLinks.has(href)) externalLinks.set(href, []);
      externalLinks.get(href).push(slug);
    }
  }

  // Check if spreadsheet Internal Anchor 1/2/3 or External Anchor are missing from HTML
  ['1', '2', '3'].forEach(num => {
    const aUrl = p[`Internal Anchor ${num} URL`];
    if (aUrl && !html.includes(aUrl) && !html.includes(aUrl.replace(/\/$/, ''))) {
      missingAnchorsInHtml.push({ slug, type: `Internal ${num}`, url: aUrl, text: p[`Internal Anchor ${num} Text`] });
    }
  });
  if (p['External Anchor URL'] && !html.includes(p['External Anchor URL'])) {
    missingAnchorsInHtml.push({ slug, type: 'External', url: p['External Anchor URL'], text: p['External Anchor Text'] });
  }
});

wordCounts.sort((a, b) => a.words - b.words);
console.log('Lowest 10 word counts:', wordCounts.slice(0, 10));
console.log('Highest 5 word counts:', wordCounts.slice(-5));
console.log('Broken internal links in HTML:', brokenInternal);
console.log('Wrong domain links in HTML:', hardcodedWrongDomain);
console.log('Redirecting internal links (no trailing slash):', redirectInternal.length, redirectInternal.slice(0, 10));
console.log('Missing spreadsheet anchors from HTML:', missingAnchorsInHtml.length, missingAnchorsInHtml.slice(0, 10));
console.log('External links found:', [...externalLinks.entries()].map(([u, s]) => `${u} (${s.length} pages)`));

// Check public/images sizes
console.log('\n=== 2. IMAGE ASSET AUDIT ===');
const imgDir = path.join(__dirname, '../public/images');
const imgs = fs.readdirSync(imgDir);
imgs.forEach(f => {
  const stat = fs.statSync(path.join(imgDir, f));
  console.log(`${f}: ${(stat.size / 1024).toFixed(1)} KB`);
});

// Check compiled HTML in .next/server/app for SEO issues
console.log('\n=== 3. COMPILED HTML (.next/server/app) AUDIT ===');
function walkHtml(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) walkHtml(full, fileList);
    else if (f.endsWith('.html')) fileList.push(full);
  }
  return fileList;
}

const htmlFiles = walkHtml(path.join(__dirname, '../.next/server/app'));
console.log(`Found ${htmlFiles.length} compiled HTML files`);

htmlFiles.forEach(file => {
  const rel = path.relative(path.join(__dirname, '../.next/server/app'), file);
  if (rel.includes('_not-found')) return;
  const html = fs.readFileSync(file, 'utf8');
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const imgWithoutAlt = [...html.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/gi)];
  const emptyAlt = [...html.matchAll(/<img\b[^>]*\balt=["']\s*["'][^>]*>/gi)];
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
  const canonMatch = html.match(/<link rel="canonical" href="([^"]*)"/i);

  if (h1Matches.length !== 1) {
    console.log(`[COMPILED H1 != 1] ${rel}: count=${h1Matches.length}`);
  }
  if (imgWithoutAlt.length > 0 || emptyAlt.length > 0) {
    console.log(`[IMG ALT ISSUE] ${rel}: missing=${imgWithoutAlt.length}, empty=${emptyAlt.length}`);
  }
  if (!titleMatch || !descMatch || !canonMatch) {
    console.log(`[META MISSING] ${rel}: title=${!!titleMatch}, desc=${!!descMatch}, canonical=${!!canonMatch}`);
  }
});
