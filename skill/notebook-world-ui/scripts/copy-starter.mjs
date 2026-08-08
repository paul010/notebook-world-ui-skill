#!/usr/bin/env node

import { cp, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const force = args.includes('--force');
const targetArg = args.find((arg) => arg !== '--force');

if (!targetArg) {
  console.error('Usage: node copy-starter.mjs /absolute/path/to/output [--force]');
  process.exit(1);
}

const target = path.resolve(targetArg);
const parsed = path.parse(target);
if (target === parsed.root) {
  console.error('Refusing to write to a filesystem root.');
  process.exit(1);
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const source = path.resolve(scriptDir, '../assets/starter');

if (existsSync(target)) {
  const entries = await readdir(target);
  if (entries.length && !force) {
    console.error(`Target is not empty: ${target}. Pass --force to merge and overwrite starter files.`);
    process.exit(1);
  }
}

await mkdir(target, { recursive: true });
const sourceEntries = await readdir(source, { withFileTypes: true });
for (const entry of sourceEntries) {
  await cp(path.join(source, entry.name), path.join(target, entry.name), {
    recursive: entry.isDirectory(),
    force,
  });
}
console.log(`Notebook World starter copied to ${target}`);
