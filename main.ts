// Weighs In — build step for black-friday-deal-finder-01 (Node 22, no dependencies beyond the vendored writer).
//
// What this does: copies app/ and screenshots/ into the output directory the grader reads, then writes
// dossier.json there with the vendored make.fun writer. The site itself is plain static files: app/index.html
// opens straight from disk, ES modules and one stylesheet, every deal held in app/data.js, nothing fetched over
// the network at load.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts  (then node serve.ts, open http://localhost:8080)
// The grader mounts /output, so that stays the default when MAKEFUN_OUTPUT_DIR is unset.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// These are the scorer's own caps (reference/gate.json), kept in sync on purpose: text_max_bytes shapes the
// dossier body, and the screenshot and app/ limits refuse here exactly what the scorer would refuse there, so a
// bad build fails on this machine instead of at submission time.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outDir, { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });

cpSync(join(root, 'app'), join(outDir, 'app'), { recursive: true });

const shots = join(root, 'screenshots');
if (existsSync(shots)) cpSync(shots, join(outDir, 'screenshots'), { recursive: true });

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, CAPS));
