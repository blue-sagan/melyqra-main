import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const out = join(process.cwd(), "out");
const read = (file) => readFileSync(join(out, file), "utf8");

assert.ok(existsSync(join(out, "index.html")), "static homepage is exported");
const home = read("index.html");
assert.match(home, /<title>[^<]*Melyqra Tech[^<]*<\/title>/i, "homepage has a brand title");
assert.match(home, /name="description"/i, "homepage has a meta description");
assert.ok(home.includes("https://melyqraguard.melyqratech.site/"), "homepage links to Melyqra Guard");
assert.ok(/rel="canonical" href="https:\/\/melyqratech\.site(?:\/)?"/i.test(home), "homepage has the canonical URL");
assert.ok(home.includes("raw.githubusercontent.com/blue-sagan/melyqra-main/main/NAIROBI%20CINEMATIC%20DRONE%20SHOT%2C%20Shot%20on%20DJI%20MAVIC%203%20CLASSIC.mp4"), "homepage uses the Nairobi MP4 stored in the GitHub repository");
assert.match(home, /<video[^>]*autoplay/i, "background video is configured for autoplay");
assert.match(home, /<video[^>]*muted/i, "background video is muted for autoplay compatibility");
assert.match(home, /<video[^>]*loop/i, "background video loops");
assert.match(home, /<video[^>]*playsInline/i, "background video plays inline on mobile");
assert.ok(!home.includes("youtube-nocookie.com") && !home.includes("youtube.com/embed"), "homepage does not embed YouTube");
assert.match(home, /aria-label="Nairobi cinematic drone footage"/, "background video has an accessible label");
assert.match(home, /aria-hidden="true"/, "decorative video is hidden from assistive technology");
assert.ok(home.includes("pointer-events-none"), "background video cannot capture pointer or scroll interaction");
assert.ok(home.includes("overflow-hidden"), "background video is clipped without scrollbars");
assert.ok(home.includes("site-video-background"), "background video is mounted at the page root");
assert.ok(home.includes("site-video-background fixed inset-0 z-0 overflow-hidden"), "background video remains fixed behind the full document");
assert.equal(home.split("<video").length - 1, 1, "the full-page background uses exactly one HTML5 video player");
assert.ok(!home.includes("bg-gradient-to-br from-[#071b15]/90"), "hero has no green gradient overlay");
assert.ok(!home.includes("surface-grid absolute inset-0 z-[2]"), "hero has no decorative overlay over the video");
assert.ok(home.includes('text-white">systems</span>'), "hero headline text is white");
const sourceStyles = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");
assert.ok(sourceStyles.includes(".site-video-background"), "full-page background video has dedicated cover styling");
const reducedMotionStyles = sourceStyles.slice(sourceStyles.indexOf("@media (prefers-reduced-motion: reduce)"));
assert.ok(reducedMotionStyles.includes(".site-video-background { display: none !important; }"), "background video is disabled for reduced-motion preferences");
assert.ok(sourceStyles.includes("background: rgba(245,244,239,.86)"), "light content sections let the full-page video show through");

assert.match(home, /<h1\b/i, "homepage has one primary heading");
assert.equal((home.match(/<h1\b/gi) || []).length, 1, "homepage has exactly one H1");
assert.ok(home.includes("/project-screenshots/ihotel-guest-menu.png"), "iHotel card uses the authentic guest-menu screenshot");
assert.ok(home.includes("Guest menu · demonstration data"), "iHotel screenshot is labelled as demonstration data");
assert.ok(home.includes("Protected workspace"), "products without approved screenshots are identified honestly");
assert.ok(!home.includes("PRODUCT OPERATIONS / OVERVIEW"), "homepage does not present the former fabricated operations dashboard");
assert.ok(!home.includes("Your digital ecosystem"), "homepage does not present fabricated product metrics");
assert.ok(!home.includes("Live preview"), "homepage does not claim the removed mock UI is a live preview");
const ihotelScreenshotPath = join(process.cwd(), "public/project-screenshots/ihotel-guest-menu.png");
assert.ok(existsSync(ihotelScreenshotPath), "authentic iHotel screenshot exists in the public source assets");
assert.ok(existsSync(join(out, "project-screenshots/ihotel-guest-menu.png")), "authentic iHotel screenshot is exported for Cloudflare");
const ihotelScreenshot = readFileSync(ihotelScreenshotPath);
const ihotelScreenshotSize = statSync(ihotelScreenshotPath).size;
const ihotelGitBlobSha = createHash("sha1")
  .update(Buffer.from("blob " + ihotelScreenshotSize + "\0"))
  .update(ihotelScreenshot)
  .digest("hex");
