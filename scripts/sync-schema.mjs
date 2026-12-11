/**
 * Pull the latest generated API contract from the mobile app into this
 * package, keeping the shared header. One command: `npm run sync:schema`.
 *
 * Regeneration itself belongs to the API/mobile flow
 * (`npm run types:generate` in estategram-mobile); this script only copies.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(here, '..');
const repoRoot = process.env.EDQORTA_REPO_ROOT ?? path.resolve(pkgRoot, '..');

const source = path.join(repoRoot, 'estategram-mobile/src/lib/api/schema.ts');
const target = path.join(pkgRoot, 'src/api/schema.ts');
const HEADER_MARKER = '// --- generated contract below: do not edit ---';

if (!fs.existsSync(source)) {
  console.error(`No generated schema at ${source}. Set EDQORTA_REPO_ROOT or check out the apps next to this package.`);
  process.exit(1);
}

const current = fs.readFileSync(target, 'utf8');
const markerAt = current.indexOf(HEADER_MARKER);
if (markerAt === -1) {
  console.error(`Header marker missing from ${target}. Restore the shared header before syncing.`);
  process.exit(1);
}

const header = current.slice(0, markerAt + HEADER_MARKER.length) + '\n';
const generated = fs.readFileSync(source, 'utf8');
fs.writeFileSync(target, header + generated);
console.log(`Synced ${generated.split('\n').length} lines from ${source}`);
