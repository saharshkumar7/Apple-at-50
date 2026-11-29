#!/usr/bin/env node
// Zero-dependency build: validates the site, then copies it into ./dist for GitHub Pages.
//   node scripts/build.mjs --check   -> validate only
//   node scripts/build.mjs           -> validate + build ./dist
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const checkOnly = process.argv.includes('--check');
const errors = [];

// 1. every local asset referenced by index.html must exist
const html = readFileSync(join(root, 'index.html'), 'utf8');
const refs = [...html.matchAll(/\b(?:src|href)="([^"#]+)"/g)]
  .map(m => m[1])
  .filter(u => !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(u)); // skip http(s):, data:, mailto: ...
for (const ref of new Set(refs)) {
  const file = ref.split('?')[0];
  if (!existsSync(join(root, file))) errors.push(`Missing asset referenced in index.html: ${file}`);
}

// 2. every JS file must parse
const jsDir = join(root, 'js');
for (const f of readdirSync(jsDir).filter(f => extname(f) === '.js')) {
  try {
    execFileSync(process.execPath, ['--check', join(jsDir, f)], { stdio: 'pipe' });
  } catch (e) {
    errors.push(`Syntax error in js/${f}\n${e.stderr?.toString() ?? e.message}`);
  }
}

if (errors.length) {
  console.error('\n✖ Check failed:\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`✔ Checks passed (${new Set(refs).size} local assets, ${readdirSync(jsDir).length} JS files)`);
if (checkOnly) process.exit(0);

// 3. build ./dist
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const entry of ['index.html', '404.html', 'css', 'js']) {
  if (existsSync(join(root, entry))) cpSync(join(root, entry), join(dist, entry), { recursive: true });
}
writeFileSync(join(dist, '.nojekyll'), ''); // serve files as-is, skip Jekyll

const size = d => readdirSync(d, { withFileTypes: true }).reduce(
  (n, e) => n + (e.isDirectory() ? size(join(d, e.name)) : statSync(join(d, e.name)).size), 0);
console.log(`✔ Built ./dist (${(size(dist) / 1024).toFixed(0)} KB) with Node ${process.version}`);
