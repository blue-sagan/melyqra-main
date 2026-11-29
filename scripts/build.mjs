import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'dist');
const publicFiles = [
  'index.html', 'software-development.html', 'ai-solutions.html',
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
if (!existsSync(join(output, 'index.html'))) throw new Error('Public homepage was not copied');
console.log('Built the Melyqra Tech public site into dist/');