assert.equal(ihotelGitBlobSha, "b4dbafa8819d30d66be15591094e8fc85de70ef7", "iHotel screenshot is byte-for-byte the original asset from the iHotel repository");
for (const phrase of ["iHotel", "Megan AI", "MCRM", "Melyqra Guard", "Custom software", "AI-powered workflows"]) {
  assert.ok(home.includes(phrase), "homepage includes " + phrase);
}
assert.doesNotMatch(home, /Melyqra Pay|M-Pesa|waw\.melyqratech\.site/i, "retired payment and WhatsApp URLs are not promoted");
assert.ok(home.includes("https://mcrm.melyqratech.site/"), "homepage links to MCRM");
assert.ok(home.includes("https://melyqraguard.melyqratech.site/"), "homepage includes Melyqra Guard in the portfolio");
const meganInfo = read("megan-ai.html");
const mainSitemap = read("sitemap-main.xml");
assert.ok(meganInfo.includes("https://melyqratech.site/#organization"), "Megan information page links to the canonical company entity");
assert.doesNotMatch(meganInfo, /#org["']/i, "Megan information page does not use the retired organization identifier");
assert.doesNotMatch(meganInfo, /Cloudflare Access|Gmail, Google Calendar and other external service connections are not currently enabled/i, "Megan page does not publish obsolete sign-in or integration details");
const meganOgDescription = meganInfo.match(/property="og:description" content="([^"]+)"/)?.[1] ?? "";
assert.ok(meganOgDescription.length > 0 && meganOgDescription.length <= 80, "Megan corporate page has a concise social description");

const companyTerms = read("terms.html");
assert.ok(companyTerms.includes("Melyqra Guard"), "company terms include the current Guard product name");
assert.doesNotMatch(companyTerms, /SmartPremises AI|Melyqra Pay|M-Pesa payment infrastructure/i, "company terms do not publish retired product names");

