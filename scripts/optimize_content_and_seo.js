const fs = require('fs');
const path = require('path');

const parsedPath = path.join(__dirname, '../parsed_pages.json');
const pages = JSON.parse(fs.readFileSync(parsedPath, 'utf8'));

// Unique meta descriptions for the 9 city service-area pages
const uniqueCityMeta = {
  '/service-areas/dunwoody-ga/': {
    seoTitle: 'Local Concrete Services in Dunwoody, GA',
    desc: 'Trusted local concrete contractor in Dunwoody, GA for reinforced driveways, custom backyard patios, walkways, structural slabs, and commercial flatwork.'
  },
  '/service-areas/sandy-springs-ga/': {
    desc: 'Professional concrete contractor serving Sandy Springs, GA. We install sloped driveways, engineered retaining walls, stamped patios, and commercial concrete.'
  },
  '/service-areas/brookhaven-ga/': {
    desc: 'Brook Concrete Company serves Brookhaven, GA with custom residential driveways, root-protected walkways, front entry steps, and decorative stamped patios.'
  },
  '/service-areas/chamblee-ga/': {
    desc: 'Dependable concrete contractor in Chamblee, GA specializing in driveway widening, garage and shed slabs, concrete resurfacing, and commercial flatwork.'
  },
  '/service-areas/doraville-ga/': {
    desc: 'Residential and commercial concrete contractor in Doraville, GA for heavy-duty parking pads, ADA sidewalks, reinforced slabs, and driveway installations.'
  },
  '/service-areas/peachtree-corners-ga/': {
    desc: 'HOA-compliant concrete contractor in Peachtree Corners, GA installing custom backyard patios, cool-touch pool decks, driveways, and commercial flatwork.'
  },
  '/service-areas/norcross-ga/': {
    desc: 'Experienced concrete contractor serving Norcross, GA for historic-style entry steps, custom backyard patios, reinforced driveways, and concrete repairs.'
  },
  '/service-areas/roswell-ga/': {
    desc: 'Custom concrete contractor in Roswell, GA building hillside retaining walls, slip-resistant pool decks, steep-grade driveways, and stamped stone patios.'
  },
  '/service-areas/johns-creek-ga/': {
    desc: 'Upscale decorative and structural concrete contractor in Johns Creek, GA for custom colored driveways, stamped pool surrounds, walkways, and patios.'
  }
};

