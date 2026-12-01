const fs = require('fs');
const path = require('path');
const pages = JSON.parse(fs.readFileSync(path.join(__dirname, '../parsed_pages.json'), 'utf8'));

const blockMap = new Map();
pages.forEach(p => {
  const slug = p['URL Slug'];
  const html = p['Page Content (HTML)'] || '';
  const blocks = [...html.matchAll(/<(p|li)[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => ({
    tag: m[1],
    text: m[2].replace(/<[^>]+>/g, '').trim()
  }));
  blocks.forEach(b => {
    if (b.text.length > 45) {
      if (!blockMap.has(b.text)) blockMap.set(b.text, []);
      blockMap.get(b.text).push(slug);
    }
  });
});

let count = 0;
for (const [text, slugs] of blockMap.entries()) {
  if (slugs.length > 1) {
    count++;
    console.log(`[DUP ${count} x${slugs.length}] (${slugs.join(', ')}): "${text.slice(0, 95)}..."`);
  }
}
console.log('Total duplicated blocks (>45 chars):', count);
