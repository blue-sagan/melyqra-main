import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const publicDir = join(root, "public");
mkdirSync(publicDir, { recursive: true });

for (const directory of ["assets", "icons"]) {
  const source = join(root, directory);
  if (existsSync(source)) cpSync(source, join(publicDir, directory), { recursive: true, force: true });
}

console.log("Prepared existing Melyqra Tech brand assets for the Next.js public directory.");