// Unique city sub-base & workflow content to eliminate boilerplate across the 5 Gwinnett/Fulton/DeKalb pages
const uniqueCityContent = {
  '/service-areas/doraville-ga/': {
    whyPara: '<p>Long-lasting flatwork in Doraville starts beneath the slab. Many Northwoods lots and Buford Highway commercial parcels sit atop dense Piedmont clay that swells after heavy summer storms and contracts during dry autumn spells. Instead of pouring over loose dirt, our crew excavates down to stable load-bearing soil, compacts a multi-inch graded aggregate stone base with vibratory equipment, and positions chair-supported steel rebar grids so driveways and commercial aprons stay level under daily traffic.</p>',
    stepsHtml: `<ol>
<li><strong>On-Site Doraville Evaluation:</strong> We measure your driveway, sidewalk, or commercial pad, check stormwater runoff direction, and provide an itemized written quote.</li>
<li><strong>Excavation &amp; Aggregate Compaction:</strong> Unstable clay and organic sod are stripped away and replaced with mechanically compacted crushed granite base stone.</li>
<li><strong>Precision Formwork &amp; Steel Grid:</strong> Heavy forms are set to exact drainage grades and reinforced with tied steel rebar or welded wire mesh.</li>
<li><strong>Ready-Mix Placement &amp; Finishing:</strong> High-PSI concrete is placed, laser-screeded, bull-floated, and textured with a durable broom or decorative finish.</li>
<li><strong>Saw-Cut Joints &amp; Curing Protection:</strong> Contraction joints are cut at engineered intervals and sealed with curing compound before thorough site cleanup.</li>
</ol>`
  },
  '/service-areas/peachtree-corners-ga/': {
    whyPara: '<p>Peachtree Corners neighborhoods near the Chattahoochee River corridor combine wooded rolling lots with moisture-retentive red clay subgrades. When uncompacted soil shifts seasonally, poorly built slabs crack and settle. Brook Concrete Company prevents structural movement by stripping organic topsoil, compacting a dense crushed-granite aggregate sub-base, and reinforcing every pour with elevated steel rebar—delivering smooth, HOA-ready hardscapes built for decades of service.</p>',
    stepsHtml: `<ol>
<li><strong>Property &amp; HOA Design Review:</strong> We assess yard elevations in Peachtree Corners, confirm architectural finish selections, and prepare a transparent written estimate.</li>
<li><strong>Grading &amp; Crushed Stone Base:</strong> Soft soils are excavated and stabilized with a mechanically compacted graded aggregate base pitched away from your home.</li>
<li><strong>Rigid Forming &amp; Rebar Placement:</strong> Custom straight or radius forms are staked securely with chair-elevated steel reinforcement centered in the slab.</li>
<li><strong>Concrete Pour &amp; Architectural Texturing:</strong> Certified ready-mix concrete is poured, consolidated, and finished with brushed, colored, or stamped detailing.</li>
<li><strong>Contraction Jointing &amp; Sealer Application:</strong> Timely control cuts relieve shrinkage stress, followed by protective curing and spotless turf cleanup.</li>
</ol>`,
    closePara: '<p>Upgrade your Peachtree Corners home or commercial facility with durable concrete flatwork tailored to your property. <a href="/contact/">Contact Brook Concrete Company</a> today to arrange your free on-site consultation and written estimate!</p>'
  },
  '/service-areas/norcross-ga/': {
    whyPara: '<p>Historic Norcross streets and mature tree-lined subdivisions present unique soil moisture variations and root-zone challenges. Pouring unreinforced concrete over uncompacted Georgia clay quickly leads to uneven panels and trip ledges. Our craftsmen excavate down to firm bearing strata, compact a crushed granite stone cushion, and install continuous steel reinforcement so your steps, walkways, and driveways remain structurally true year after year.</p>',
    stepsHtml: `<ol>
<li><strong>Norcross Site Assessment:</strong> We inspect access, measure your project footprint, check historic or municipal setback needs, and deliver a clear written quote.</li>
<li><strong>Soil Removal &amp; Base Stabilization:</strong> Organic turf and soft clay pockets are excavated and compacted with angular crushed stone for drainage stability.</li>
<li><strong>Alignment Forms &amp; Steel Tying:</strong> Forms are leveled for positive water runoff while steel rebar grids are tied on support chairs.</li>
<li><strong>Precision Pouring &amp; Hand Craftsmanship:</strong> Quality ready-mix concrete is placed, consolidated, edged, and finished to match your home's architectural character.</li>
<li><strong>Stress-Relief Cuts &amp; Final Walkthrough:</strong> Control joints are saw-cut on schedule, curing protection is applied, and your yard is left clean and orderly.</li>
</ol>`,
    faq2Answer: '<p>A typical backyard patio in Norcross takes roughly two to three workdays for site grading, stone compaction, forming, pouring, and hand finishing, plus 24 to 48 hours of initial curing before light foot use.</p>'
  },
  '/service-areas/roswell-ga/': {
    poolLi: '<li><strong>Slip-Resistant Pool Surrounds:</strong> Constructing cool-to-the-touch <a href="/concrete-pool-decks/">concrete pool decks</a> sloped accurately for splash drainage around custom inground pools.</li>',
    whyPara: '<p>Roswell lots frequently combine steep hillside transitions with expansive North Fulton clay soils that exert heavy hydrostatic and seasonal movement pressures. Without engineered drainage and base compaction, slabs on sloped terrain wash out or fracture. Our team grades positive surface swales, compacts thick crushed-stone sub-bases, and installs heavy steel reinforcement so Roswell driveways, retaining walls, and pool decks stand firm through torrential Georgia rainstorms.</p>',
    stepsHtml: `<ol>
<li><strong>Slope &amp; Drainage Evaluation:</strong> We meet at your Roswell property to check elevation drops, watershed buffers, and design goals before issuing a detailed quote.</li>
<li><strong>Hillside Grading &amp; GAB Compaction:</strong> Unsuitable soil is excavated and replaced with mechanically compacted graded aggregate stone to lock in slope stability.</li>
<li><strong>Heavy Formwork &amp; Rebar Engineering:</strong> Structural forms and tied steel rebar cages or grids are positioned to handle vehicle and soil loads.</li>
<li><strong>Controlled Pour &amp; Traction Finishing:</strong> High-strength concrete is placed, consolidated without segregation, and textured for reliable wet-weather grip or stone beauty.</li>
<li><strong>Joint Sawing, Curing &amp; Restoration:</strong> Precision relief joints are cut, moisture-retaining cure coats are applied, and surrounding landscaping is tidied.</li>
</ol>`,
    closePara: '<p>Transform your Roswell residence or commercial property with precision-engineered concrete flatwork. <a href="/contact/">Contact Brook Concrete Company</a> today to schedule your free on-site evaluation and estimate!</p>'
  },
  '/service-areas/johns-creek-ga/': {
    whyPara: '<p>Upscale properties across Johns Creek require both refined decorative finishes and uncompromising structural longevity beneath the surface. Seasonal moisture swings in North Georgia clay can quickly compromise shallow, poorly prepped flatwork. We protect your investment by excavating to stable subgrade, compacting a deep crushed-stone base layer, and embedding chair-supported steel rebar so decorative patios, pool decks, and driveways stay crisp and level.</p>',
    stepsHtml: `<ol>
<li><strong>Design &amp; Covenant Consultation:</strong> We evaluate your Johns Creek site, review color or texture samples for HOA submittals, and provide an itemized estimate.</li>
<li><strong>Subgrade Excavation &amp; Stone Base:</strong> Turf and unstable clay are removed and replaced with plate-compacted crushed granite aggregate for uniform support.</li>
<li><strong>Architectural Forming &amp; Rebar Grid:</strong> Smooth curves or crisp geometric forms are set with laser-verified pitch and internal steel reinforcement.</li>
<li><strong>Custom Pour, Color &amp; Stamping:</strong> Premium ready-mix concrete is placed and finished with broom, exposed aggregate, or multi-tone stamped artistry.</li>
<li><strong>Precision Sawing, Sealing &amp; Detailing:</strong> Control joints are neatly aligned with pattern lines, protective sealers are applied, and your property is left spotless.</li>
</ol>`,
    closePara: '<p>Bring lasting curb appeal and custom outdoor living craftsmanship to your Johns Creek property. <a href="/contact/">Contact Brook Concrete Company</a> today for your complimentary consultation and written proposal!</p>'
  }
};

