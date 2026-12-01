const fs = require('fs');
const path = require('path');

const siteDataRaw = fs.readFileSync(path.join(__dirname, '../src/data/siteData.ts'), 'utf8');
const pages = JSON.parse(fs.readFileSync(path.join(__dirname, '../parsed_pages.json'), 'utf8'));

console.log('=== DETAILED ON-PAGE SEO & CONTENT STRUCTURE AUDIT ===\n');

// Check duplicate paragraphs across all pages
const paraMap = new Map();
pages.forEach(p => {
  const slug = p['URL Slug'];
  const html = p['Page Content (HTML)'] || '';
  const paras = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  paras.forEach(text => {
    if (text.length > 60) {
      if (!paraMap.has(text)) paraMap.set(text, []);
      paraMap.get(text).push(slug);
    }
  });
});

let dupParas = 0;
for (const [text, slugs] of paraMap.entries()) {
  if (slugs.length > 1) {
    dupParas++;
    console.log(`[DUPLICATE PARAGRAPH] (${slugs.length} pages: ${slugs.join(', ')}): "${text.slice(0, 80)}..."`);
  }
}
console.log(`Total duplicate paragraphs (>60 chars): ${dupParas}\n`);

// Check each page's H1, H2s, H3s, Title length, Desc length, Internal links, External links
pages.forEach((p, idx) => {
  const slug = p['URL Slug'];
  const seoTitle = p['SEO Title'].split('|')[0].trim();
  const desc = p['Meta Description'] || '';
  const html = p['Page Content (HTML)'] || '';
  const h1 = ([...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gi)][0] || [])[1] || 'MISSING';
  const h2s = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, ''));
  const h3s = [...html.matchAll(/<h3[^>]*>(.*?)<\/h3>/gi)].map(m => m[1].replace(/<[^>]+>/g, ''));
  const intLinks = [...html.matchAll(/<a[^>]*href=["'](\/[^"']*)["'][^>]*>(.*?)<\/a>/gi)].map(m => `${m[2]} -> ${m[1]}`);
  const extLinks = [...html.matchAll(/<a[^>]*href=["'](https?:\/\/[^"']*)["'][^>]*>(.*?)<\/a>/gi)].map(m => `${m[2]} -> ${m[1]}`);

  console.log(`[${idx + 1}] ${slug}`);
  console.log(`    Title (${seoTitle.length}c): ${seoTitle}`);
  console.log(`    Desc  (${desc.length}c): ${desc}`);
  console.log(`    H1: ${h1}`);
  console.log(`    H2s (${h2s.length}): ${h2s.join(' | ')}`);
  console.log(`    H3s (${h3s.length}): ${h3s.join(' | ')}`);
  console.log(`    Int Links (${intLinks.length}): ${intLinks.join(', ')}`);
  console.log(`    Ext Links (${extLinks.length}): ${extLinks.join(', ')}`);
});
