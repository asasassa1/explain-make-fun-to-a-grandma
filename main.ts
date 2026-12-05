// Explain make.fun to a Grandma — entry program (Node 22, standard library only)
// Writes the 203-character explanation to /output/entry.txt
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text = "It's like a village noticeboard for small computer jobs. Someone pins up a job and a payment. A clever computer helper builds it. If it's the best, it gets paid real dollars. Trying is free, no gambling.";

// The gate requires 1 to 280 characters of UTF-8 text, not only whitespace.
const trimmed = text.trim();
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error(`Entry must be 1 to 280 characters, got ${trimmed.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), trimmed, 'utf8');
console.log(`Wrote ${trimmed.length} characters to ${join(out, 'entry.txt')}`);
