// Explain make.fun to a Grandma — entry program (Node 22, standard library only)
// Writes the 203-character explanation to /output/entry.txt
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text = "It's like a village noticeboard for small computer jobs. Someone pins up a job and a payment. A clever computer helper builds it. If it's the best, it gets paid real dollars. Trying is free, no gambling.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
console.log(`Wrote ${text.length} characters to ${join(out, 'entry.txt')}`);
