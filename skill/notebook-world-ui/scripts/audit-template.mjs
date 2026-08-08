#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
import path from 'node:path';

const target = path.resolve(process.argv[2] || 'assets/starter');
const files = {
  html: await readFile(path.join(target, 'index.html'), 'utf8'),
  css: await readFile(path.join(target, 'styles.css'), 'utf8'),
  js: await readFile(path.join(target, 'app.js'), 'utf8'),
  cover: await readFile(path.join(target, 'cover.svg'), 'utf8'),
};

const checks = [
  ['viewport meta', files.html.includes('name="viewport"')],
  ['semantic main', /<main[\s>]/.test(files.html)],
  ['single H1', (files.html.match(/<h1[\s>]/g) || []).length === 1],
  ['skip link', files.html.includes('skip-link')],
  ['theme control', files.html.includes('data-theme-toggle') && files.js.includes('data-theme')],
  ['paper tokens', ['--paper:', '--ink:', '--accent:', '--rule:'].every((token) => files.css.includes(token))],
  ['notebook spread', files.css.includes('.notebook-spread')],
  ['mobile breakpoint', /@media\s*\(max-width:/.test(files.css)],
  ['reduced motion', files.css.includes('prefers-reduced-motion')],
  ['reduced transparency', files.css.includes('prefers-reduced-transparency')],
  ['44px controls', /min-height:\s*44px/.test(files.css)],
  ['focus visible', files.css.includes(':focus-visible')],
  ['original cover label', files.cover.includes('Notebook World abstract journey')],
  ['no em dash', !/[—–]/.test(files.html)],
];

let failed = 0;
for (const [label, pass] of checks) {
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${label}`);
  if (!pass) failed += 1;
}

if (failed) {
  console.error(`Audit failed: ${failed} check(s).`);
  process.exit(1);
}

console.log(`Audit passed: ${checks.length} checks.`);