for (const slug of ["hotel-management-software-kenya", "private-ai-workspace-explained", "whatsapp-crm-for-business-teams", "ai-cctv-monitoring-and-privacy"]) {
  assert.ok(mainSitemap.includes("https://melyqratech.site/insights/" + slug), "main sitemap includes insight " + slug);
  assert.ok(existsSync(join(process.cwd(), "app/insights/[slug]/page.tsx")), "static insight route source exists");
}
assert.ok(mainSitemap.includes("https://melyqratech.site/insights</loc>"), "main sitemap includes the insights index");
assert.ok(home.includes('href="/insights"'), "homepage navigation links to the insights hub");
const aiSolutions = read("ai-solutions.html");
assert.ok(aiSolutions.includes('href="/megan-ai"'), "AI solutions page links to the Megan AI product guide");
for (const file of ["ai-solutions.html", "digital-solutions.html", "software-development.html", "megan-ai.html"]) {
  const source = read(file);
  assert.doesNotMatch(source, /#org["']/i, file + " uses the canonical Organization entity identifier");
}
assert.ok(!readFileSync(join(process.cwd(), "README.md"), "utf8").includes("SmartPremises AI"), "company repository documentation uses the current Melyqra Guard name");

const exportedPage = (route) => [
  join(out, route + ".html"),
  join(out, route, "index.html"),
  join(out, route),
].find((candidate) => existsSync(candidate) && statSync(candidate).isFile());
assert.ok(exportedPage("insights"), "insights index is exported");
assert.ok(exportedPage("blog"), "blog index is exported");
const blogHtml = readFileSync(exportedPage("blog"), "utf8");
assert.ok(blogHtml.includes("<title>") && blogHtml.includes("Blog") && blogHtml.includes("Melyqra Tech"), "blog has a branded page title");
assert.match(blogHtml, /name="description"/i, "blog has a meta description");
assert.ok(blogHtml.includes('href="https://melyqratech.site/blog"') || blogHtml.includes('href="https://melyqratech.site/blog"'), "blog exposes its canonical URL");
for (const slug of ["hotel-management-software-kenya", "private-ai-workspace-explained", "whatsapp-crm-for-business-teams", "ai-cctv-monitoring-and-privacy"]) {
  assert.ok(blogHtml.includes("/insights/" + slug), "blog lists existing article: " + slug);
}
assert.ok(home.includes('href="/blog"'), "homepage navigation links to the blog");
assert.ok(read("sitemap-main.xml").includes("https://melyqratech.site/blog"), "main sitemap includes the blog index");

for (const slug of ["hotel-management-software-kenya", "private-ai-workspace-explained", "whatsapp-crm-for-business-teams", "ai-cctv-monitoring-and-privacy"]) {
  const file = exportedPage("insights/" + slug);
  assert.ok(file, "insight article is exported: " + slug);
  const html = readFileSync(file, "utf8");
  assert.match(html, /<title>[^<]+<\/title>/i, "article has a page title: " + slug);
  const pageTitle = html.match(/<title>([^<]+)<\/title>/i)?.[1] ?? "";
  const pageDescription = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] ?? "";
  assert.ok(pageTitle.length <= 60, "article title stays within the audit limit: " + slug);
  assert.ok(pageDescription.length <= 160, "article description stays within the audit limit: " + slug);

  assert.match(html, /name="description"/i, "article has a meta description: " + slug);
  assert.match(html, /rel="canonical"/i, "article has a canonical URL: " + slug);
  assert.match(html, /property="og:title"/i, "article has Open Graph title: " + slug);
  assert.match(html, /application\/ld\+json/, "article has structured Article data: " + slug);
}


assert.ok(home.includes("https://ihotel.melyqratech.site/"), "homepage links to iHotel");
assert.ok(home.includes("https://megan.melyqratech.site/"), "homepage links to Megan");
assert.ok(home.includes("https://wa.me/254747325843"), "project enquiry opens the published WhatsApp contact");
assert.match(home, /application\/ld\+json/, "homepage includes structured organization data");
assert.ok(home.includes("https://melyqratech.site/#organization"), "structured data exposes one stable Melyqra Tech organization entity");
assert.ok(home.includes("https://melyqraguard.melyqratech.site/#software"), "structured data identifies Melyqra Guard as a Melyqra Tech product");
assert.ok(home.includes("support@melyqratech.site"), "structured data exposes the published company support email");
assert.ok(home.includes("https://appagg.com/windows/foodanddining/ihotel-africa-45829382.html"), "iHotel structured data references its third-party app listing");
assert.ok(existsSync(join(out, "llms.txt")), "AI-readable company profile is published");
const llms = read("llms.txt");
for (const phrase of ["Melyqra Tech", "Megan AI", "MCRM", "iHotel", "Melyqra Guard"]) assert.ok(llms.includes(phrase), "AI-readable profile includes " + phrase);
assert.ok(llms.includes("https://appagg.com/windows/foodanddining/ihotel-africa-45829382.html"), "AI-readable profile includes iHotel's independently published app listing");
assert.ok(!llms.includes("Melyqra Pay"), "AI-readable profile excludes the retired payment project");
for (const slug of ["hotel-management-software-kenya", "private-ai-workspace-explained", "whatsapp-crm-for-business-teams", "ai-cctv-monitoring-and-privacy"]) {
  assert.ok(llms.includes("https://melyqratech.site/insights/" + slug), "AI-readable profile links to insight " + slug);
}

