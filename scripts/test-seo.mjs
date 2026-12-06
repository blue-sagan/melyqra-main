import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const read = (file) => readFileSync(join(dist, file), 'utf8');
const pages = [
  ['index.html', 'https://melyqratech.site/'],
  ['software-development.html', 'https://melyqratech.site/software-development'],
  ['ai-solutions.html', 'https://melyqratech.site/ai-solutions'],
  ['megan-ai.html', 'https://melyqratech.site/megan-ai'],
  ['digital-solutions.html', 'https://melyqratech.site/digital-solutions'],
  ['mpesa-integration-kenya.html', 'https://melyqratech.site/mpesa-integration-kenya'],
  ['privacy.html', 'https://melyqratech.site/privacy'],
  ['terms.html', 'https://melyqratech.site/terms']
];

assert.ok(existsSync(join(dist, 'index.html')), 'homepage is present in deploy output');
for (const [file, canonical] of pages) {
  const html = read(file);
  assert.match(html, /<title>[^<]+<\/title>/i, file + ' has a title');
  assert.match(html, /<meta name="description" content="[^"]+"/i, file + ' has a meta description');
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), file + ' has the correct canonical');
  assert.match(html, /<h1\b/i, file + ' has a primary heading');
  const pageTitle = html.match(/<title>([^<]+)<\/title>/i)?.[1] ?? '';
  assert.ok(pageTitle.length <= 60, file + ' title is at most 60 characters');
}
const home = read('index.html');
const title = home.match(/<title>([^<]+)<\/title>/i)?.[1] ?? '';
const description = home.match(/<meta name="description" content="([^"]+)"/i)?.[1] ?? '';
assert.ok(title.length <= 60, 'homepage title is at most 60 characters');
assert.ok(description.length <= 160, 'homepage description is at most 160 characters');
for (const path of ['/software-development', '/ai-solutions', '/megan-ai', '/digital-solutions', '/mpesa-integration-kenya']) {
  assert.ok(home.includes('href="' + path + '"'), 'homepage links to ' + path);
}
assert.match(home, /"@type": "Organization"/, 'homepage includes organization structured data');
assert.match(home, /"knowsAbout"/, 'organization schema describes the actual service areas');
assert.match(home, /"logo":\s*\{\s*"@type":\s*"ImageObject"/, 'organization schema includes the company logo');
assert.match(home, /"contactPoint":\s*\{/, 'organization schema includes the published sales contact');
assert.doesNotMatch(home, /"price":\s*"0"/, 'software products do not advertise unverified zero pricing');
assert.ok(!home.includes('>Netlify</span>'), 'public technology stack does not list the retired hosting provider');
for (const [file] of pages) {
  const html = read(file);
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] ?? '';
  assert.ok(description.length <= 160, file + ' meta description is at most 160 characters');
}
for (const file of [...pages.map(([name]) => name), '404.html']) {
  const html = read(file);
  assert.doesNotMatch(html, /fonts\.(?:googleapis|gstatic)\.com/i, file + ' does not request blocking third-party web fonts');
}
const stylesheet = read('assets/css/style.css');
assert.match(stylesheet, /--display:\s*ui-sans-serif/, 'display typography uses a system font stack');
assert.doesNotMatch(stylesheet, /Space Grotesk|JetBrains Mono/, 'stylesheet does not depend on remotely hosted font families');

const homeImage = home.match(/<img[^>]+ihotel-workspace\.jpg[^>]*>/i)?.[0] ?? '';
assert.match(homeImage, /fetchpriority="high"/i, 'hero screenshot is prioritised for LCP');

const fallbackWorkerSource = readFileSync(join(root, 'worker.js'), 'utf8');
assert.doesNotMatch(fallbackWorkerSource, /fonts\.(?:googleapis|gstatic)\.com/i, 'Worker fallback pages do not reintroduce third-party font requests');
const fallbackMatch = fallbackWorkerSource.match(/^const PAGES = (\{.*\});$/m);
assert.ok(fallbackMatch, 'Worker fallback pages are generated as a JSON map');
const fallbackPages = JSON.parse(fallbackMatch[1]);
for (const [route, file] of [
  ['/', 'index.html'],
  ['/software-development', 'software-development.html'],
  ['/ai-solutions', 'ai-solutions.html'],
  ['/megan-ai', 'megan-ai.html'],
  ['/digital-solutions', 'digital-solutions.html'],
  ['/mpesa-integration-kenya', 'mpesa-integration-kenya.html'],
  ['/privacy', 'privacy.html'],
  ['/terms', 'terms.html']
]) {
  assert.equal(fallbackPages[route], read(file), 'Worker fallback stays synchronized for ' + route);
}

for (const image of ['ihotel-workspace', 'ihotel-dashboard', 'melyqra-ledger']) {
  for (const width of [480, 768, 960]) {
    assert.ok(existsSync(join(dist, 'assets/img', image + '-' + width + '.webp')), image + ' has a generated ' + width + 'px WebP variant');
  }
  assert.ok(home.includes(image + '-480.webp'), image + ' is referenced by a responsive WebP source set');
}
assert.ok(home.includes('<picture>') && home.includes('ihotel-workspace-480.webp'), 'hero image uses a responsive WebP picture source');

const sitemapIndex = read('sitemap.xml');
assert.match(sitemapIndex, /<sitemapindex\b/, 'root sitemap is a sitemap index');
for (const child of [
  'https://melyqratech.site/sitemap-main.xml',
  'https://megan.melyqratech.site/sitemap.xml',
  'https://melyqra.melyqratech.site/sitemap.xml',
  'https://ihotel.melyqratech.site/sitemap.xml',
  'https://waw.melyqratech.site/sitemap.xml'
]) {
  assert.ok(sitemapIndex.includes('<loc>' + child + '</loc>'), 'sitemap index includes ' + child);
}
const mainSitemap = read('sitemap-main.xml');
for (const [, canonical] of pages) {
  assert.ok(mainSitemap.includes('<loc>' + canonical + '</loc>'), 'main sitemap includes ' + canonical);
}
assert.ok(read('robots.txt').includes('https://melyqratech.site/sitemap.xml'), 'robots.txt declares the master sitemap');
assert.equal(read('b050eaf5099644ee98df14fa194bca04.txt').trim(), 'b050eaf5099644ee98df14fa194bca04', 'IndexNow verification key is copied to the public root');
assert.ok(existsSync(join(dist, 'assets/css/style.css')), 'site stylesheet is included');
assert.ok(existsSync(join(dist, 'icons/icon-512.png')), 'site icon is included');

const workerSource = readFileSync(join(root, 'worker.js'), 'utf8');
assert.ok(workerSource.includes('const assetPath = path === "/" ? "/index.html" : path + ".html";'), 'clean routes map to built HTML assets');
assert.ok(workerSource.includes('const assetResponse = await env.ASSETS.fetch(assetRequest);'), 'Worker checks the current built asset before legacy page fallbacks');
assert.ok(workerSource.includes('if (assetResponse.status !== 404) return assetResponse;'), 'Worker serves the built page whenever its asset exists');
assert.ok(workerSource.includes('<url><loc>https://melyqratech.site/mpesa-integration-kenya</loc></url>'), 'Worker-served sitemap includes the M-Pesa integration page');
assert.ok(workerSource.includes('https://melyqratech.site/megan-ai'), 'Worker-served sitemap includes the public Megan product page');
assert.ok(workerSource.includes('https://waw.melyqratech.site/sitemap.xml'), 'Worker-served sitemap index includes WhatsApp Automation');
assert.ok(workerSource.includes('if (path === "/index.html") return Response.redirect(new URL("/", url), 301);'), 'index.html redirects to the canonical homepage URL');

const workerConfig = JSON.parse(readFileSync(join(root, 'wrangler.jsonc'), 'utf8'));
assert.equal(workerConfig.assets.html_handling, 'none', 'asset HTML handling must not redirect internal .html fetches back to clean routes');
console.log('SEO checks passed for all Melyqra Tech public pages and Worker asset routing.');


// Premium studio redesign regression checks.
assert.match(stylesheet, /--bg:\s*#f7f7f4/i, 'premium palette uses a warm editorial canvas');
assert.match(stylesheet, /--text:\s*#17212b/i, 'premium palette uses deep ink typography');
assert.match(stylesheet, /\.site-head\.scrolled[\s\S]*?background/i, 'navigation has a readable scrolled state');
assert.match(stylesheet, /@media\s*\(max-width:\s*640px\)/, 'premium layout retains a dedicated mobile breakpoint');
assert.match(stylesheet, /:focus-visible/, 'interactive elements expose a visible keyboard focus state');
assert.match(home, /Independent technology studio/i, 'homepage retains its independent studio positioning');
assert.match(home, /Explore our products/i, 'homepage retains its product discovery call to action');
assert.match(home, /https:\/\/wa\.me\/254747325843/, 'homepage retains the published WhatsApp contact');
assert.match(home, /ihotel\.melyqratech\.site/, 'homepage retains the iHotel product destination');
assert.match(home, /melyqra\.melyqratech\.site/, 'homepage retains the Melyqra product destination');
assert.match(home, /waw\.melyqratech\.site/, 'homepage links to the deployed WhatsApp workspace');
assert.doesNotMatch(home, /WhatsApp Automation · In development/, 'homepage does not label the deployed WhatsApp workspace as unreleased');
assert.match(home, /href="\/megan-ai"/, 'homepage links to the public Megan product page');
assert.match(read('megan-ai.html'), /Cloudflare Access/, 'Megan public page explains the protected workspace boundary');
assert.match(read('megan-ai.html'), /Gmail, Google Calendar and other external service connections are not currently enabled/, 'Megan page does not overstate integrations');

const applicationScript = read('assets/js/app.js');
assert.match(home, /id="contact-form"/, 'contact form keeps its in-page anchor');
assert.match(applicationScript, /var form = \$\('#contact-form'\)/, 'contact form script binds to the published form id');

assert.match(home, /id="whatsappBriefLink"/, 'contact success state exposes a WhatsApp brief link');
assert.match(applicationScript, /whatsappBriefLink[\s\S]*?encodeURIComponent/, 'contact submission prepares the project brief for WhatsApp');

const manifest = JSON.parse(read('manifest.webmanifest'));
assert.equal(manifest.theme_color, '#121c2a', 'PWA theme follows the redesigned dark navigation');
assert.equal(manifest.background_color, '#f7f7f4', 'PWA launch canvas follows the redesigned light site');
assert.match(read('sw.js'), /melyqratech-shell-v5/, 'service worker cache is versioned for the redesigned assets');



// Animated ambient background regression checks.
assert.match(home, /class="ambient-scene/, 'homepage includes a decorative ambient background layer');
assert.match(stylesheet, /@keyframes\s+ambient-drift/, 'ambient background has a defined motion animation');
assert.match(stylesheet, /\.ambient-scene[\s\S]*?pointer-events:\s*none/, 'ambient background never blocks page interaction');
assert.match(stylesheet, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?ambient-drift/, 'ambient motion is disabled for reduced-motion preferences');

assert.match(home, /class="savannah-sun"/, 'background includes an African golden-hour sun');
assert.match(home, /class="savannah-acacia/, 'background includes acacia tree silhouettes');
assert.match(home, /class="savannah-birds"/, 'background includes a decorative bird flight layer');
assert.match(stylesheet, /@keyframes\s+savannah-cloud-drift/, 'African sky includes slow drifting clouds');
assert.match(stylesheet, /@keyframes\s+savannah-bird-flight/, 'African sky includes subtle bird movement');
assert.ok(stylesheet.includes('@media (prefers-reduced-motion:reduce)') && stylesheet.includes('.savannah-sun,.savannah-cloud,.savannah-birds { animation:none !important; }'), 'African scene respects reduced-motion preferences');


// BIMI asset regression checks.
const bimiLogo = read('icons/bimi-logo.svg');
assert.ok(existsSync(join(dist, 'icons/bimi-logo.svg')), 'BIMI logo is included in deploy output');
assert.match(bimiLogo, /<svg[^>]*version="1\.2"[^>]*baseProfile="tiny-ps"/i, 'BIMI logo declares SVG Tiny PS 1.2');
assert.match(bimiLogo, /<title>Melyqra Tech<\/title>/, 'BIMI logo has an accessible brand title');
assert.doesNotMatch(bimiLogo, /<script|<image|<foreignObject|<linearGradient|<filter|href=/i, 'BIMI logo contains no scripts, embedded images, external links or unsupported effects');
assert.ok(Buffer.byteLength(bimiLogo, 'utf8') < 32768, 'BIMI logo is smaller than 32 KB');
