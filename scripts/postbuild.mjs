import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "out");
mkdirSync(out, { recursive: true });

const staticFiles = [
  "software-development.html",
  "ai-solutions.html",
  "megan-ai.html",
  "digital-solutions.html",
  "mpesa-integration-kenya.html",
  "privacy.html",
  "terms.html",
  "404.html",
  "robots.txt",
  "b050eaf5099644ee98df14fa194bca04.txt",
  "sitemap.xml",
  "sitemap-main.xml",
  "manifest.webmanifest",
  "sw.js"
];

for (const file of staticFiles) {
  const source = join(root, file);
  if (existsSync(source)) cpSync(source, join(out, file));
}

if (!existsSync(join(out, "index.html"))) {
  throw new Error("Next.js did not export out/index.html");
}

const fallbackFiles = {
  "/": "index.html",
  "/software-development": "software-development.html",
  "/ai-solutions": "ai-solutions.html",
  "/megan-ai": "megan-ai.html",
  "/digital-solutions": "digital-solutions.html",
  "/mpesa-integration-kenya": "mpesa-integration-kenya.html",
  "/privacy": "privacy.html",
  "/terms": "terms.html"
};

const fallbackPages = Object.fromEntries(
  Object.entries(fallbackFiles).map(([route, file]) => [route, readFileSync(join(out, file), "utf8")])
);
const workerPath = join(root, "worker.js");
const workerSource = readFileSync(workerPath, "utf8");
const updatedWorker = workerSource.replace(
  /const PAGES = \{[\s\S]*?\};(?=\nconst ROBOTS)/,
  "const PAGES = " + JSON.stringify(fallbackPages) + ";"
);

if (updatedWorker === workerSource) {
  throw new Error("Could not synchronize Worker fallback pages from the Next.js export");
}
writeFileSync(workerPath, updatedWorker);
console.log("Next.js export prepared; legacy routes, legal pages and Worker fallback are synchronized.");