pages.forEach(p => {
  const slug = p['URL Slug'];
  let html = p['Page Content (HTML)'] || '';

  // 1. Fix broken & redirecting external URLs everywhere
  html = html.replace(/https:\/\/www\.doravillega\.gov\/?/g, 'https://www.doravillega.us/');
  html = html.replace(/https:\/\/www\.norcrossga\.gov\/?/g, 'https://www.norcrossga.net/');
  html = html.replace(/https:\/\/www\.ascconline\.org\/?/g, 'https://ascconline.org/');
  if (p['External Anchor URL'] === 'https://www.doravillega.gov/') p['External Anchor URL'] = 'https://www.doravillega.us/';
  if (p['External Anchor URL'] === 'https://www.norcrossga.gov/') p['External Anchor URL'] = 'https://www.norcrossga.net/';
  if (p['External Anchor URL'] === 'https://www.ascconline.org/') p['External Anchor URL'] = 'https://ascconline.org/';

  // Ensure external links use rel="noopener noreferrer"
  html = html.replace(/target="_blank"\s+rel="noopener"/g, 'target="_blank" rel="noopener noreferrer"');

  // 2. Apply unique city meta descriptions & titles
  if (uniqueCityMeta[slug]) {
    if (uniqueCityMeta[slug].seoTitle) p['SEO Title'] = uniqueCityMeta[slug].seoTitle;
    if (uniqueCityMeta[slug].desc) p['Meta Description'] = uniqueCityMeta[slug].desc;
  }

  // 3. Apply unique city body paragraphs & workflows
  if (uniqueCityContent[slug]) {
    const cfg = uniqueCityContent[slug];
    if (cfg.poolLi) {
      html = html.replace(/<li><strong>Luxury Swimming Pool Decks:<\/strong>[\s\S]*?<\/li>/, cfg.poolLi);
    }
    if (cfg.whyPara) {
      html = html.replace(/(<h2>Why [^<]+<\/h2>\s*)<p>[\s\S]*?<\/p>/, `$1${cfg.whyPara}`);
    }
    if (cfg.stepsHtml) {
      html = html.replace(/<ol>[\s\S]*?<\/ol>/, cfg.stepsHtml);
    }
    if (cfg.faq2Answer) {
      html = html.replace(/(<h3>How long does a concrete patio project take to complete\?<\/h3>\s*)<p>[\s\S]*?<\/p>/, `$1${cfg.faq2Answer}`);
    }
    if (cfg.closePara) {
      html = html.replace(/(<h2>Schedule Your Free [^<]+<\/h2>\s*)<p>[\s\S]*?<\/p>/, `$1${cfg.closePara}`);
    }
  }

  // 4. Deduplicate /blog/concrete-patio-cost/ FAQ answers
  if (slug === '/blog/concrete-patio-cost/') {
    html = html.replace(
      /(<h3>Can a new patio be tied into my existing concrete\?<\/h3>\s*)<p>[\s\S]*?<\/p>/,
      '$1<p>Yes. When extending an existing backyard slab, we isolate the seam with a compressible expansion joint and epoxied or drilled steel dowel bars so the new pour aligns flush with your old patio while accommodating seasonal thermal expansion.</p>'
    );
  }

  // 5. Add step-by-step workflow to /concrete-retaining-walls/ if not present
  if (slug === '/concrete-retaining-walls/' && !html.includes('<ol>')) {
    const wallWorkflow = `<h2>Our Step-by-Step Retaining Wall Construction Workflow</h2>
<ol>
<li><strong>Slope Survey &amp; Structural Planning:</strong> We measure elevation changes on your Dunwoody lot, assess lateral soil loads, and review City of Dunwoody permit thresholds.</li>
<li><strong>Trenching &amp; Reinforced Concrete Footing:</strong> We excavate below frost depth to firm bearing soil and pour a steel-reinforced footing with vertical rebar dowels.</li>
<li><strong>Wall Forming &amp; Rebar Cage Assembly:</strong> Engineered wall forms and horizontal/vertical steel rebar grids are tied securely to resist lateral earth pressure.</li>
<li><strong>Drainage Integration &amp; Concrete Placement:</strong> We pour high-strength ready-mix concrete, install weep relief and perforated drain pipe, and backfill with washed angular gravel.</li>
<li><strong>Form Stripping, Texturing &amp; Final Grading:</strong> Forms are removed, architectural finishes or coping caps are completed, and surrounding turf is cleanly graded.</li>
</ol>
<h2>Frequently Asked Questions</h2>`;
    html = html.replace('<h2>Frequently Asked Questions</h2>', wallWorkflow);
  }

  // 6. Add step-by-step workflow to /concrete-pool-decks/ if not present
  if (slug === '/concrete-pool-decks/' && !html.includes('<ol>')) {
    const poolWorkflow = `<h2>Our Step-by-Step Pool Deck Installation Workflow</h2>
<ol>
<li><strong>Poolside Layout &amp; Drainage Design:</strong> We evaluate your pool coping profile, skimmer locations, and yard elevations in Dunwoody to establish a 1/4-inch-per-foot runoff slope.</li>
<li><strong>Shell Protection, Grading &amp; Stone Base:</strong> Pool interiors and filtration lines are masked and protected while we compact a dense crushed-granite sub-base.</li>
<li><strong>Coping Formwork, Bonding &amp; Reinforcement:</strong> Precision cantilevered or flush forms are set with perimeter expansion joints and properly bonded reinforcement.</li>
<li><strong>Concrete Pour &amp; Cool, Non-Slip Texturing:</strong> Ready-mix concrete is placed and finished with barefoot-friendly broom, exposed aggregate, or cool-touch stamped textures.</li>
<li><strong>Radial Control Cuts &amp; Protective Sealing:</strong> Stress-relief joints are saw-cut cleanly around pool curves and sealed against pool water chemicals and UV rays.</li>
</ol>
<h2>Frequently Asked Questions</h2>`;
    html = html.replace('<h2>Frequently Asked Questions</h2>', poolWorkflow);
  }

  // 7. Add authoritative OSHA safety references to /commercial-concrete/ and /concrete-foundations/
  if (slug === '/commercial-concrete/' && !html.includes('osha.gov')) {
    html = html.replace(
      'every commercial installation is built to exceed municipal specifications.</p>',
      'every commercial installation is built to exceed municipal specifications while maintaining strict job-site hazard controls aligned with <a href="https://www.osha.gov/" target="_blank" rel="noopener noreferrer">OSHA workplace safety standards</a>.</p>'
    );
  }
  if (slug === '/concrete-foundations/' && !html.includes('osha.gov')) {
    html = html.replace(
      'American Concrete Institute</a>.',
      'American Concrete Institute</a> and trenching safety practices established by <a href="https://www.osha.gov/" target="_blank" rel="noopener noreferrer">OSHA</a>.'
    );
  }

  // 8. Add structured FAQs to /gallery/ so every content page has helpful Q&A
  if (slug === '/gallery/' && !html.includes('Frequently Asked Questions')) {
    const galleryFaq = `<h2>Frequently Asked Questions</h2>
<h3>Can you match finishes shown in your Dunwoody concrete gallery?</h3>
<p>Yes. During your on-site consultation, we review finish textures, border styles, stamp patterns, and integral color options so we can tailor the look to your home's brick, stone, or siding.</p>
<h3>Do all residential and commercial projects include sub-base preparation?</h3>
<p>Yes. Every driveway, patio, walkway, and structural slab we install includes proper excavation, compacted graded aggregate base stone, reinforcement, and planned control joints for lasting durability in Georgia clay soils.</p>
<h2>Ready to Create Your Own Concrete Masterpiece?</h2>`;
    html = html.replace('<h2>Ready to Create Your Own Concrete Masterpiece?</h2>', galleryFaq);
  }

  // 9. Ensure contextual link to /contact/ exists on non-contact pages
  if (slug !== '/contact/' && slug !== '/' && !html.includes('href="/contact/"')) {
    if (html.includes('Contact Brook Concrete Company')) {
      // Replace the LAST occurrence of "Contact Brook Concrete Company" in the closing CTA
      const lastIdx = html.lastIndexOf('Contact Brook Concrete Company');
      html = html.slice(0, lastIdx) + '<a href="/contact/">Contact Brook Concrete Company</a>' + html.slice(lastIdx + 'Contact Brook Concrete Company'.length);
    } else if (html.includes('Contact us today')) {
      const lastIdx = html.lastIndexOf('Contact us today');
      html = html.slice(0, lastIdx) + '<a href="/contact/">Contact us</a> today' + html.slice(lastIdx + 'Contact us today'.length);
    }
  }

  p['Page Content (HTML)'] = html;
});

fs.writeFileSync(parsedPath, JSON.stringify(pages, null, 2), 'utf8');
console.log('Updated parsed_pages.json successfully across', pages.length, 'pages.');
