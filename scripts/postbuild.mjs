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
  "/privacy": "privacy.html",
  "/terms": "terms.html"
};

const fallbackPages = Object.fromEntries(
  Object.entries(fallbackFiles).map(([route, file]) => [route, readFileSync(join(out, file), "utf8")])
);
const workerPath = join(root, "worker.js");
const workerSource = readFileSync(workerPath, "utf8");
let updatedWorker = workerSource.replace(
  /const PAGES = \{[\s\S]*?\};(?=\nconst LLMS|\nconst ROBOTS)/,
  "const PAGES = " + JSON.stringify(fallbackPages) + ";"
);

if (updatedWorker === workerSource) {
  throw new Error("Could not synchronize Worker fallback pages from the Next.js export");
}

const discoveryAssets = [
  ["LLMS", "llms.txt"],
  ["ROBOTS", "robots.txt"],
  ["MAIN_SITEMAP", "sitemap-main.xml"],
  ["SITEMAP", "sitemap.xml"],
];
const workerLines = updatedWorker.split(String.fromCharCode(10));

for (const [constantName, fileName] of discoveryAssets) {
  const filePath = join(out, fileName);
  if (!existsSync(filePath)) throw new Error(`Missing exported discovery asset: ${fileName}`);
  const value = readFileSync(filePath, "utf8");
  const declaration = `const ${constantName} = ${JSON.stringify(value)};`;
  const lineIndex = workerLines.findIndex((line) => line.startsWith(`const ${constantName} = `));
  if (lineIndex >= 0) {
    workerLines[lineIndex] = declaration;
  } else if (constantName === "LLMS") {
    const robotsIndex = workerLines.findIndex((line) => line.startsWith("const ROBOTS = "));
    if (robotsIndex < 0) throw new Error("Worker is missing the ROBOTS discovery constant");
    workerLines.splice(robotsIndex, 0, declaration);
  } else {
    throw new Error(`Worker is missing the ${constantName} discovery constant`);
  }
}

updatedWorker = workerLines.join(String.fromCharCode(10));
const llmsRoute = 'if (url.pathname === "/llms.txt") return textResponse(LLMS, "text/plain; charset=utf-8", request.method);';
if (!updatedWorker.includes(llmsRoute)) {
  const robotsRoute = 'if (url.pathname === "/robots.txt") return textResponse(ROBOTS, "text/plain; charset=utf-8", request.method);';
  if (!updatedWorker.includes(robotsRoute)) throw new Error("Worker robots route is missing");
  updatedWorker = updatedWorker.replace(robotsRoute, llmsRoute + String.fromCharCode(10) + "    " + robotsRoute);
}

writeFileSync(workerPath, updatedWorker);
console.log("Next.js export prepared; legacy routes, AI discovery files and Worker fallback are synchronized.");
