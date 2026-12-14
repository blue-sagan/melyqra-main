import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const targets = [
  { name: "iHotel", file: "ihotel", url: "https://ihotel.melyqratech.site/" },
  { name: "Megan AI", file: "megan-ai", url: "https://megan.melyqratech.site/app" },
  { name: "MCRM", file: "mcrm", url: "https://mcrm.melyqratech.site/" },
];

const outputDir = "public/project-screenshots";
await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];

try {
  for (const target of targets) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1,
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    page.setDefaultNavigationTimeout(45000);
    try {
      const response = await page.goto(target.url, {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      });
      await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(2200);
      await page.evaluate(() => document.fonts?.ready).catch(() => {});

      const title = await page.title().catch(() => "");
      const body = await page.locator("body").innerText({ timeout: 5000 }).catch(() => "");
      const finalUrl = page.url();
      const status = response?.status() ?? null;
      const blocked = /just a moment|attention required|access denied|cloudflare ray id|error 1016|site not found|this site can.t be reached/i.test(
        [title, body.slice(0, 1000)].join(" ")
      );

      if (!response || status >= 400 || blocked || body.trim().length < 30) {
        results.push({
          name: target.name,
          requestedUrl: target.url,
          finalUrl,
          status,
          title,
          captured: false,
          reason: blocked ? "Access or anti-bot challenge page" : "No usable public application page",
        });
        console.log("SKIPPED", target.name, status, title, finalUrl);
        continue;
      }

      const path = `${outputDir}/${target.file}.png`;
      await page.screenshot({ path, type: "png", animations: "disabled" });
      results.push({
        name: target.name,
        requestedUrl: target.url,
        finalUrl,
        status,
        title,
        captured: true,
        path,
      });
      console.log("CAPTURED", target.name, status, title, finalUrl, path);
    } catch (error) {
      results.push({
        name: target.name,
        requestedUrl: target.url,
        captured: false,
        reason: String(error).slice(0, 500),
      });
      console.log("FAILED", target.name, String(error).slice(0, 500));
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

const captured = results.filter((item) => item.captured).length;
console.log("SCREENSHOT_CAPTURE_SUMMARY", JSON.stringify({ captured, total: targets.length, results }));
if (captured === 0) {
  console.log("No production screenshots were accessible; no mockups will be created.");
}
