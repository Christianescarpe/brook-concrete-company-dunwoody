const https = require('https');

function fetchUrl(url, extraHeaders = {}) {
  return new Promise((resolve) => {
    const start = Date.now();
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', ...extraHeaders } }, (res) => {
      let data = '';
      res.on('data', chunk => (data += chunk));
      res.on('end', () => {
        resolve({
          url,
          status: res.statusCode,
          headers: res.headers,
          body: data,
          ms: Date.now() - start,
        });
      });
    }).on('error', (err) => resolve({ url, status: 0, error: err.message, body: '', headers: {}, ms: Date.now() - start }));
  });
}

(async () => {
  console.log('=== 1. LIVE ROBOTS.TXT & SITEMAP.XML VERIFICATION ===');
  const robotsRes = await fetchUrl('https://www.concretecontractordunwoody.site/robots.txt');
  console.log(`robots.txt -> HTTP ${robotsRes.status} (${robotsRes.headers['content-type']}) in ${robotsRes.ms}ms`);
  console.log(robotsRes.body.trim());

  const sitemapRes = await fetchUrl('https://www.concretecontractordunwoody.site/sitemap.xml');
  console.log(`\nsitemap.xml -> HTTP ${sitemapRes.status} (${sitemapRes.headers['content-type']}) in ${sitemapRes.ms}ms`);
  const urls = [...sitemapRes.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  console.log(`Total URLs in live sitemap.xml: ${urls.length}`);

  const sitemapIdxRes = await fetchUrl('https://www.concretecontractordunwoody.site/sitemap_index.xml');
  console.log(`sitemap_index.xml -> HTTP ${sitemapIdxRes.status} (${sitemapIdxRes.headers['content-type']})`);

  // Test Next.js Image Optimization endpoint (AVIF negotiation)
  const imgOptRes = await fetchUrl(
    'https://www.concretecontractordunwoody.site/_next/image/?url=%2Fimages%2Fhero-1.webp&w=640&q=75',
    { Accept: 'image/avif,image/webp,*/*' }
  );
  console.log(`Next.js Image Optimization -> HTTP ${imgOptRes.status} (${imgOptRes.headers['content-type']}, ${imgOptRes.body.length} bytes)`);

  console.log('\n=== 2. LIVE CRAWL OF ALL 37 PRODUCTION PAGES ===');
  const titles = new Set();
  const descs = new Set();
  const urlSet = new Set(urls);
  let passed = 0;
  let totalMs = 0;
  let brokenInternal = [];

  for (const u of urls) {
    const r = await fetchUrl(u);
    totalMs += r.ms;
    const title = (r.body.match(/<title>(.*?)<\/title>/i) || [])[1] || '';
    const desc = (r.body.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || '';
    const canon = (r.body.match(/<link rel="canonical" href="([^"]*)"/i) || [])[1] || '';
    const h1Count = [...r.body.matchAll(/<h1\b[^>]*>/gi)].length;
    const hasNoindex = /noindex/i.test(r.body) || /noindex/i.test(r.headers['x-robots-tag'] || '');
    const ldBlocks = [...r.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map(m => m[1]);
    let ldValid = ldBlocks.length > 0;
    ldBlocks.forEach(b => {
      try { JSON.parse(b); } catch { ldValid = false; }
    });

    // Check internal links on live HTML
    const hrefs = [...r.body.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/gi)].map(m => m[1]);
    hrefs.forEach(h => {
      const full = `https://www.concretecontractordunwoody.site${h}`;
      if (!urlSet.has(full)) brokenInternal.push(`${u} -> ${h}`);
    });

    titles.add(title);
    descs.add(desc);

    const ok = r.status === 200 && canon === u && h1Count === 1 && !hasNoindex && ldValid && title.length > 0 && desc.length > 0;
    if (ok) passed++;
    else {
      console.log(`[FAIL] ${u}: status=${r.status}, canon=${canon === u}, h1=${h1Count}, noindex=${hasNoindex}, ld=${ldValid}`);
    }
  }

  console.log(`Live Crawl Passed: ${passed}/${urls.length}`);
  console.log(`Unique Live Titles: ${titles.size}/${urls.length}`);
  console.log(`Unique Live Descriptions: ${descs.size}/${urls.length}`);
  console.log(`Broken Internal Links Across Live Site: ${brokenInternal.length}`);
  if (brokenInternal.length > 0) console.log(brokenInternal.slice(0, 10));
  console.log(`Average Edge TTFB across ${urls.length} pages: ${Math.round(totalMs / urls.length)}ms`);

  // Try PageSpeed Insights public endpoint (mobile & desktop)
  console.log('\n=== 3. PAGESPEED INSIGHTS CHECK ===');
  for (const strategy of ['desktop', 'mobile']) {
    const psiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent('https://www.concretecontractordunwoody.site/')}&strategy=${strategy}&category=performance&category=seo&category=accessibility&category=best-practices`;
    const psi = await fetchUrl(psiUrl);
    if (psi.status === 200) {
      const json = JSON.parse(psi.body);
      const cats = json.lighthouseResult?.categories || {};
      console.log(`PSI [${strategy.toUpperCase()}]: Performance=${Math.round((cats.performance?.score || 0) * 100)}, SEO=${Math.round((cats.seo?.score || 0) * 100)}, Accessibility=${Math.round((cats.accessibility?.score || 0) * 100)}, BestPractices=${Math.round((cats['best-practices']?.score || 0) * 100)}`);
    } else {
      console.log(`PSI [${strategy.toUpperCase()}]: HTTP ${psi.status} (quota/key notice: ${(psi.body || '').slice(0, 120)})`);
    }
  }
})();
