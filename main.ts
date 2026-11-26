import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Championship single-word entry selected via two-order blind pairwise evaluation.
// 9 UTF-8 bytes, Title Case headline format, zero trailing whitespace or newline.
const ENTRY_WORD = 'Trainable';

function validateEntry(word: string): void {
  const chars = Array.from(word);
  if (chars.length < 1 || chars.length > 30) {
    throw new Error(`Entry length out of bounds: ${chars.length} characters`);
  }
  if (/\s/.test(word)) {
    throw new Error('Entry must be a single word with no whitespace');
  }
}

validateEntry(ENTRY_WORD);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, 'entry.txt');
writeFileSync(outputPath, ENTRY_WORD, { encoding: 'utf8', mode: 0o644 });
