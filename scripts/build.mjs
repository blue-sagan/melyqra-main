import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'dist');
const publicFiles = [
  'index.html', 'software-development.html', 'ai-solutions.html', 'megan-ai.html',
  'digital-solutions.html', 'mpesa-integration-kenya.html', 'privacy.html', 'terms.html',
  '404.html', 'robots.txt', 'b050eaf5099644ee98df14fa194bca04.txt', 'sitemap.xml', 'sitemap-main.xml', 'manifest.webmanifest', 'sw.js'
];
const publicDirectories = ['assets', 'icons'];

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const file of publicFiles) {
  const source = join(root, file);
  if (existsSync(source)) cpSync(source, join(output, file));
}
for (const directory of publicDirectories) {
  const source = join(root, directory);
  if (existsSync(source)) cpSync(source, join(output, directory), { recursive: true });
}

const responsiveImages = [
  'ihotel-workspace.jpg',
  'ihotel-dashboard.jpg',
  'melyqra-ledger.jpg'
];
const imageWidths = [480, 768, 960];
for (const image of responsiveImages) {
  const source = join(root, 'assets', 'img', image);
  if (!existsSync(source)) throw new Error('Missing source image: ' + image);
  const base = image.slice(0, -4);
  for (const width of imageWidths) {
    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 76, effort: 4 })
      .toFile(join(output, 'assets', 'img', base + '-' + width + '.webp'));
  }
}
if (!existsSync(join(output, 'index.html'))) throw new Error('Public homepage was not copied');

// Keep Worker fallback HTML synchronized with the exact pages copied into dist.
// This prevents an older fallback page from reintroducing retired assets or metadata.
const fallbackFiles = {
  '/': 'index.html',
  '/software-development': 'software-development.html',
  '/ai-solutions': 'ai-solutions.html',
  '/megan-ai': 'megan-ai.html',
  '/digital-solutions': 'digital-solutions.html',
  '/mpesa-integration-kenya': 'mpesa-integration-kenya.html',
  '/privacy': 'privacy.html',
  '/terms': 'terms.html'
};
const fallbackPages = Object.fromEntries(
  Object.entries(fallbackFiles).map(([route, file]) => [route, readFileSync(join(root, file), 'utf8')])
);
const workerPath = join(root, 'worker.js');
const workerSource = readFileSync(workerPath, 'utf8');
const updatedWorker = workerSource.replace(
  /const PAGES = \{[\s\S]*?\};(?=\nconst ROBOTS)/,
  'const PAGES = ' + JSON.stringify(fallbackPages) + ';'
);
if (updatedWorker === workerSource) throw new Error('Could not synchronize Worker fallback pages');
writeFileSync(workerPath, updatedWorker);
console.log('Built the Melyqra Tech public site and synchronized Worker fallback pages into dist/.');
