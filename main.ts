// One Sentence, One Unpopular Truth.
// Writes one sentence, 1-200 chars, to /output/entry.txt.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Nobody is too busy; they just ranked you below scrolling.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`wrote ${join(out, 'entry.txt')} (${ENTRY.length} chars)`);
