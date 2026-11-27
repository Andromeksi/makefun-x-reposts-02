// Entry program for makefun-x-reposts-02 (Node 22, stdlib only, no network).
// The entry itself is the X posts listed in POSTS.json; this program only
// copies that file from the repo root into the grader's output directory,
// where the house reads it. It prints nothing on success.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${botDir} (looked for ${source})`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`failed to copy POSTS.json from ${botDir} to ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}
