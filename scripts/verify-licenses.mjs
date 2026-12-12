import fs from 'node:fs';
import path from 'node:path';

const assetsDir = process.argv[2] || path.resolve('D:/Documents/PlayEDU/apps/web/public/games/assets');
const ledgerPath = process.argv[3] || path.resolve('D:/Documents/PlayEDUGames/ASSETS_LICENSES.md');

const ledger = fs.readFileSync(ledgerPath, 'utf8');
const unlisted = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (!entry.name.endsWith('.md')) {
      const rel = path.relative(assetsDir, full).replace(/\\/g, '/');
      if (!ledger.includes('`' + rel + '`')) {
        unlisted.push(rel);
      }
    }
  }
}

walk(assetsDir);

if (unlisted.length > 0) {
  console.error('ASSET LICENSE CHECK FAILED! Unlisted files:\n - ' + unlisted.join('\n - '));
  process.exit(1);
}

console.log('ASSET LICENSE CHECK PASSED: 100% of bundled assets are listed in ASSETS_LICENSES.md (CC0).');
