#!/usr/bin/env node
/**
 * Drift check for @edqorta/shared.
 *
 * It answers one question: do the apps still agree with the shared package?
 *
 * 1. API contract: src/api/schema.ts must match the generated mobile copy
 *    (estategram-mobile/src/lib/api/schema.ts) exactly, below the shared
 *    header. The mobile app owns generation; this package is the copy every
 *    app consumes.
 * 2. Design tokens: key values in tokens.json are compared against the web
 *    token layer (estategram-frontend/src/app/globals.css) and the mobile
 *    theme (estategram-mobile/src/constants/theme.ts).
 *
 * Exit 0 and print a summary when everything matches. Exit 1 and print every
 * drifted value when it does not.
 *
 * Repo layout: the three apps are expected next to this package. Override
 * with EDQORTA_REPO_ROOT when they live elsewhere.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(here, '..');
const repoRoot = process.env.EDQORTA_REPO_ROOT ?? path.resolve(pkgRoot, '..');

const SHARED_SCHEMA = path.join(pkgRoot, 'src/api/schema.ts');
const TOKENS_JSON = path.join(pkgRoot, 'src/tokens/tokens.json');
const MOBILE_SCHEMA = path.join(repoRoot, 'estategram-mobile/src/lib/api/schema.ts');
const WEB_CSS = path.join(repoRoot, 'estategram-frontend/src/app/globals.css');
const MOBILE_THEME = path.join(repoRoot, 'estategram-mobile/src/constants/theme.ts');

const HEADER_MARKER = '// --- generated contract below: do not edit ---';

const problems = [];
const notes = [];
let tokenChecks = 0;
let tokenDrift = 0;

const rel = (p) => path.relative(repoRoot, p).split(path.sep).join('/');

const read = (file) => {
  if (!fs.existsSync(file)) {
    problems.push(`source missing: ${rel(file)}`);
    return null;
  }
  return fs.readFileSync(file, 'utf8');
};

const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());

/** Hex is case-insensitive, rgba spacing and leading dots are noise. */
function normValue(value) {
  let s = String(value)
    .trim()
    .toLowerCase()
    .replace(/^['"]|['"]$/g, '')
    .replace(/\s+/g, '');
  if (s.startsWith('rgba(') || s.startsWith('rgb(')) {
    s = s.replace(/\(([^)]*)\)/, (_, inner) => `(${inner.split(',').map((n) => String(Number(n))).join(',')})`);
  }
  return s;
}

// ---------------------------------------------------------------------------
// 1. API contract
// ---------------------------------------------------------------------------

const schemaLines = (text) => text.split('\n').length;

function checkSchema() {
  const sharedRaw = read(SHARED_SCHEMA);
  const mobileRaw = read(MOBILE_SCHEMA);
  if (sharedRaw == null || mobileRaw == null) return;

  const shared = sharedRaw.replace(/\r\n/g, '\n');
  const mobile = mobileRaw.replace(/\r\n/g, '\n');

  const marker = shared.indexOf(HEADER_MARKER);
  if (marker === -1) {
    problems.push(`schema: shared header marker not found in ${rel(SHARED_SCHEMA)}`);
    return;
  }
  const contract = shared.slice(marker + HEADER_MARKER.length).replace(/^\n+/, '');

  if (contract === mobile) {
    notes.push(`schema   OK    ${schemaLines(contract)} lines, exact match with ${rel(MOBILE_SCHEMA)}`);
    return;
  }

  const a = contract.split('\n');
  const b = mobile.split('\n');
  let line = 0;
  while (line < a.length && line < b.length && a[line] === b[line]) line++;

  problems.push(`schema: src/api/schema.ts differs from ${rel(MOBILE_SCHEMA)} at line ${line + 1}`);
  for (let i = line; i < Math.min(line + 3, Math.max(a.length, b.length)); i++) {
    if ((a[i] ?? '') !== (b[i] ?? '')) {
      problems.push(`  shared line ${i + 1}: ${JSON.stringify(a[i] ?? '<end of file>')}`);
      problems.push(`  mobile line ${i + 1}: ${JSON.stringify(b[i] ?? '<end of file>')}`);
    }
  }
  problems.push('  fix: regenerate in mobile (npm run types:generate) and copy schema.ts over.');
}

// ---------------------------------------------------------------------------
// 2. Tokens
// ---------------------------------------------------------------------------

const tokens = JSON.parse(fs.readFileSync(TOKENS_JSON, 'utf8'));

const KEY_COLOR_ROLES = [
  'canvas',
  'surface',
  'surfaceRaised',
  'ink',
  'inkSecondary',
  'inkMuted',
  'primary',
  'primarySoft',
  'onPrimary',
  'gold',
  'goldStrong',
  'success',
  'warning',
  'danger',
  'info',
  'infoSoft',
  'infoLine',
  'trustHigh',
  'moneyIn',
  'moneyOut',
  'focus',
  'mediaScrim',
  'inkOnMedia',
  'lineOnMedia',
];

// A role the apps know under another name. The value still has to match.
const MOBILE_ALIASES = { brandMark: ['brandMark', 'splash'] };

const SCHEMES = ['light', 'dark'];

function compare(label, expected, actual, source) {
  tokenChecks++;
  if (actual === undefined) {
    tokenDrift++;
    problems.push(`${label}: not defined in ${source} (shared ${expected})`);
    return;
  }
  if (normValue(expected) !== normValue(actual)) {
    tokenDrift++;
    problems.push(`${label}: shared ${expected} != ${source} ${actual}`);
  }
}

function checkWebTokens() {
  const css = read(WEB_CSS);
  if (css == null) return;

  const darkStart = css.indexOf('.dark {');
  const rootStart = css.indexOf(':root {');
  const themeBlock = darkStart === -1 ? css : css.slice(0, darkStart);
  const darkBlock = darkStart === -1 ? '' : css.slice(darkStart, rootStart === -1 ? undefined : rootStart);

  const colorMap = (block) => {
    const map = {};
    for (const m of block.matchAll(/--color-([a-z0-9-]+):\s*([^;]+);/g)) {
      map[camel(m[1])] = m[2].replace(/\/\*[\s\S]*?\*\//g, '').trim();
    }
    return map;
  };
  const light = colorMap(themeBlock);
  const dark = colorMap(darkBlock);

  for (const role of [...KEY_COLOR_ROLES, 'brandMark']) {
    compare(`color.light.${role}`, tokens.color.light[role], light[role], 'web globals.css');
    // CSS cascades: a role absent from .dark keeps its @theme value.
    compare(`color.dark.${role}`, tokens.color.dark[role], dark[role] ?? light[role], 'web globals.css');
  }

  for (const m of themeBlock.matchAll(/--radius-([a-z0-9-]+):\s*(\d+)px;/g)) {
    const role = camel(m[1]);
    if (role in tokens.radius) compare(`radius.${role}`, tokens.radius[role], Number(m[2]), 'web globals.css');
  }

  for (const key of ['instant', 'fast', 'base', 'slow', 'sheet']) {
    const m = css.match(new RegExp(`--motion-${key}:\\s*(\\d+)ms;`));
    compare(`motion.duration.${key}`, tokens.motion.duration[key], m ? Number(m[1]) : undefined, 'web globals.css');
  }
}

function mobileBlock(src, name) {
  const start = src.indexOf(`const ${name} = {`);
  if (start === -1) return '';
  const end = src.indexOf('} as const;', start);
  return src.slice(start, end === -1 ? undefined : end);
}

function mobileEntries(block) {
  const map = {};
  for (const m of block.matchAll(/^\s*([A-Za-z0-9.]+):\s*(?:'([^']*)'|([^,\n]+)),/gm)) {
    map[m[1]] = (m[2] ?? m[3]).trim();
  }
  // Shorthand entries (`brandMark,`) reference a same-named constant.
  for (const m of block.matchAll(/^\s*([A-Za-z0-9.]+),\s*$/gm)) {
    map[m[1]] ??= m[1];
  }
  return map;
}

/** Follow identifier references (`splash: brandMark`) inside one block. */
function resolveRef(map, value, consts = {}, seen = new Set()) {
  if (value === undefined || seen.has(value)) return value;
  seen.add(value);
  if (/^[A-Za-z][A-Za-z0-9]*$/.test(value)) {
    const next = map[value] !== undefined && map[value] !== value ? map[value] : consts[value];
    if (next !== undefined) return resolveRef(map, next, consts, seen);
  }
  return value;
}

function checkMobileTokens() {
  const src = read(MOBILE_THEME);
  if (src == null) return;

  const consts = {};
  for (const m of src.matchAll(/^const ([A-Za-z0-9]+) = ('([^']*)'|\d+);/gm)) {
    consts[m[1]] = (m[2] ?? '').replace(/^'|'$/g, '');
  }

  const light = mobileEntries(mobileBlock(src, 'light'));
  const dark = mobileEntries(mobileBlock(src, 'dark'));

  for (const role of [...KEY_COLOR_ROLES, 'brandMark']) {
    const candidates = MOBILE_ALIASES[role] ?? [role];
    const key = candidates.find((c) => light[c] !== undefined || dark[c] !== undefined);
    const label = key === undefined || key === role ? role : `${role} (as ${key})`;
    compare(`color.light.${label}`, tokens.color.light[role], resolveRef(light, key && light[key], consts), 'mobile theme.ts');
    compare(
      `color.dark.${label}`,
      tokens.color.dark[role],
      resolveRef(dark, key && (dark[key] ?? light[key]), consts),
      'mobile theme.ts',
    );
  }

  for (const m of mobileBlock(src, 'Radius').matchAll(/^\s*([a-zA-Z]+):\s*(\d+),/gm)) {
    const role = m[1];
    if (role in tokens.radius) compare(`radius.${role}`, tokens.radius[role], Number(m[2]), 'mobile theme.ts');
  }

  for (const m of mobileBlock(src, 'Motion').matchAll(/^\s*([a-zA-Z]+):\s*(\d+),/gm)) {
    const key = m[1];
    if (key in tokens.motion.duration) {
      compare(`motion.duration.${key}`, tokens.motion.duration[key], Number(m[2]), 'mobile theme.ts');
    }
  }

  for (const m of mobileBlock(src, 'Space').matchAll(/^\s*([0-9.]+):\s*(\d+),/gm)) {
    const key = m[1];
    if (key in tokens.spacing) compare(`spacing.${key}`, tokens.spacing[key], Number(m[2]), 'mobile theme.ts');
  }
}

function checkWebTypeScale() {
  const css = read(WEB_CSS);
  if (css == null) return;
  for (const [role, token] of Object.entries(tokens.type.scale)) {
    const kebab = role.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    const size = css.match(new RegExp(`--text-${kebab}:\\s*(\\d+)px;`));
    const line = css.match(new RegExp(`--text-${kebab}--line-height:\\s*(\\d+)px;`));
    if (size) compare(`type.${role}.size`, token.size, Number(size[1]), 'web globals.css');
    if (line) compare(`type.${role}.lineHeight`, token.lineHeight, Number(line[1]), 'web globals.css');
  }
}

checkSchema();
checkWebTokens();
checkMobileTokens();
checkWebTypeScale();

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log('@edqorta/shared drift check');
console.log(`  repo root: ${repoRoot}`);
for (const note of notes) console.log(`  ${note}`);
console.log(
  `  tokens   ${tokenDrift === 0 ? 'OK   ' : 'DRIFT'} ${tokenChecks - tokenDrift}/${tokenChecks} values match tokens.json (web globals.css, mobile theme.ts)`,
);

if (problems.length > 0) {
  console.error(`\nDRIFT (${problems.length} finding${problems.length === 1 ? '' : 's'})`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

console.log('\nNo drift. The API contract and the design tokens are in sync.');
