/** Every file in assets/ must be listed in ASSETS_LICENSES.md, and every listed file must exist. */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const assets = path.join(root, 'assets');
const listed = new Set([...fs.readFileSync(path.join(root, 'ASSETS_LICENSES.md'), 'utf8').matchAll(/^\| `([^`]+)`.*CC0/gm)].map((m) => m[1]));
const files = fs
  .readdirSync(assets, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile() && !/\.(md|txt)$/.test(e.name))
  .map((e) => path.relative(assets, path.join(e.parentPath, e.name)).replace(/\\/g, '/'));

const problems = [...files.filter((f) => !listed.has(f)).map((f) => `not listed: ${f}`), ...[...listed].filter((f) => !files.includes(f)).map((f) => `missing: ${f}`)];
if (problems.length > 0) {
  console.error(`ASSET LICENSE CHECK FAILED:\n - ${problems.join('\n - ')}`);
  process.exit(1);
}
console.log(`ASSET LICENSE CHECK PASSED: ${files.length} CC0 assets.`);