assert.match(home, /name="viewport"/i, "homepage has a mobile viewport");
assert.match(home, /property="og:title"/i, "homepage has Open Graph metadata");
assert.ok(existsSync(join(out, "assets/css/style.css")), "legacy service pages retain their stylesheet");
assert.ok(existsSync(join(out, "privacy.html")), "privacy page remains available");
assert.ok(existsSync(join(out, "terms.html")), "terms page remains available");
assert.ok(!existsSync(join(process.cwd(), "index.html")), "obsolete static homepage source is removed");
assert.ok(!existsSync(join(out, "mpesa-integration-kenya.html")), "retired payment landing page is not published");
for (const file of ["software-development.html", "digital-solutions.html", "terms.html"]) {
  const legacyPage = read(file);
  assert.doesNotMatch(legacyPage, /Melyqra Pay|Melyqra payment infrastructure|M-Pesa/i, file + " has no retired payment product references");
  assert.ok(!legacyPage.includes("melyqra.melyqratech.site"), file + " does not link to the repurposed Melyqra domain");
}
assert.ok(existsSync(join(out, "sitemap.xml")), "master sitemap remains available");
const sitemap = read("sitemap.xml");
assert.ok(sitemap.includes("https://mcrm.melyqratech.site/sitemap.xml"), "master sitemap includes MCRM");
assert.ok(sitemap.includes("https://melyqraguard.melyqratech.site/sitemap.xml"), "master sitemap includes Melyqra Guard");
assert.ok(!sitemap.includes("waw.melyqratech.site"), "master sitemap no longer lists the retired WhatsApp workspace");
assert.ok(!sitemap.includes("melyqra.melyqratech.site"), "master sitemap excludes the retired Melyqra Pay subdomain");
assert.ok(existsSync(join(out, "sitemap-main.xml")), "main page sitemap remains available");
assert.ok(!read("sitemap-main.xml").includes("mpesa-integration-kenya"), "main sitemap no longer lists the retired payment page");
assert.ok(existsSync(join(out, "icons/icon.svg")), "brand icon remains available");

const workerSource = readFileSync(join(process.cwd(), "worker.js"), "utf8");
const embeddedTextAsset = (name) => {
  const line = workerSource.split("\n").find((entry) => entry.startsWith("const " + name + " = "));
  assert.ok(line, "Worker embeds " + name);
  return JSON.parse(line.slice(("const " + name + " = ").length).replace(/;$/, ""));
};
assert.equal(embeddedTextAsset("LLMS"), read("llms.txt"), "Worker serves the current AI-readable company profile");
assert.equal(embeddedTextAsset("ROBOTS"), read("robots.txt"), "Worker serves the current crawler policy");
assert.equal(embeddedTextAsset("MAIN_SITEMAP"), read("sitemap-main.xml"), "Worker serves the current main sitemap");
assert.equal(embeddedTextAsset("SITEMAP"), read("sitemap.xml"), "Worker serves the current sitemap index");
assert.ok(workerSource.includes("llms.txt") && workerSource.includes("const LLMS"), "Worker exposes the llms.txt route");

assert.ok(workerSource.includes('path === "/mpesa-integration-kenya"'), "legacy payment URL redirects away from the retired page");
assert.ok(!workerSource.includes("https://melyqratech.site/mpesa-integration-kenya"), "Worker sitemap no longer publishes the retired payment URL");
assert.doesNotMatch(workerSource, /Melyqra Pay|M-Pesa payment infrastructure|melyqra\.melyqratech\.site/i, "Worker fallback pages exclude the retired payment product");


const config = JSON.parse(readFileSync(join(process.cwd(), "wrangler.jsonc"), "utf8"));
assert.equal(config.assets.directory, "./out", "Cloudflare serves the Next.js static export");
assert.equal(config.assets.binding, "ASSETS", "Worker asset binding is preserved");
assert.ok(config.previews && typeof config.previews === "object", "Cloudflare Worker previews are enabled for pull requests");
console.log("Melyqra Tech Next.js export, content, SEO and Cloudflare asset checks passed.");

